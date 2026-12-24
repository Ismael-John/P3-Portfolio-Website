window.PortfolioProjectsMarkup = (() => {
    function createCard(project) {
        const card = document.createElement("button");

        card.className = "project-card";
        card.type = "button";
        card.dataset.projectUrl = project.url;

        card.innerHTML = [
            '<span class="project-main-shape">',
                '<span class="project-name"></span>',
                '<span class="project-rank-label">BUILD</span>',
                '<span class="project-number"></span>',
                '<span class="project-category"></span>',
            '</span>',

            '<span class="project-badge">',
                '<span class="project-badge-inner">',
                    '<span class="project-badge-number"></span>',
                '</span>',
            '</span>'
        ].join("");

        card.querySelector(".project-name").textContent = project.name;
        card.querySelector(".project-number").textContent = project.build;
        card.querySelector(".project-category").textContent = project.category;
        card.querySelector(".project-badge-number").textContent = project.numeral;

        return card;
    }

    return { createCard };
})();