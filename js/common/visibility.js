window.PortfolioVisibility = (() => {
    function isConnected(element) {
        return Boolean(element && element.isConnected);
    }

    function hasHiddenAncestor(element, includeInert = false) {
        const selector = includeInert
            ? "[hidden], [inert]"
            : "[hidden]";

        return Boolean(element.closest(selector));
    }

    function hasAriaHiddenAncestor(element) {
        return Boolean(element.closest('[aria-hidden="true"]'));
    }

    function isDisplayed(element) {
        while (element instanceof Element) {
            const style = window.getComputedStyle(element);

            if (
                style.display === "none" ||
                style.visibility === "hidden" ||
                style.visibility === "collapse"
            ) {
                return false;
            }

            element = element.parentElement;
        }

        return true;
    }

    function isInsideViewport(element) {
        const rect = element.getBoundingClientRect();

        return (
            rect.width > 0 &&
            rect.height > 0 &&
            rect.right > 0 &&
            rect.bottom > 0 &&
            rect.left < window.innerWidth &&
            rect.top < window.innerHeight
        );
    }

    function hasClientRects(element) {
        return element.getClientRects().length > 0;
    }

    return {
        isConnected,
        hasHiddenAncestor,
        hasAriaHiddenAncestor,
        isDisplayed,
        isInsideViewport,
        hasClientRects
    };
})();