window.PortfolioPageMap = (() => {
    const pages = {
        "ABOUT ME": {
            pageId: "page-about",
            historyName: "about",
            buttonSelector: ".button-skill"
        },
        "PROJECTS": {
            pageId: "page-projects",
            historyName: "projects",
            buttonSelector: ".button-item"
        },
        "EXPERIENCE": {
            pageId: "page-experience",
            historyName: "experience",
            buttonSelector: ".button-equipment"
        },
        "SKILLS": {
            pageId: "page-skills",
            historyName: "skills",
            buttonSelector: ".button-persona"
        },
        "SOCIAL CONTACT": {
            pageId: "page-social",
            historyName: "social",
            buttonSelector: ".button-status"
        },
        "SITE SETTINGS": {
            pageId: "page-settings",
            historyName: "settings",
            buttonSelector: ".button-calendar"
        }
    };

    function getByButtonName(buttonName) {
        return pages[buttonName] || null;
    }

    function getByHistoryName(historyName) {
        return Object.values(pages).find(page => {
            return page.historyName === historyName;
        }) || null;
    }

    return {
        getByButtonName,
        getByHistoryName
    };
})();