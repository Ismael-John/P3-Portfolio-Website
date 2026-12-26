window.PortfolioStartupIntro = (() => {
    const INTRO_SOUND_DELAY = 1000;
    const MENU_SHOW_DELAY = 1420;

    const startScreen = document.getElementById("start-screen");
    const intro = document.getElementById("intro");
    const introVideo = document.getElementById("intro-video");
    const mainMenu = document.getElementById("main-menu");
    const mainVideo = document.getElementById("background-video");

    let introSoundFinished = false;
    let introSound;
    let soundTimer;
    let menuTimer;

    function finishIntroSound() {
        if (introSoundFinished) {
            return;
        }

        introSoundFinished = true;

        window.dispatchEvent(new Event("portfolio:intro-sound-finished"));
    }

    function playIntroSound() {
        introSound = PortfolioAudio.play("intro");

        if (!introSound || introSound.ended) {
            finishIntroSound();
            return;
        }

        introSound.addEventListener("ended", finishIntroSound, { once: true });
        introSound.addEventListener("error", finishIntroSound, { once: true });
    }

    function setMenuElementsVisible(visible) {
        document.querySelector(".menu").style.display =
            visible ? "flex" : "none";

        document.getElementById("side-text").style.display =
            visible ? "block" : "none";

        document.getElementById("side-text-top").style.display =
            visible ? "block" : "none";
    }

    function releaseIntroVideo() {
        const url = introVideo.getAttribute("src");

        if (!url) {
            return;
        }

        introVideo.removeEventListener("ended", switchToMain);
        introVideo.pause();
        introVideo.preload = "none";
        introVideo.removeAttribute("src");
        introVideo.load();

        PortfolioAssetPreloader.releaseMediaURL(url);
    }

    function switchToMain() {
        if (getComputedStyle(intro).display === "none") {
            return;
        }

        intro.style.display = "none";
        mainMenu.style.display = "block";

        mainVideo.currentTime = 0;

        if (!document.querySelector(".menu").classList.contains("animations-paused")) {
            mainVideo.play().catch(console.warn);
        }

        releaseIntroVideo();
    }

    function finishHiddenIntro() {
        if (getComputedStyle(intro).display === "none") {
            return;
        }

        switchToMain();
    }

    function skipIntro() {
        clearTimeout(soundTimer);
        clearTimeout(menuTimer);

        if (introSound) {
            introSound.pause();
        }

        intro.style.display = "none";

        PortfolioMenuVisibility.show();
        PortfolioMenuVisibility.enable();
        PortfolioHologram.show();
        PortfolioReducedMotion.refreshVideos();
        releaseIntroVideo();

        finishIntroSound();
    }

    function beginIntro() {
        startScreen.style.display = "none";

        if (PortfolioReducedMotionPreference.isEnabled()) {
            skipIntro();
            return;
        }

        intro.style.display = "flex";

        setMenuElementsVisible(false);

        PortfolioHologram.scheduleAppearance();

        introVideo.currentTime = 0;
        introVideo.play().catch(console.warn);

        soundTimer = setTimeout(playIntroSound, INTRO_SOUND_DELAY);

        menuTimer = setTimeout(() => {
            setMenuElementsVisible(true);
        }, MENU_SHOW_DELAY);
    }

    function start() {
        PortfolioAudio.play("weaponPull");

        const duration = PortfolioStartupUtils.readMilliseconds(
            startScreen, "--startup-exit-duration", 550
        );

        startScreen.classList.add("startup-exiting");

        setTimeout(beginIntro, duration);
    }

    function initialize() {
        introVideo.addEventListener("ended", switchToMain);
    }

    function isIntroSoundFinished() {
        return introSoundFinished;
    }

    return {
        initialize,
        start,
        skipIntro,
        finishHiddenIntro,
        isIntroSoundFinished
    };
})();