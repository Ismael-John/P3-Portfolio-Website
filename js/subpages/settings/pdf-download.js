window.PortfolioPDFDownload = (() => {
    const pdfDirectory = "assets/documents/";

    const pdfFiles = {
        en: "Portfolio_CV_EN.pdf",
        nl: "Portfolio_CV_NL.pdf"
    };

    function getCurrentLanguage() {
        const language = window.PortfolioLanguage?.getLanguage?.();

        return language === "nl" ? "nl" : "en";
    }

    function download() {
        const filename = pdfFiles[getCurrentLanguage()];
        const anchor = document.createElement("a");

        anchor.href = pdfDirectory + filename;
        anchor.download = filename;
        anchor.style.display = "none";

        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
    }

    return {
        download,
        getCurrentLanguage
    };
})();