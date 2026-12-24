window.PortfolioSocialAnimation = (() => {
    let animationFrame = null;

    function replay(list, isPageVisible) {
        if (!list || !list.isConnected) {
            return;
        }

        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
        }

        const rows = list.querySelectorAll(".social-row");

        rows.forEach(row => {
            row.classList.remove("social-row-enter");
        });

        void list.offsetWidth;

        animationFrame = requestAnimationFrame(() => {
            animationFrame = null;

            if (!isPageVisible()) {
                return;
            }

            rows.forEach(row => {
                row.classList.add("social-row-enter");
            });
        });
    }

    return { replay };
})();