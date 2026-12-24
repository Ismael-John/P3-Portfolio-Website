window.PortfolioSocialMarkup = (() => {
    function createConnectInfo() {
        const container = document.createElement("div");
        const heading = document.createElement("div");
        const subtitle = document.createElement("div");

        container.className = "social-connect-info";

        heading.className = "social-connect-heading";
        heading.textContent = "CONNECT";

        subtitle.className = "social-connect-subtitle";
        subtitle.textContent = "Find me across the web.";

        container.append(heading, subtitle);

        return container;
    }

    function createPortrait(index, hovered) {
        const portrait = document.createElement("img");

        portrait.className = "social-row-portrait " +
            (hovered ? "social-row-portrait-hover" : "social-row-portrait-normal");

        portrait.src = PortfolioSocialPortraits.getPortrait(index, hovered);
        portrait.alt = "";
        portrait.draggable = false;

        return portrait;
    }

    function createVisit() {
        const visit = document.createElement("span");
        const text = document.createElement("span");
        const arrow = document.createElement("span");

        visit.className = "social-row-visit";

        text.className = "social-row-visit-text";
        text.textContent = "Visit";

        arrow.className = "social-row-arrow";
        arrow.textContent = ">";
        arrow.setAttribute("aria-hidden", "true");

        visit.append(text, arrow);

        return visit;
    }

    function createRow(social, position) {
        const row = document.createElement("a");
        const background = document.createElement("div");
        const name = document.createElement("span");
        const slash = document.createElement("span");

        row.className = "social-row";
        row.dataset.socialIndex = social.index;
        row.style.setProperty("--social-entry-index", String(position));
        row.setAttribute("aria-label", "Visit " + social.name);

        PortfolioSocialLinks.configureLink(row, social);

        background.className = "social-row-background";

        name.className = "social-row-name";
        name.textContent = social.name;

        slash.className = "social-row-slash";
        slash.setAttribute("aria-hidden", "true");

        row.append(
            background,
            PortfolioSocialOutline.create(),
            createPortrait(social.index, false),
            createPortrait(social.index, true),
            name,
            slash,
            createVisit()
        );

        PortfolioSocialEvents.bind(row, social);

        return row;
    }

    function createList() {
        const list = document.createElement("div");

        list.className = "social-list";
        list.setAttribute("aria-label", "Social links");

        PortfolioSocialData.forEach((social, position) => {
            list.appendChild(createRow(social, position));
        });

        return list;
    }

    return {
        createConnectInfo,
        createList
    };
})();