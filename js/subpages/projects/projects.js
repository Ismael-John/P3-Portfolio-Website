window.PortfolioProjects = (() => {
    const projectCards = [];

    function selectProjectCard(selectedCard) {
        projectCards.forEach(card => {
            card.classList.toggle("selected", card === selectedCard);
        });
    }

    function openProject(card) {
        const projectURL = card.dataset.projectUrl;

        if (!projectURL) {
            return;
        }

        window.open(projectURL, "_blank", "noopener,noreferrer");
    }

    function handleProjectHover(card) {
        if (card.classList.contains("selected")) {
            return;
        }

        PortfolioAudio.play("hover");
        selectProjectCard(card);
    }

    function handleProjectClick(card) {
        selectProjectCard(card);
        PortfolioAudio.play("click");
        openProject(card);
    }

    function initializeProjectCard(card) {
        card.addEventListener("mouseenter", () => {
            handleProjectHover(card);
        });

        card.addEventListener("click", () => {
            handleProjectClick(card);
        });
    }

    function initialize() {
        const container = document.querySelector(
            "#page-projects .projects-content"
        );

        if (!container || projectCards.length > 0) {
            return;
        }

        PortfolioProjectsData.forEach(project => {
            const card = PortfolioProjectsMarkup.createCard(project);

            projectCards.push(card);
            container.appendChild(card);

            initializeProjectCard(card);
        });

        if (projectCards.length > 0) {
            selectProjectCard(projectCards[0]);
        }
    }

    initialize();

    return { initialize };
})();