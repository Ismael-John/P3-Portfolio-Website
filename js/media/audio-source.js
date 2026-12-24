window.PortfolioAudioSource = (() => {
    function assignPreparedSource(audio, path) {
        const url = window.PortfolioAssetPreloader?.getMediaURL(path);

        if (!url) return false;

        if (audio.getAttribute("src") !== url) {
            audio.src = url;
        }

        return true;
    }

    function ensureSource(audio, path) {
        if (audio.getAttribute("src")) return;

        if (!assignPreparedSource(audio, path)) {
            audio.src = path;
        }
    }

    return {
        assignPreparedSource,
        ensureSource
    };
})();