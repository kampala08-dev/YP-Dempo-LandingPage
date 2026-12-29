// public/hitung.js is a plain script that every page loads, so it is run here as the browser runs it.
import fs from "fs";
import path from "path";
import { HRD_NUMBER, waLink, waLinkWith } from "./data/site";

const PUBLIC = path.join(__dirname, "../public");
const openPage = new Function(fs.readFileSync(path.join(PUBLIC, "hitung.js"), "utf8"));
const beacon = (n) =>
    new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(JSON.parse(reader.result));
        reader.readAsText(navigator.sendBeacon.mock.calls[n][1]);
    });

beforeEach(() => {
    document.body.innerHTML = "";
    sessionStorage.clear();
    window.history.replaceState(null, "", "/");
    Object.defineProperty(document, "referrer", { value: "", configurable: true });
    navigator.sendBeacon = jest.fn();
    jest.spyOn(document, "addEventListener");
});

afterEach(() => {
    document.addEventListener.mock.calls.forEach(([type, listener]) => document.removeEventListener(type, listener));
    jest.restoreAllMocks();
});

test("every page loads the counter, without waiting for it", () => {
    const pages = fs
        .readdirSync(PUBLIC, { withFileTypes: true })
        .map((entry) => path.join(PUBLIC, entry.isDirectory() ? `${entry.name}/index.html` : entry.name))
        .filter((file) => file.endsWith("index.html") && fs.existsSync(file));
    expect(pages.length).toBeGreaterThan(1);
    const missing = pages.filter((file) => !fs.readFileSync(file, "utf8").includes('<script async src="/hitung.js"></script>'));
    expect(missing).toEqual([]);
});

test("a tab session is one visit, however many pages it loads", () => {
    openPage();
    openPage();
    expect(navigator.sendBeacon).toHaveBeenCalledTimes(1);
    expect(navigator.sendBeacon.mock.calls[0][0]).toBe("/api/track");
});

test("the careers page is not a visit, the page for parents opened after it is", () => {
    window.history.replaceState(null, "", "/karir/");
    openPage();
    expect(navigator.sendBeacon).not.toHaveBeenCalled();
    window.history.replaceState(null, "", "/");
    openPage();
    expect(navigator.sendBeacon).toHaveBeenCalledTimes(1);
});

test("only links to the admin count as a WhatsApp click, on any page of the session", async () => {
    sessionStorage.setItem("yamet-visit", "1"); // not the first page, so no visit is sent
    openPage();
    document.body.innerHTML = `<a href="${waLink()}" target="_blank"><b>WA</b></a><a href="#form"><i>Form</i></a><a href="${waLinkWith("lamaran", HRD_NUMBER)}" target="_blank"><u>HRD</u></a>`;
    document.querySelector("i").click();
    document.querySelector("u").click();
    expect(navigator.sendBeacon).not.toHaveBeenCalled();
    document.querySelector("b").click();
    expect(await beacon(0)).toEqual({ event: "wa_click" }); // nothing of the message goes along
});

test.each([
    [
        "refuses JSON, like Chrome 59-80,",
        () => {
            throw new DOMException("disabled temporarily", "SecurityError");
        },
    ],
    ["has no sendBeacon", undefined],
])("a browser that %s goes uncounted without an error", (_, sendBeacon) => {
    navigator.sendBeacon = sendBeacon;
    expect(openPage).not.toThrow();
});

test("blocked storage counts the page load instead of failing", async () => {
    jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
        throw new DOMException("blocked", "SecurityError");
    });
    openPage();
    expect(await beacon(0)).toEqual({ event: "visit", source: "" });
});

test.each([
    ["", "https://l.instagram.com/?u=private", "l.instagram.com"],
    ["?utm_source=ig", "https://www.google.com/", "ig"],
    ["", "android-app://com.google.android.googlequicksearchbox/", "com.google.android.googlequicksearchbox"],
    ["", "http://localhost/lain", ""],
    ["", "", ""],
    [`?utm_source=${"x".repeat(300)}`, "", "x".repeat(100)],
])("a visit to /%s from %s reports its source as %s", async (search, referrer, source) => {
    window.history.replaceState(null, "", `/${search}`);
    Object.defineProperty(document, "referrer", { value: referrer, configurable: true });
    openPage();
    expect(await beacon(0)).toEqual({ event: "visit", source });
});
