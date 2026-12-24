window.PortfolioAboutGalleryControls = (() => {
    function create(gallery, changePhoto) {
        const previousButton = gallery.querySelector(".asg-previous");
        const nextButton = gallery.querySelector(".asg-next");

        function setDisabled(disabled) {
            previousButton.disabled = disabled;
            nextButton.disabled = disabled;
        }

        function playSound() {
            if (window.PortfolioAudio &&
                typeof PortfolioAudio.play === "function") {
                PortfolioAudio.play("settingsSwitch");
            }
        }

        previousButton.addEventListener("click", () => {
            changePhoto(-1);
        });

        nextButton.addEventListener("click", () => {
            changePhoto(1);
        });

        return {
            setDisabled,
            playSound
        };
    }

    return { create };
})();