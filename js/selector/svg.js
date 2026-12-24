window.PortfolioSelectorSvg = (() => {
    function createElement(name, attributes = {}) {
        const element = document.createElementNS(
            PortfolioSelectorConfig.SVG_NAMESPACE,
            name
        );

        return setAttributes(element, attributes);
    }

    function setAttributes(element, attributes) {
        Object.keys(attributes).forEach(name => {
            element.setAttribute(name, attributes[name]);
        });

        return element;
    }

    function createText(text, className) {
        const element = createElement("text", {
            x: "150",
            y: "120"
        });

        element.classList.add(className);
        element.textContent = text;

        return element;
    }

    function createPath(path, fill, className = null) {
        const element = createElement("path", {
            d: path,
            fill
        });

        if (className) {
            element.classList.add(className);
        }

        return element;
    }

    return {
        createElement,
        setAttributes,
        createText,
        createPath
    };
})();