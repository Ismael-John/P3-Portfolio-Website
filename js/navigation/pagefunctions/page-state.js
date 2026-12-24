window.PortfolioPageState = (() => {
    let currentPage = null;
    let portfolioPages = [];

    function initialize() {
        portfolioPages = Array.from(document.querySelectorAll(".portfolio-page"));
    }

    function setCurrentPage(page) {
        currentPage = page;
    }

    function getCurrentPage() {
        return currentPage;
    }

    function getPages() {
        return portfolioPages;
    }

    return {
        initialize,
        setCurrentPage,
        getCurrentPage,
        getPages
    };
})();