window.PortfolioStartupShine = (() => {
    let startScreen;
    let startButton;

    let shineTimer = null;
    let shineAnimation = null;
    let shineActive = false;
    let shineGeneration = 0;

    function readVariable(name) {
        return PortfolioStartupUtils.readVariable(startScreen, name);
    }

    function readMilliseconds(name, fallback) {
        return PortfolioStartupUtils.readMilliseconds(
            startScreen, name, fallback, true
        );
    }

    function getSettings() {
        return {
            firstDuration: readMilliseconds("--startup-shine-1-duration", 450),
            firstEasing: readVariable("--startup-shine-1-easing") || "ease-in-out",

            betweenDelay: readMilliseconds("--startup-shine-between-delay", 200),

            secondDuration: readMilliseconds("--startup-shine-2-duration", 650),
            secondEasing: readVariable("--startup-shine-2-easing") || "ease-in-out",

            repeatDelay: readMilliseconds("--startup-shine-repeat-delay", 2500),

            opacity: Math.max(
                0,
                Math.min(1, parseFloat(readVariable("--startup-shine-opacity")) || 0)
            )
        };
    }

    function createPolygon(x, width, offset) {
        return "polygon(" +
            x + "px 0%, " +
            (x + width) + "px 0%, " +
            (x + width + offset) + "px 100%, " +
            (x + offset) + "px 100%)";
    }

    function getGeometry(evoker) {
        const width = evoker.offsetWidth;
        const height = evoker.offsetHeight;

        if (width <= 0 || height <= 0) {
            return null;
        }

        const shineWidth = Math.max(
            1,
            parseFloat(readVariable("--startup-shine-width")) || 65
        );

        const angleText = readVariable("--startup-shine-angle") || "-20deg";

        let angle = parseFloat(angleText);

        if (!Number.isFinite(angle)) {
            angle = -20;
        }

        if (angleText.endsWith("rad")) {
            angle *= 180 / Math.PI;
        }

        angle = Math.max(-80, Math.min(80, angle));

        const offset = Math.tan(angle * Math.PI / 180) * height;
        const margin = shineWidth + Math.abs(offset) + 5;

        return {
            startX: -margin,
            endX: width + margin,
            width: shineWidth,
            offset
        };
    }

    function prefersReducedMotion() {
        return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    function canPlay() {
        return shineActive &&
            PortfolioStartupLoading.isReady() &&
            !PortfolioStartup.hasStarted() &&
            !startButton.disabled &&
            startButton.matches(":hover") &&
            !prefersReducedMotion();
    }

    function cancelAnimation() {
        if (!shineAnimation) {
            return;
        }

        shineAnimation.onfinish = null;
        shineAnimation.oncancel = null;
        shineAnimation.cancel();
        shineAnimation = null;
    }

    function stop() {
        shineActive = false;
        shineGeneration++;

        clearTimeout(shineTimer);
        shineTimer = null;

        cancelAnimation();
    }

    function wait(delay, generation, callback) {
        if (!canPlay()) {
            return;
        }

        shineTimer = setTimeout(() => {
            shineTimer = null;

            if (generation === shineGeneration && canPlay()) {
                callback();
            }
        }, delay);
    }

    function playSwipe(duration, easing, generation, onComplete) {
        if (generation !== shineGeneration || !canPlay()) {
            return;
        }

        const evoker = startButton.querySelector(".startup-evoker");

        if (!evoker) {
            return;
        }

        const geometry = getGeometry(evoker);

        if (!geometry) {
            return;
        }

        const settings = getSettings();

        const startPolygon = createPolygon(
            geometry.startX,
            geometry.width,
            geometry.offset
        );

        const endPolygon = createPolygon(
            geometry.endX,
            geometry.width,
            geometry.offset
        );

        cancelAnimation();

        shineAnimation = evoker.animate(
            [
                {
                    clipPath: startPolygon,
                    opacity: settings.opacity
                },
                {
                    clipPath: endPolygon,
                    opacity: settings.opacity
                }
            ],
            {
                duration: Math.max(1, duration),
                easing,
                fill: "none",
                iterations: 1,
                pseudoElement: "::after"
            }
        );

        const currentAnimation = shineAnimation;

        currentAnimation.onfinish = () => {
            if (shineAnimation === currentAnimation) {
                shineAnimation = null;
            }

            if (generation === shineGeneration && canPlay()) {
                onComplete();
            }
        };
    }

    function playSequence(generation) {
        if (!canPlay()) {
            return;
        }

        const settings = getSettings();

        function repeat() {
            wait(settings.repeatDelay, generation, () => {
                playSequence(generation);
            });
        }

        function secondSwipe() {
            playSwipe(
                settings.secondDuration,
                settings.secondEasing,
                generation,
                repeat
            );
        }

        function betweenSwipes() {
            wait(settings.betweenDelay, generation, secondSwipe);
        }

        playSwipe(
            settings.firstDuration,
            settings.firstEasing,
            generation,
            betweenSwipes
        );
    }

    function start() {
        if (shineActive ||
            !PortfolioStartupLoading.isReady() ||
            PortfolioStartup.hasStarted() ||
            startButton.disabled ||
            prefersReducedMotion() ||
            !Element.prototype.animate) {
            return;
        }

        shineActive = true;
        shineGeneration++;

        playSequence(shineGeneration);
    }

    function initialize() {
        startScreen = document.getElementById("start-screen");
        startButton = document.getElementById("startup-evoker-button");

        startButton.addEventListener("mouseenter", start);
        startButton.addEventListener("mouseleave", stop);

        startButton.addEventListener("blur", () => {
            if (!startButton.matches(":hover")) {
                stop();
            }
        });
    }

    return {
        initialize,
        start,
        stop
    };
})();