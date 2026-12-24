window.PortfolioAboutGalleryImages = (() => {
    function create(gallery, photos) {
        let currentImage = gallery.querySelector(".asg-current");
        let incomingImage = gallery.querySelector(".asg-incoming");
        let currentIndex = 0;

        function wrapIndex(index) {
            return (index + photos.length) % photos.length;
        }

        function setSource(image, index) {
            const photo = photos[index];

            image.src = photo.src;
            image.alt = photo.alt;
        }

        function reset() {
            currentImage.className = "asg-photo asg-current";
            incomingImage.className = "asg-photo asg-incoming";

            currentImage.removeAttribute("aria-hidden");
            incomingImage.setAttribute("aria-hidden", "true");
        }

        async function loadImage(image) {
            if (typeof image.decode === "function") {
                await image.decode();
            }
        }

        async function initialize() {
            setSource(currentImage, currentIndex);
            reset();

            await loadImage(currentImage);
        }

        async function prepare(index) {
            reset();
            setSource(incomingImage, index);

            await loadImage(incomingImage);
        }

        function swap(index) {
            const previousImage = currentImage;

            currentImage = incomingImage;
            incomingImage = previousImage;
            currentIndex = index;

            reset();
        }

        function getNextIndex(direction) {
            return wrapIndex(currentIndex + direction);
        }

        function getIncomingImage() {
            return incomingImage;
        }

        return {
            initialize,
            prepare,
            swap,
            reset,
            getNextIndex,
            getIncomingImage
        };
    }

    return { create };
})();