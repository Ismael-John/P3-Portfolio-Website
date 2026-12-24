window.PortfolioMenuSelection = (() => {
    function clearSelection() {
        const buttons = PortfolioMenuState.getButtons();

        buttons.forEach(button => {
            button.classList.remove("selected", "selector-pop", "hovered");
        });
    }

    function select(button) {
        clearSelection();

        button.classList.add("selected", "hovered");

        void button.offsetWidth;

        button.classList.add("selector-pop");
    }

    function isSelected(button) {
        return button.classList.contains("selected");
    }

    function selectFirst() {
        const buttons = PortfolioMenuState.getButtons();

        if (buttons.length > 0) {
            select(buttons[0]);
        }
    }

    return {
        select,
        isSelected,
        selectFirst
    };
})();