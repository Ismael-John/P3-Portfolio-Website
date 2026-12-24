window.PortfolioAboutGallery = (() => {
    async function initialize() {
        const page = document.getElementById("page-about");

        if (!page || page.querySelector(".about-svg-gallery")) {
            return;
        }

        const stage = page.querySelector(".about-stage");
        const photos = PortfolioAboutGalleryData;

        if (!stage || photos.length < 2) {
            return;
        }

        const gallery = PortfolioAboutGalleryMarkup.create();
        const images = PortfolioAboutGalleryImages.create(gallery, photos);

        stage.appendChild(gallery);

        const transition = PortfolioAboutGalleryTransition.create(gallery, images);
        const controls = PortfolioAboutGalleryControls.create(gallery, changePhoto);

        let isAnimating = false;

        async function changePhoto(direction) {
            if (isAnimating) {
                return;
            }

            isAnimating = true;
            controls.setDisabled(true);
            controls.playSound();

            const nextIndex = images.getNextIndex(direction);

            try {
                await images.prepare(nextIndex);
                await transition.play(direction);

                images.swap(nextIndex);
            } catch (error) {
                images.reset();
                console.warn("Gallery photograph could not load:", error);
            } finally {
                isAnimating = false;
                controls.setDisabled(false);
            }
        }

        controls.setDisabled(true);

        try {
            await images.initialize();

            page.classList.add("about-svg-gallery-ready");
            controls.setDisabled(false);
        } catch (error) {
            gallery.remove();
            console.warn("Gallery initialization failed:", error);
        }
    }

    initialize();

    return { initialize };
})();