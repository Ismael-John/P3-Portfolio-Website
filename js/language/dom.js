window.PortfolioLanguageDOM = (() => {
    const PAGE_SELECTOR = [
        "#page-about",
        "#page-experience",
        "#page-skills",
        "#page-social",
        "#page-settings",
        ".experience-info-overlay"
    ].join(",");

    const EXCLUDED_SELECTOR = [
        "script",
        "style",
        "svg",
        "video",
        "audio",
        "canvas",
        "input",
        "textarea",
        "select",
        ".back-button",
        ".settings-title-decoration",
        ".settings-title-text",
        ".experience-title",
        ".project-page-title",
        ".portfolio-page-title",
        ".skills-title",
        ".social-connect-heading",
        "[data-no-translate]"
    ].join(",");

    const translator = window.PortfolioLanguageTranslator;

    const textRecords = new WeakMap();
    const attributeRecords = new WeakMap();

    function isAllowed(element) {
        return Boolean(
            element?.closest(PAGE_SELECTOR) &&
            !element.closest(EXCLUDED_SELECTOR)
        );
    }

    function getTranslatedValue(records, target, current, language) {
        let record = records.get(target);

        if (!record) {
            record = {
                source: translator.translate(current, "en"),
                rendered: current
            };

            records.set(target, record);
        } else if (current !== record.rendered) {
            record.source = translator.translate(current, "en");
        }

        let next = record.source;

        if (language === "nl") {
            next = translator.translate(record.source, "nl");
        }

        record.rendered = next;

        return next;
    }

    function translateTextNode(node, language) {
        if (
            !node ||
            node.nodeType !== Node.TEXT_NODE ||
            !isAllowed(node.parentElement)
        ) {
            return;
        }

        const current = node.nodeValue ?? "";

        if (!current.trim()) {
            return;
        }

        const next = getTranslatedValue(
            textRecords,
            node,
            current,
            language
        );

        if (current !== next) {
            node.nodeValue = next;
        }
    }

    function translateInfoAttribute(element, language) {
        if (
            !isAllowed(element) ||
            !element.hasAttribute("data-info")
        ) {
            return;
        }

        const current = element.getAttribute("data-info") ?? "";

        const next = getTranslatedValue(
            attributeRecords,
            element,
            current,
            language
        );

        if (current !== next) {
            element.setAttribute("data-info", next);
        }
    }

    function translateTree(root, language) {
        if (!root) {
            return;
        }

        if (root.nodeType === Node.TEXT_NODE) {
            translateTextNode(root, language);
            return;
        }

        if (
            root.nodeType !== Node.ELEMENT_NODE ||
            root.matches(EXCLUDED_SELECTOR)
        ) {
            return;
        }

        translateInfoAttribute(root, language);

        root.querySelectorAll("[data-info]").forEach(element => {
            translateInfoAttribute(element, language);
        });

        const walker = document.createTreeWalker(
            root,
            NodeFilter.SHOW_TEXT
        );

        let node = walker.nextNode();

        while (node) {
            translateTextNode(node, language);
            node = walker.nextNode();
        }
    }

    function refresh(language, roots = document.querySelectorAll(PAGE_SELECTOR)) {
        roots.forEach(root => {
            if (root.isConnected) {
                translateTree(root, language);
            }
        });
    }

    return {
        PAGE_SELECTOR,
        isAllowed,
        refresh
    };
})();