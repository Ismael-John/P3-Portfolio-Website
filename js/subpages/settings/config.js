window.PortfolioSettingsConfig = {
    pageId: "page-settings",

    rowSelector: ".settings-row",
    optionSelector: ".settings-option",

    defaultSetting: "language",

    defaultValues: {
        language: "English",
        audio: "On",
        motion: "Off"
    },

    switcherSettings: new Set([
        "language",
        "audio",
        "motion"
    ]),

    actionSettings: new Set([
        "resume",
        "credits",
        "report"
    ]),

    reportUrl: "https://forms.gle/scC6mJ5rgrfLuTqj9",

    actionHighlightDuration: 200
};