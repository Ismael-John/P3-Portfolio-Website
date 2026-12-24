window.ExperienceTabs = (() => {
    const page = document.querySelector("#page-experience");

    if (!page) {
        return {
            switchTimeline() {},
            replayCurrentPanelAnimation() {}
        };
    }

    const switcher = page.querySelector(".experience-switcher");
    const tabs = Array.from(page.querySelectorAll(".experience-switch-button"));
    const panels = Array.from(page.querySelectorAll(".experience-timeline"));

    let initializedPanel = null;

    function findPanel(name) {
        return panels.find(panel =>
            panel.dataset.experienceTimeline === name
        ) || null;
    }

    function getActivePanel() {
        return panels.find(panel =>
            panel.classList.contains("active")
        ) || null;
    }

    function updateSwitcher(name) {
        tabs.forEach(tab => {
            const selected = tab.dataset.experienceTab === name;

            tab.classList.toggle("active", selected);
            tab.setAttribute("aria-pressed", String(selected));
        });

        if (switcher) {
            switcher.classList.toggle("work-selected", name === "work");
        }
    }

    function activatePanel(panel) {
        panels.forEach(item => {
            item.classList.toggle("active", item === panel);
        });

        updateSwitcher(panel.dataset.experienceTimeline);

        initializedPanel = panel;
    }

    function replayCurrentPanelAnimation() {
        const panel = getActivePanel();

        if (!panel) {
            return;
        }

        ExperienceAnimation.cancel();

        if (!ExperienceAnimation.getShards(panel).length) {
            return;
        }

        initializedPanel = panel;

        ExperienceAnimation.play(panel);
    }

    function resetCurrentPanel() {
        ExperienceAnimation.cancel();
        ExperienceAnimation.reset(getActivePanel());
    }

    function switchTimeline(name) {
        if (name !== "academics" && name !== "work") {
            return;
        }

        const nextPanel = findPanel(name);
        const currentPanel = getActivePanel();

        if (!nextPanel ||
            (currentPanel === nextPanel && initializedPanel === nextPanel)) {
            return;
        }

        ExperienceAnimation.cancel();
        ExperienceAnimation.reset(nextPanel);

        activatePanel(nextPanel);

        if (currentPanel !== nextPanel && window.PortfolioAudio) {
            PortfolioAudio.play("languageSwitch");
        }

        if (ExperienceVisibility.isVisible(page)) {
            ExperienceAnimation.play(nextPanel);
        }
    }

    function initializeFirstPanel() {
        const selectedTab = tabs.find(tab =>
            tab.classList.contains("active")
        );

        const name = selectedTab
            ? selectedTab.dataset.experienceTab
            : "academics";

        const panel = findPanel(name) || findPanel("academics") || panels[0];

        if (panel) {
            activatePanel(panel);
            ExperienceAnimation.reset(panel);
        }
    }

    function observeShardCreation() {
        const observer = new MutationObserver(() => {
            const panel = getActivePanel();
            const shards = ExperienceAnimation.getShards(panel);

            const hasUnrevealedShards = shards.some(shard =>
                shard.dataset.shardRevealed !== "true"
            );

            if (
                hasUnrevealedShards &&
                ExperienceVisibility.isVisible(page) &&
                !ExperienceAnimation.isRunning()
            ) {
                ExperienceAnimation.cancel();
                ExperienceAnimation.play(panel);
            }
        });

        observer.observe(page, {
            childList: true,
            subtree: true
        });
    }

    function initialize() {
        initializeFirstPanel();
        observeShardCreation();

        tabs.forEach(tab => {
            tab.addEventListener("click", () => {
                switchTimeline(tab.dataset.experienceTab);
            });
        });

        ExperienceVisibility.watch(
            page,
            replayCurrentPanelAnimation,
            resetCurrentPanel
        );
    }

    initialize();

    return {
        switchTimeline,
        replayCurrentPanelAnimation
    };
})();