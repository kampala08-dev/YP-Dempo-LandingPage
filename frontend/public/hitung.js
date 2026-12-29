// Feeds the Telegram recap: one "visit" per browser tab session, and a "wa_click" for every link to the admin's WhatsApp.
// Job applicants are left out, both their visit to /karir/ and their click to HRD's number: the recap is about parents.
// Counts only: no cookies, no visitor id. Form submissions are counted by the server.
// Every page loads this file on its own, outside the React bundle, so a failure here cannot blank a page.
// It is not compiled: keep to syntax that old phones understand.
(function () {
    function send(event, source) {
        try {
            const body = JSON.stringify({ event: event, source: source });
            navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
        } catch (e) {
            // No sendBeacon, or Chrome 59-80, which refuses JSON here: that visitor goes uncounted.
        }
    }

    // utm_source of a tagged link, else the host name of the site the visitor came from (never its full address).
    function visitSource() {
        const tag = new URLSearchParams(location.search).get("utm_source");
        const host = document.referrer.split("/")[2] || ""; // "https://host/path", without new URL() because that can throw
        return (tag || (host === location.host ? "" : host)).slice(0, 100);
    }

    function isFirstVisitInSession() {
        try {
            if (sessionStorage.getItem("yamet-visit")) return false;
            sessionStorage.setItem("yamet-visit", "1");
        } catch (e) {
            // Storage blocked (private mode): count the page load rather than lose it.
        }
        return true;
    }

    document.addEventListener("click", function (e) {
        if (e.target.closest && e.target.closest('a[href^="https://wa.me/6281288080896"]')) send("wa_click");
    });
    if (!location.pathname.startsWith("/karir") && isFirstVisitInSession()) send("visit", visitSource());
})();
