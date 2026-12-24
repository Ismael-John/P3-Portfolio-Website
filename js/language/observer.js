
window.PortfolioLanguageObserver = (() => {
    const dom = window.PortfolioLanguageDOM;

    let observer = null;
    let refreshScheduled = false;

    function scheduleRefresh(refresh) {
        if (refreshScheduled) {
            return;
        }

        refreshScheduled = true;

        queueMicrotask(() => {
            refreshScheduled = false;
            refresh();
        });
    }

    function containsTranslatablePage(node) {
        if (node.nodeType !== Node.ELEMENT_NODE) {
            return false;
        }

        return (
            node.matches(dom.PAGE_SELECTOR) ||
            Boolean(node.querySelector(dom.PAGE_SELECTOR))
        );
    }

    function isRelevantMutation(record) {
        if (record.type === "characterData") {
            return dom.isAllowed(record.target.parentElement);
        }

        if (record.type === "attributes") {
            return (
                record.attributeName === "data-info" &&
                dom.isAllowed(record.target)
            );
        }

        if (record.type === "childList") {
            const parent = record.target.nodeType === Node.ELEMENT_NODE
                ? record.target
                : record.target.parentElement;

            return (
                dom.isAllowed(parent) ||
                Array.from(record.addedNodes).some(containsTranslatablePage)
            );
        }

        return false;
    }

    function start(refresh) {
        if (observer || !document.body) {
            return;
        }

        observer = new MutationObserver(records => {
            if (records.some(isRelevantMutation)) {
                scheduleRefresh(refresh);
            }
        });

        observer.observe(document.body, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: ["data-info"]
        });
    }

    return {
        start
    };
})();
