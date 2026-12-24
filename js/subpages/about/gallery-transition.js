window.PortfolioAboutGalleryTransition = (() => {
    function create(gallery, images) {
        const motion = PortfolioAboutGalleryMotion;

        let timer = null;
        let complete = null;

        function finish() {
            if (!complete) {
                return;
            }

            clearTimeout(timer);

            gallery.removeEventListener(
                "transitionend",
                handleTransitionEnd
            );

            gallery.classList.remove("asg-animating");

            const resolve = complete;

            timer = null;
            complete = null;

            resolve();
        }

        function handleTransitionEnd(event) {
            if (event.target === images.getIncomingImage() &&
                event.propertyName === "opacity") {
                finish();
            }
        }

        function handleMotionChange() {
            if (motion.isReduced()) {
                finish();
            }
        }

        function play(direction) {
            const duration = motion.getDuration(gallery);
            const incomingImage = images.getIncomingImage();

            gallery.style.setProperty(
                "--asg-direction",
                direction < 0 ? "-1" : "1"
            );

            if (motion.isReduced() || duration === 0) {
                return Promise.resolve();
            }

            return new Promise(resolve => {
                complete = resolve;

                void incomingImage.offsetWidth;

                gallery.classList.add("asg-animating");

                void incomingImage.offsetWidth;

                gallery.addEventListener(
                    "transitionend",
                    handleTransitionEnd
                );

                incomingImage.classList.add("asg-visible");

                timer = setTimeout(finish, duration + 100);
            });
        }

        motion.listen(handleMotionChange);

        return { play };
    }

    return { create };
})();