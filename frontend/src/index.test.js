jest.mock("@/App", () => () => require("react").createElement("section", { id: "kontak" }));

/* Right after the page is read, the browser looks for the section named in the address (/#kontak). It has to be there by then. */
test("the page is there as soon as the script has run", () => {
    document.body.innerHTML = '<div id="root"></div>';
    require("./index");
    expect(document.getElementById("kontak")).not.toBeNull();
});
