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

        track(this);

        try {
            const playback = playNative(this, args);

            playback?.catch(() => {
                if (isInactive(this)) {
                    untrack(this);
                }
            });

            return playback;
        } catch (error) {
            untrack(this);
            throw error;
        }
    }

    function isInactive(audio) {
        return audio.paused || audio.ended || Boolean(audio.error);
    }

    function track(audio) {
        if (activeAudio.has(audio)) return;

        activeAudio.add(audio);
        audio.addEventListener("pause", handleAudioStop);
        audio.addEventListener("ended", handleAudioStop);
        audio.addEventListener("error", handleAudioStop);
    }

    function untrack(audio) {
        if (!activeAudio.delete(audio)) return;

        audio.removeEventListener("pause", handleAudioStop);
        audio.removeEventListener("ended", handleAudioStop);
        audio.removeEventListener("error", handleAudioStop);
    }

    function handleAudioStop(event) {
        const audio = event.target;

        if (isInactive(audio)) {
            untrack(audio);
        }
    }

    function trackAudio(event) {
        const audio = event.target;

        if (!(audio instanceof HTMLAudioElement)) return;

        if (!PortfolioAudioPreference.isEnabled()) {
            audio.pause();
            return;
        }

        if (!isInactive(audio)) {
            track(audio);
        }
    }

    function stopAll() {
        activeAudio.forEach(audio => {
            audio.pause();
            untrack(audio);
        });

        document.querySelectorAll("audio").forEach(audio => audio.pause());
    }

    function getActiveCount() {
        return activeAudio.size;
    }

    function initialize() {
        HTMLMediaElement.prototype.play = guardedPlay;

        document.addEventListener("play", trackAudio, true);
    }

    return {
        initialize,
        playNative,
        stopAll,
        getActiveCount
    };
})();