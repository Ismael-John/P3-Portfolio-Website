window.ExperienceSelection = (() => {
    function playSound(name) {
        if (window.PortfolioAudio &&
            typeof window.PortfolioAudio.play === "function") {
            PortfolioAudio.play(name);
        }
    }

    function selectShard(shard, playHoverSound = false) {
        const panel = shard.closest(".experience-timeline");

        if (!panel || shard.classList.contains("selected")) {
            return;
        }

        panel.querySelectorAll(".experience-shard").forEach(other => {
            const selected = other === shard;

            other.classList.toggle("selected", selected);
            other.setAttribute("aria-pressed", String(selected));
        });

        if (playHoverSound) {
            playSound("hover");
        }
    }

    function openShardInfo(shard) {
        if (window.ExperienceInfo &&
            typeof window.ExperienceInfo.open === "function") {
            ExperienceInfo.open(shard);
        }
    }

    function initialize(shard) {
        shard.addEventListener("mouseenter", () => {
            selectShard(shard, true);
        });

        shard.addEventListener("focus", () => {
            selectShard(shard);
        });

        shard.addEventListener("click", () => {
            selectShard(shard);
            playSound("click");
            openShardInfo(shard);
        });
    }

    return {
        initialize,
        selectShard
    };
})();