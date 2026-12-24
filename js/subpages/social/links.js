window.PortfolioSocialLinks = (() => {
    function isEmailLink(url) {
        return typeof url === "string" &&
            url.trim().toLowerCase().startsWith("mailto:");
    }

    function configureLink(row, social) {
        const url = social.url || "";

        row.href = url || "#";

        if (isEmailLink(url)) {
            row.removeAttribute("target");
            row.removeAttribute("rel");
            return;
        }

        if (url) {
            row.target = "_blank";
            row.rel = "noopener noreferrer";
        }
    }

    return {
        configureLink
    };
})();