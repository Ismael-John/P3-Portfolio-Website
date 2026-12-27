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

    function switchToMain() {
        if (getComputedStyle(intro).display === "none") {
            return;
        }

        mainMenu.style.display = "block";

        if (mainVideo.currentTime !== 0) {
            mainVideo.currentTime = 0;
        }

        if (!document.querySelector(".menu").classList.contains("animations-paused")) {
            mainVideo.play().catch(console.warn);
        }

        intro.style.display = "none";
    }

    function finishHiddenIntro() {
        if (getComputedStyle(intro).display === "none") {
            return;
        }

        introVideo.pause();
        switchToMain();
    }

    function skipIntro() {
        clearTimeout(soundTimer);
        clearTimeout(menuTimer);

        introVideo.pause();

        if (introSound) {
            introSound.pause();
        }

        intro.style.display = "none";

        PortfolioMenuVisibility.show();
        PortfolioMenuVisibility.enable();
        PortfolioHologram.show();
        PortfolioReducedMotion.refreshVideos();

        finishIntroSound();
    }

    function beginIntro() {
        if (PortfolioReducedMotionPreference.isEnabled()) {
            startScreen.style.display = "none";
            skipIntro();
            return;
        }

        intro.style.display = "flex";

        setMenuElementsVisible(false);

        PortfolioHologram.scheduleAppearance();

        if (introVideo.currentTime !== 0) {
            introVideo.currentTime = 0;
        }

        introVideo.play().catch(console.warn);
        startScreen.style.display = "none";

        soundTimer = setTimeout(playIntroSound, INTRO_SOUND_DELAY);

        menuTimer = setTimeout(() => {
            setMenuElementsVisible(true);
        }, MENU_SHOW_DELAY);
    }

    async function prepare() {
        mainMenu.style.display = "block";

        await PortfolioAssetPreloader.waitForMedia(
            mainVideo,
            "Main menu video"
        );

        await new Promise(resolve => {
            requestAnimationFrame(() => {
                requestAnimationFrame(resolve);
            });
        });

        if (PortfolioReducedMotionPreference.isEnabled()) {
            intro.style.display = "none";
            return;
        }

        intro.style.display = "flex";

        await PortfolioAssetPreloader.waitForMedia(
            introVideo,
            "Intro video"
        );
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
        prepare,
        start,
        skipIntro,
        finishHiddenIntro,
        isIntroSoundFinished
    };
})();