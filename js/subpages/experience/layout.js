window.ExperienceLayout = (() => {
    const DESIGN_WIDTH = 1920;
    const DESIGN_HEIGHT = 1080;

    const page = document.querySelector("#page-experience");

    function initializeExperienceShards() {
        if (!page) {
            return;
        }

        const panels = page.querySelectorAll(".experience-timeline");

        panels.forEach(panel => {
            const group = panel.dataset.experienceTimeline;
            const entries = ExperienceData[group];

            if (!entries || panel.querySelector(".experience-shard-stage")) {
                return;
            }

            const stage = document.createElement("div");

            stage.className = "experience-shard-stage";

            entries.forEach((entry, index) => {
                const shard = ExperienceMarkup.createShard(entry, index, group);

                ExperienceSelection.initialize(shard);
                stage.appendChild(shard);
            });

            panel.appendChild(stage);

            stage.dataset.shardsInitialized = "true";

            if (stage.firstElementChild) {
                ExperienceSelection.selectShard(stage.firstElementChild);
            }
        });
    }

    function updateScale() {
        if (!page) {
            return;
        }

        const scaleX = window.innerWidth / DESIGN_WIDTH;
        const scaleY = window.innerHeight / DESIGN_HEIGHT;

        page.style.setProperty(
            "--experience-scale",
            Math.max(scaleX, scaleY)
        );
    }

    function refresh() {
        updateScale();
        initializeExperienceShards();
    }

    function initialize() {
        if (!page) {
            return;
        }

        refresh();

        window.addEventListener("resize", updateScale);
        document.addEventListener("fullscreenchange", updateScale);

        requestAnimationFrame(refresh);
    }

    initialize();

    return {
        updateScale,
        initializeExperienceShards,
        refresh,
        selectShard: ExperienceSelection.selectShard
    };
})();