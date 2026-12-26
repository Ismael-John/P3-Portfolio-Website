window.PortfolioLanguageObserver = (() => {
    const dom = window.PortfolioLanguageDOM;

    let observer = null;
    let refreshScheduled = false;

    const pendingNodes = new Set();

    function scheduleRefresh(refresh) {
        if (refreshScheduled) {
            return;
        }

        refreshScheduled = true;

        queueMicrotask(() => {
            refreshScheduled = false;

            const nodes = Array.from(pendingNodes);
            pendingNodes.clear();

            refresh(nodes);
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

    function collectChangedNodes(record) {
        if (record.type === "characterData") {
            if (dom.isAllowed(record.target.parentElement)) {
                pendingNodes.add(record.target);
            }

            return;
        }

        if (record.type === "attributes") {
            if (
                record.attributeName === "data-info" &&
                dom.isAllowed(record.target)
            ) {
                pendingNodes.add(record.target);
            }

            return;
        }

        if (record.type === "childList") {
            const parent = record.target.nodeType === Node.ELEMENT_NODE
                ? record.target
                : record.target.parentElement;

            const allowed = dom.isAllowed(parent);

            record.addedNodes.forEach(node => {
                if (allowed || containsTranslatablePage(node)) {
                    pendingNodes.add(node);
                }
            });
        }
    }

    function start(refresh) {
        if (observer || !document.body) {
            return;
        }

        observer = new MutationObserver(records => {
            records.forEach(collectChangedNodes);

            if (pendingNodes.size) {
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