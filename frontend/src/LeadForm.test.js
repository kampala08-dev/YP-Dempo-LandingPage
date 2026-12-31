import { act } from "react";
import { createRoot } from "react-dom/client";
import axios from "axios";

jest.mock("axios", () => ({ post: jest.fn() }));

const type = (input, value) => {
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), "value").set.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
};

test("a registration is handed over for the thank-you once it has arrived; until then the answers stay in the form", async () => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    process.env.REACT_APP_BACKEND_URL = ""; // as in production, read when the module loads
    const LeadForm = require("./components/LeadForm").default;
    const page = document.body.appendChild(document.createElement("div"));
    const onSent = jest.fn();
    await act(async () => createRoot(page).render(<LeadForm variant="daftar" onSent={onSent} />));

    const inputs = [...page.querySelectorAll("input, textarea")];
    const answers = Object.fromEntries(inputs.map(({ id }) => [id, id === "whatsapp" ? "0812-0000 0000" : `<${id}>`]));
    const inForm = () => Object.fromEntries(inputs.map(({ id, value }) => [id, value]));
    const submit = () => act(async () => page.querySelector("[type=submit]").click());
    await act(async () => inputs.forEach((input) => type(input, answers[input.id])));

    axios.post.mockRejectedValueOnce(new Error("offline"));
    await submit();
    expect(onSent).not.toHaveBeenCalled();
    expect(page.querySelector("[role=alert]")).not.toBeNull();
    expect(inForm()).toEqual(answers);

    axios.post.mockResolvedValue({});
    await submit();
    await submit(); // a second tap while the thank-you is still coming in
    expect(axios.post).toHaveBeenCalledTimes(2); // the failed one and the one that arrived
    expect(onSent).toHaveBeenCalledTimes(1);
    expect(onSent).toHaveBeenCalledWith(answers);
    expect(axios.post).toHaveBeenLastCalledWith("/api/leads", expect.objectContaining({ whatsapp: "081200000000" }));
});
