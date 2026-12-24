window.PortfolioBackMaskElements = (() => {
    const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

    function createElement(name) {
        return document.createElementNS(SVG_NAMESPACE, name);
    }

    function createBackground() {
        const background = createElement("rect");

        background.setAttribute("x", "0");
        background.setAttribute("y", "0");
        background.setAttribute("width", window.innerWidth);
        background.setAttribute("height", window.innerHeight);
        background.setAttribute("fill", "white");

        return background;
    }

    function createCircle(x, y) {
        const circle = createElement("circle");

        circle.setAttribute("cx", x);
        circle.setAttribute("cy", y);
        circle.setAttribute("r", "0");
        circle.setAttribute("fill", "black");

        return circle;
    }

    return {
        createElement,
        createBackground,
        createCircle
    };
})();