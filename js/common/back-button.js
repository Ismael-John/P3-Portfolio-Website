const backButtons = document.querySelectorAll(".back-button");

let backHoverPlaying = false;

function createBackButtonContent() {
    return `
        <span class="back-arrow" aria-hidden="true">
            <svg
                class="back-arrow-svg"
                viewBox="0 0 70 70"
                xmlns="http://www.w3.org/2000/svg">

                <polyline
                    class="back-arrow-black"
                    points="56,9 22,35 56,61">
                </polyline>

                <polyline
                    class="back-arrow-white"
                    points="56,9 22,35 56,61">
                </polyline>

                <polygon
                    class="back-arrow-red-triangle"
                    points="8,35 47,7 47,63">
                </polygon>
            </svg>
        </span>

        <span class="back-text">BACK</span>
    `;
}

function handleBackHover() {
    if (backHoverPlaying) {
        return;
    }

    backHoverPlaying = true;

    const sound = PortfolioAudio.play("backHover");

    if (!sound) {
        backHoverPlaying = false;
        return;
    }

    sound.addEventListener("ended", () => {
        backHoverPlaying = false;
    }, { once: true });
}

function handleBackClick() {
    history.back();
}

function initializeBackButton(backButton) {
    backButton.innerHTML = createBackButtonContent();

    backButton.addEventListener("mouseenter", handleBackHover);
    backButton.addEventListener("click", handleBackClick);
}

backButtons.forEach(initializeBackButton);