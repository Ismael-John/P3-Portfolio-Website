window.PortfolioSocialAnimation = (() => {
    let animationFrame = null;

    function replay(list, isPageVisible) {
        if (!list || !list.isConnected) {
            return;
        }

        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }

        const rows = list.querySelectorAll(".social-row");

        if (document.documentElement.classList.contains("reduced-motion") ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            if (isPageVisible()) {
                rows.forEach(row => {
                    row.classList.add("social-row-enter");
                });
            }

            return;
        }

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