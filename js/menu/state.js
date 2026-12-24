window.PortfolioMenuState = (() => {
    let menu = null;
    let buttons = [];
    let menuItems = [];
    let sideText = null;
    let sideTextTop = null;
    let mainMenu = null;
    let mainVideo = null;
    let enabled = true;
    let navigateCallback = null;

    function initialize() {
        menu = document.querySelector(".menu");
        buttons = Array.from(document.querySelectorAll(".menu-button"));
        sideText = document.getElementById("side-text");
        sideTextTop = document.getElementById("side-text-top");
        mainMenu = document.getElementById("main-menu");
        mainVideo = document.getElementById("background-video");
    }

    function setMenuItems(items) {
        menuItems = items;
    }

    function setEnabled(value) {
        enabled = value;
    }

    function setNavigateCallback(callback) {
        navigateCallback = callback;
    }

    function getMenu() {
        return menu;
    }

    function getButtons() {
        return buttons;
    }

    function getMenuItems() {
        return menuItems;
    }

    function getSideText() {
        return sideText;
    }

    function getSideTextTop() {
        return sideTextTop;
    }

    function getMainMenu() {
        return mainMenu;
    }

    function getMainVideo() {
        return mainVideo;
    }

    function isEnabled() {
        return enabled;
    }

    function getNavigateCallback() {
        return navigateCallback;
    }

    return {
        initialize,
        setMenuItems,
        setEnabled,
        setNavigateCallback,
        getMenu,
        getButtons,
        getMenuItems,
        getSideText,
        getSideTextTop,
        getMainMenu,
        getMainVideo,
        isEnabled,
        getNavigateCallback
    };
})();