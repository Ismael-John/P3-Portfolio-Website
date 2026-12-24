window.PortfolioAudio = (() => {
    const preference = PortfolioAudioPreference;
    const playback = PortfolioAudioPlayback;
    const guard = PortfolioAudioGuard;

    function createSound(name) {
        const sound = PortfolioAudioConfig.pageSounds[name];

        if (!sound) return null;

        return playback.createAudio(sound.path, sound.volume);
    }

    function playSound(audio) {
        return playback.playAudio(audio);
    }

    function play(name) {
        return playback.play(name);
    }

    function playSettingsSwitch() {
        return playback.play("settingsSwitch", true);
    }

    function prepareStartup() {
        return playback.prepareStartup();
    }

    function isEnabled() {
        return preference.isEnabled();
    }

    function setEnabled(value) {
        if (!preference.setEnabled(value)) return false;

        const enabled = isEnabled();

        if (!enabled) guard.stopAll();

        document.dispatchEvent(
            new CustomEvent("portfolio:soundchange", {
                detail: { enabled }
            })
        );

        return true;
    }

    function getStatus() {
        const enabled = isEnabled();

        return {
            enabled,
            savedValue: enabled ? "on" : "off",
            activeAudioCount: guard.getActiveCount()
        };
    }

    playback.initialize();
    guard.initialize();

    return {
        createSound,
        playSound,
        play,
        playSettingsSwitch,
        prepareStartup,
        isEnabled,
        setEnabled,
        getStatus
    };
})();