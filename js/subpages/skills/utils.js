window.PortfolioSkillsUtils = (() => {
    const visibility = PortfolioVisibility;

    function getPage() {
        return document.getElementById("page-skills");
    }

    function getRoot() {
        const page = getPage();

        if (!page) {
            return null;
        }

        let root = page.querySelector("#skills-interface");

        if (!root) {
            root = document.createElement("div");
            root.id = "skills-interface";
            page.appendChild(root);
        }

        root.classList.add("skills-interface");

        return root;
    }

    function isPageVisible() {
        const page = getPage();

        return (
            visibility.isConnected(page) &&
            !visibility.hasHiddenAncestor(page, true) &&
            visibility.isDisplayed(page) &&
            visibility.isInsideViewport(page)
        );
    }

    return {
        getPage,
        getRoot,
        isPageVisible
    };
})();