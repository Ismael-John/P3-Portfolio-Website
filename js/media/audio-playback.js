window.PortfolioAudioPlayback = (() => {
    const config = PortfolioAudioConfig;
    const source = PortfolioAudioSource;
    const sounds = {};

    function createAudio(path, volume = 1) {
        const audio = new Audio();

        audio.preload = "auto";
        audio.dataset.originalSource = path;
        audio.volume = volume * config.masterVolume;

        return audio;
    }

    function initialize() {
        Object.entries(config.soundPaths).forEach(([name, path]) => {
            sounds[name] = createAudio(path, config.volumes[name] ?? 1);
        });
    }

    async function prepareStartup() {
        const preloader = window.PortfolioAssetPreloader;

        await Promise.all(
            Object.entries(sounds).map(async ([name, audio]) => {
                if (!source.assignPreparedSource(audio, config.soundPaths[name])) {
                    throw new Error("Prepared audio missing: " + name);
                }

                await preloader.waitForMedia(audio, name, {
                    timeout: 3000,
                    allowTimeout: true
                });
            })
        );
    }

    function playAudio(audio, bypassMute = false) {
        if (!audio) return null;
        if (!bypassMute && !PortfolioAudioPreference.isEnabled()) return null;

        try {
            source.ensureSource(audio, audio.dataset.originalSource);

            audio.pause();
            audio.currentTime = 0;

            const playback = bypassMute
                ? PortfolioAudioGuard.playNative(audio)
                : audio.play();

            playback?.catch(error => console.warn(error));
        } catch (error) {
            console.warn(error);
        }

        return audio;
    }

    function play(name, bypassMute = false) {
        return playAudio(sounds[name], bypassMute);
    }

    return {
        initialize,
        prepareStartup,
        createAudio,
        playAudio,
        play
    };
})();