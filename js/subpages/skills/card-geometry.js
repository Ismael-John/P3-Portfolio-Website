window.PortfolioSkillsCardGeometry = (() => {
    const defaultHeight = 94;

    function update(root) {
        if (!root) {
            return;
        }

        const cards = Array.from(
            root.querySelectorAll(".skills-item")
        );

        if (!cards.length) {
            return;
        }

        const closedCards = cards.filter(card =>
            !card.classList.contains("expanded")
        );

        let referenceHeight = defaultHeight;

        if (closedCards.length) {
            referenceHeight = Math.min(
                ...closedCards.map(card => card.offsetHeight)
            );
        }

        cards.forEach(card => {
            const extraHeight = Math.max(
                0,
                card.offsetHeight - referenceHeight
            );

            card.style.setProperty(
                "--skills-card-extra-height",
                extraHeight + "px"
            );
        });
    }

    return {
        update
    };
})();