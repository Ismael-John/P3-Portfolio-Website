window.PortfolioSkillsCardMarkup = (() => {
    function createNumber(index) {
        const mask = document.createElement("div");
        const number = document.createElement("span");

        mask.className = "skills-item-number-mask";
        mask.setAttribute("aria-hidden", "true");

        number.className = "skills-item-number";
        number.textContent = String(index + 1).padStart(2, "0");

        mask.appendChild(number);

        return mask;
    }

    function createInformation(skill) {
        const information = document.createElement("span");
        const name = document.createElement("span");
        const type = document.createElement("span");

        information.className = "skills-item-information";

        name.className = "skills-item-name";
        name.textContent = skill.name;

        type.className = "skills-item-type";
        type.textContent = skill.type;

        information.append(name, type);

        return information;
    }

    function createButton(skill, index, expanded, selected) {
        const button = document.createElement("button");
        const arrow = document.createElement("span");

        button.className = "skills-item-button";
        button.type = "button";
        button.dataset.skillsItem = index;

        button.setAttribute("aria-expanded", expanded);
        button.setAttribute("aria-current", selected);

        arrow.className = "skills-item-arrow";
        arrow.textContent = expanded ? "CLOSE" : "EXPAND";

        button.append(createInformation(skill), arrow);

        return button;
    }

    function createProgress(skill) {
        const progress = document.createElement("div");

        progress.className = "skills-item-progress";
        progress.appendChild(
            PortfolioSkillsProgress.create(skill.level)
        );

        return progress;
    }

    function createCard(skill, index, expandedSkill, selectedSkill) {
        const expanded = index === expandedSkill;
        const selected = index === selectedSkill;

        const card = document.createElement("article");

        card.className = "skills-item";
        card.dataset.skillsCard = index;

        card.classList.toggle("expanded", expanded);
        card.classList.toggle("skills-card-selected", selected);

        card.append(
            createNumber(index),
            createButton(skill, index, expanded, selected),
            createProgress(skill)
        );

        if (expanded) {
            const description = document.createElement("div");

            description.className = "skills-item-description";
            description.textContent = skill.description;

            card.appendChild(description);
        }

        return card;
    }

    function render(skills, expandedSkill, selectedSkill) {
        const container = document.createElement("div");

        if (!skills.length) {
            const message = document.createElement("p");

            message.className = "skills-empty";
            message.textContent = "No skills added yet.";

            container.appendChild(message);
        }

        skills.forEach((skill, index) => {
            container.appendChild(
                createCard(skill, index, expandedSkill, selectedSkill)
            );
        });

        return container.innerHTML;
    }

    return {
        render
    };
})();