window.PortfolioStartupUtils = (() => {
    function readVariable(element, name) {
        return getComputedStyle(element).getPropertyValue(name).trim();
    }

    function readMilliseconds(element, name, fallback, allowUnitless = false) {
        const value = readVariable(element, name);
        const number = parseFloat(value);

        if (!Number.isFinite(number)) {
            return fallback;
        }

        const positiveNumber = Math.max(0, number);

        if (value.endsWith("ms")) {
            return positiveNumber;
        }

        if (value.endsWith("s")) {
            return positiveNumber * 1000;
        }

        return allowUnitless ? positiveNumber : fallback;
    }

    return {
        readVariable,
        readMilliseconds
    };
})();