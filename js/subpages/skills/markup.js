window.PortfolioSkillsMarkup = (() => {
    function updateCards(root, skills, expandedSkill, selectedSkill) {
        const list = root.querySelector(".skills-list");

        list.innerHTML = PortfolioSkillsCardMarkup.render(
            skills,
            expandedSkill,
            selectedSkill
        );

        PortfolioSkillsCardGeometry.update(root);
    }

    function updateCategories(root, activeCategory) {
        const tabs = root.querySelectorAll(".skills-tab");

        tabs.forEach(tab => {
            const selected = Number(tab.dataset.skillsTab) === activeCategory;

            tab.classList.toggle("selected", selected);
            tab.setAttribute("aria-pressed", selected);
        });
    }

    function render(root, categories, activeCategory, expandedSkill, selectedSkill) {
        const content = document.createElement("div");
        const title = document.createElement("h2");
        const tabs = document.createElement("div");
        const list = document.createElement("div");

        content.className = "skills-content";

        title.className = "skills-title";
        title.textContent = "SKILLS";

        tabs.className = "skills-tabs";
        tabs.setAttribute("role", "group");
        tabs.setAttribute("aria-label", "Skill categories");

        tabs.innerHTML = PortfolioSkillsCategoryMarkup.render(
            categories,
            activeCategory
        );

        list.className = "skills-list";

        content.append(title, tabs, list);
        root.replaceChildren(content);

        const skills = categories[activeCategory]?.skills || [];

        updateCards(root, skills, expandedSkill, selectedSkill);

        PortfolioSkillsCategorySelector.reset();

        PortfolioSkillsCategorySelector.positionSelector(
            root,
            activeCategory,
            true
        );
    }

    return {
        render,
        updateCards,
        updateCategories
    };
})();