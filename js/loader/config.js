window.PortfolioLoaderConfig = (() => {
    const pages = [
        "webpages/about.html",
        "webpages/projects.html",
        "webpages/experience.html",
        "webpages/skills.html",
        "webpages/social.html",
        "webpages/settings.html"
    ];

    const preloaderScripts = [
        "js/startup/context.js",
        "js/common/viewport.js",
        "js/startup/preloader/config.js",
        "js/startup/preloader/progress.js",
        "js/startup/preloader/assets.js",
        "js/startup/preloader/tasks.js",
        "js/startup/preloader/preloader.js"
    ];

    const scripts = [
        "js/common/visibility.js",

        "js/media/audio-config.js",
        "js/media/audio-preference.js",
        "js/media/audio-source.js",
        "js/media/audio-guard.js",
        "js/media/audio-playback.js",
        "js/media/audio.js",

        "js/selector/config.js",
        "js/selector/svg.js",
        "js/selector/mask/mask.js",
        "js/selector/mask/red-overlap.js",
        "js/selector/caustics/clip.js",
        "js/selector/caustics/image.js",
        "js/selector/caustics/overlay.js",
        "js/selector/components/graphic.js",
        "js/selector/components/selector-hitbox.js",
        "js/selector/selector.js",

        "js/transitions/utils.js",
        "js/transitions/reset.js",
        "js/transitions/resize.js",

        "js/transitions/forward/overlay.js",
        "js/transitions/forward/transition.js",

        "js/transitions/back/config.js",
        "js/transitions/back/mask-elements.js",
        "js/transitions/back/mask.js",
        "js/transitions/back/animation.js",
        "js/transitions/back/cleanup.js",
        "js/transitions/back/transition.js",

        "js/accessibility/rm-preference.js",
        "js/accessibility/rm-fade.js",
        "js/accessibility/rm-page.js",
        "js/accessibility/rm-transitions.js",

        "js/menu/state.js",
        "js/menu/selection.js",
        "js/menu/hologram-overlay.js",
        "js/menu/visibility.js",
        "js/menu/events.js",
        "js/menu/menu.js",

        "js/navigation/pagefunctions/page-map.js",
        "js/navigation/pagefunctions/page-state.js",
        "js/navigation/pagefunctions/page-video.js",
        "js/navigation/pagefunctions/page-cleanup.js",
        "js/navigation/pagefunctions/open-page.js",
        "js/navigation/pagefunctions/close-page.js",
        "js/navigation/pagefunctions/restore-page.js",
        "js/navigation/history.js",
        "js/navigation/navigation.js",

        "js/startup/utils.js",
        "js/startup/loading.js",
        "js/startup/shine.js",
        "js/startup/intro.js",
        "js/startup/startup.js",

        "js/accessibility/rm-intro.js",

        "js/main.js",
        "js/common/back-button.js",

        "js/subpages/about/layout.js",

        "js/subpages/experience/info-data.js",
        "js/subpages/experience/info-markup.js",
        "js/subpages/experience/info-layout.js",
        "js/subpages/experience/info-audio.js",
        "js/subpages/experience/info-events.js",
        "js/subpages/experience/info.js",

        "js/subpages/experience/data.js",
        "js/subpages/experience/markup.js",
        "js/subpages/experience/selection.js",
        "js/subpages/experience/layout.js",

        "js/subpages/experience/animation-config.js",
        "js/subpages/experience/animation.js",
        "js/subpages/experience/visibility.js",
        "js/subpages/experience/tabs.js",

        "js/subpages/social/data.js",
        "js/subpages/social/audio.js",
        "js/subpages/social/links.js",
        "js/subpages/social/portraits.js",
        "js/subpages/social/outline.js",
        "js/subpages/social/events.js",
        "js/subpages/social/markup.js",
        "js/subpages/social/animation.js",
        "js/subpages/social/visibility.js",
        "js/subpages/social/social.js",

        "js/subpages/projects/data.js",
        "js/subpages/projects/markup.js",
        "js/subpages/projects/projects.js",

        "js/subpages/skills/data.js",
        "js/subpages/skills/audio.js",
        "js/subpages/skills/utils.js",

        "js/subpages/skills/category-markup.js",
        "js/subpages/skills/category-selector.js",

        "js/subpages/skills/card-progress.js",
        "js/subpages/skills/card-markup.js",
        "js/subpages/skills/card-geometry.js",
        "js/subpages/skills/card-selection.js",

        "js/subpages/skills/equip-animation.js",
        "js/subpages/skills/entry-animation.js",

        "js/subpages/skills/markup.js",
        "js/subpages/skills/events.js",
        "js/subpages/skills/lifecycle.js",
        "js/subpages/skills/skills.js",

        "js/language/data.js",
        "js/language/translator.js",
        "js/language/dom.js",
        "js/language/observer.js",
        "js/language/language.js",

        "js/subpages/about/language.js",

        "js/subpages/settings/config.js",
        "js/subpages/settings/language.js",
        "js/subpages/settings/elements.js",
        "js/subpages/settings/state.js",
        "js/subpages/settings/selection.js",
        "js/subpages/settings/options.js",
        "js/subpages/settings/actions.js",
        "js/subpages/settings/mouse.js",
        "js/subpages/settings/settings.js",

        "js/subpages/settings/pdf-download.js",
        "js/subpages/settings/credits-data.js",
        "js/subpages/settings/credits-markup.js",
        "js/subpages/settings/credits-events.js",
        "js/subpages/settings/credits.js",

        "js/accessibility/rm-video-config.js",
        "js/accessibility/rm-video-list.js",
        "js/accessibility/rm-video-frames.js",
        "js/accessibility/rm-videos.js",
        "js/accessibility/rm-settings.js",
        "js/accessibility/reduced-motion.js",

        "js/media/video-visibility.js",

        "js/subpages/about/gallery-data.js",
        "js/subpages/about/gallery-markup.js",
        "js/subpages/about/gallery-images.js",
        "js/subpages/about/gallery-motion.js",
        "js/subpages/about/gallery-transition.js",
        "js/subpages/about/gallery-controls.js",
        "js/subpages/about/gallery.js"
    ];

    return {
        pages,
        preloaderScripts,
        scripts
    };
})();