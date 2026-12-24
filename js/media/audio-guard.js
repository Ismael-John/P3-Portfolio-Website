window.PortfolioAudioGuard = (() => {
    const activeAudio = new Set();
    const nativePlay = HTMLMediaElement.prototype.play;

    function playNative(audio, args = []) {
        return nativePlay.apply(audio, args);
    }

    function guardedPlay(...args) {
        if (!(this instanceof HTMLAudioElement)) {
            return playNative(this, args);
        }

        if (!PortfolioAudioPreference.isEnabled()) {
            this.pause();
            return Promise.resolve();
        }

        const path = this.dataset.originalSource || this.getAttribute("src");

        if (path && !path.startsWith("blob:")) {
            PortfolioAudioSource.assignPreparedSource(this, path);
        }

        activeAudio.add(this);

        try {
            const playback = playNative(this, args);

            playback?.catch(() => activeAudio.delete(this));

            return playback;
        } catch (error) {
            activeAudio.delete(this);
            throw error;
        }
    }

    function trackAudio(event) {
        const audio = event.target;

        if (!(audio instanceof HTMLAudioElement)) return;

        if (!PortfolioAudioPreference.isEnabled()) {
            audio.pause();
            return;
        }

        activeAudio.add(audio);
    }

    function untrackAudio(event) {
        activeAudio.delete(event.target);
    }

    function stopAll() {
        activeAudio.forEach(audio => audio.pause());
        activeAudio.clear();

        document.querySelectorAll("audio").forEach(audio => audio.pause());
    }

    function getActiveCount() {
        return activeAudio.size;
    }

    function initialize() {
        HTMLMediaElement.prototype.play = guardedPlay;

        document.addEventListener("play", trackAudio, true);
        document.addEventListener("pause", untrackAudio, true);
        document.addEventListener("ended", untrackAudio, true);
    }

    return {
        initialize,
        playNative,
        stopAll,
        getActiveCount
    };
})();