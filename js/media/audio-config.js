window.PortfolioAudioConfig = (() => {
    const storageKey = "portfolio-sound-effects";
    const folder = "assets/sounds/";
    const masterVolume = 0.5;

    const soundPaths = {
        intro: folder + "deck_ui_side_menu_fly_in.wav",
        hover: folder + "deck_ui_slider_up.wav",
        click: folder + "deck_ui_default_activation.wav",
        back: folder + "deck_ui_side_menu_fly_out.wav",
        backHover: folder + "deck_ui_tab_transition_01.wav",
        languageSwitch: folder + "deck_ui_show_modal.wav",
        weaponPull: folder + "snd_weaponpull.wav",
        settingsSwitch: folder + "deck_ui_toast.wav"
    };

    const volumes = {
        backHover: 0.5,
        weaponPull: 1,
        settingsSwitch: 0.8
    };

    const pageSounds = {
        popupClick: {
            path: folder + "COMSE_02.wav",
            volume: 1
        },
        skillsClick: {
            path: folder + "COMSE_29.wav",
            volume: 0.8
        },
        skillsRightCardClick: {
            path: soundPaths.settingsSwitch,
            volume: 0.8
        },
        socialHover: {
            path: soundPaths.hover,
            volume: 1
        },
        socialClick: {
            path: soundPaths.click,
            volume: 1
        }
    };

    return {
        storageKey,
        masterVolume,
        soundPaths,
        volumes,
        pageSounds
    };
})();