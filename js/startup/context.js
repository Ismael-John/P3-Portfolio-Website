(() => {
    const CONTEXT_INTERVAL = 2000;

    const contextMessages = [
        "Change language in Site Settings.",
        "If you experience performance issues, enable Reduced Motion in Site Settings.",
        "Optimized for both portrait and landscape mobile orientations.",
        "For the best experience, visit on desktop."
    ];

    const contextMessage = document.getElementById("startup-context-message");
    const startButton = document.getElementById("startup-evoker-button");

    if (!contextMessage || !startButton) {
        return;
    }

    let contextIndex = 0;
    let fadeTimer = null;

    function stopContextMessages() {
        clearInterval(contextTimer);
        clearTimeout(fadeTimer);

        fadeTimer = null;
        contextMessage.classList.remove("is-fading");
    }

    function rotateContextMessage() {
        const fadeDuration = parseFloat(
            getComputedStyle(contextMessage)
                .getPropertyValue("--context-transition-duration")
        ) || 0;

        contextMessage.classList.add("is-fading");

        fadeTimer = setTimeout(() => {
            contextIndex = (contextIndex + 1) % contextMessages.length;
            contextMessage.textContent = contextMessages[contextIndex];
            contextMessage.classList.remove("is-fading");

            fadeTimer = null;
        }, fadeDuration);
    }

    contextMessage.textContent = contextMessages[contextIndex];
    contextMessage.removeAttribute("aria-hidden");

    const contextTimer = setInterval(
        rotateContextMessage,
        CONTEXT_INTERVAL
    );

    startButton.addEventListener("click", stopContextMessages, { once: true });
})();