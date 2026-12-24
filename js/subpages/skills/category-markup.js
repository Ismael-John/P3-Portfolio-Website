window.PortfolioSkillsCategoryMarkup = (() => {
    const categoryIcons = {
        "PROGRAMMING": "assets/images/programming.png",
        "DATA & AI": "assets/images/data.png",
        "TOOLS": "assets/images/tools.png",
        "LANGUAGES": "assets/images/lang.png"
    };

    function createIcon(category) {
        const name = category.name.trim().toUpperCase();
        const source = categoryIcons[name];

        if (!source) {
            return null;
        }

        const icon = document.createElement("img");

        icon.className = "skills-tab-icon";
        icon.src = source;
        icon.alt = "";
        icon.draggable = false;
        icon.setAttribute("aria-hidden", "true");

        return icon;
    }

    function createTab(category, index, activeCategory) {
        const selected = index === activeCategory;
        const button = document.createElement("button");

        button.className = "skills-tab";
        button.classList.toggle("selected", selected);
        button.type = "button";
        button.dataset.skillsTab = index;
        button.setAttribute("aria-pressed", selected);

        const icon = createIcon(category);
        const equipped = document.createElement("span");
        const label = document.createElement("span");

        equipped.className = "skills-tab-equipped";
        equipped.textContent = "SELECTED";
        equipped.setAttribute("aria-hidden", "true");

        label.className = "skills-tab-label";
        label.textContent = category.name;

        if (icon) {
            button.appendChild(icon);
        }

        button.append(equipped, label);

        return button;
    }

    function createSelector(className) {
        const selector = document.createElement("div");

        selector.className = className;
        selector.setAttribute("aria-hidden", "true");

        return selector;
    }

    function render(categories, activeCategory) {
        const container = document.createElement("div");

        container.append(
            createSelector("skills-selector-red"),
            createSelector("skills-selector-white")
        );

        categories.forEach((category, index) => {
            container.appendChild(
                createTab(category, index, activeCategory)
            );
        });

        return container.innerHTML;
    }

    return { render };
})();