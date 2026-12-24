window.PortfolioCreditsMarkup = (() => {
    function createImage(className, filename) {
        const image = document.createElement("img");

        image.className = className;
        image.src = "assets/images/" + filename;
        image.alt = "";
        image.draggable = false;

        return image;
    }

    function create() {
        const overlay = document.createElement("div");
        const panel = document.createElement("div");
        const shadow = document.createElement("div");
        const titleBar = document.createElement("div");
        const titleElement = document.createElement("span");
        const descriptionElement = document.createElement("div");
        const okButton = document.createElement("button");

        overlay.className = "settings-credits-overlay";
        overlay.hidden = true;
        overlay.setAttribute("aria-hidden", "true");

        panel.className = "settings-credits-panel";
        panel.setAttribute("role", "dialog");
        panel.setAttribute("aria-modal", "true");
        panel.setAttribute("aria-label", "Credits");

        shadow.className = "settings-credits-shadow";
        shadow.setAttribute("aria-hidden", "true");

        const exclamation = createImage(
            "settings-credits-exclamation",
            "info_texture_ex.png"
        );

        exclamation.setAttribute("aria-hidden", "true");

        titleBar.className = "settings-credits-title-bar";
        titleElement.className = "settings-credits-title";
        titleBar.appendChild(titleElement);

        descriptionElement.className = "settings-credits-description";
        descriptionElement.tabIndex = 0;

        okButton.type = "button";
        okButton.className = "settings-credits-ok";

        okButton.appendChild(
            createImage(
                "settings-credits-ok-base",
                "ok_clear.png"
            )
        );

        panel.append(
            shadow,
            exclamation,
            titleBar,
            descriptionElement,
            okButton
        );

        overlay.appendChild(panel);
        document.body.appendChild(overlay);

        return {
            overlay,
            panel,
            okButton,
            titleElement,
            descriptionElement
        };
    }

    return { create };
})();