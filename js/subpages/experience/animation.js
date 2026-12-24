window.ExperienceAnimation = (() => {
    const settings = ExperienceAnimationConfig;

    let activeAnimations = [];
    let animationVersion = 0;

    function getShards(panel) {
        if (!panel) {
            return [];
        }

        const shards = Array.from(
            panel.querySelectorAll(".experience-shard")
        );

        return shards.sort((a, b) =>
            Number(a.dataset.experienceIndex) -
            Number(b.dataset.experienceIndex)
        );
    }

    function cancel() {
        animationVersion++;

        activeAnimations.forEach(animation => animation.cancel());
        activeAnimations = [];
    }

    function reset(panel) {
        const shards = getShards(panel);

        shards.forEach(shard => {
            shard.removeAttribute("data-shard-revealed");
        });

        return shards;
    }

    function isReducedMotion() {
        return document.documentElement.classList.contains("reduced-motion") ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    function reveal(shard) {
        shard.dataset.shardRevealed = "true";
    }

    function animateShard(shard, index, version) {
        const animation = shard.animate(
            [
                {
                    opacity: 0,
                    translate: "0 " + settings.startY + "px",
                    filter: "blur(" + settings.blur + "px)"
                },
                {
                    opacity: 1,
                    translate: "0 0",
                    filter: "blur(0px)"
                }
            ],
            {
                duration: settings.duration,
                delay: index * settings.stagger,
                easing: settings.easing,
                fill: "both"
            }
        );

        activeAnimations.push(animation);

        animation.finished.then(() => {
            if (version !== animationVersion) {
                return;
            }

            reveal(shard);
            animation.cancel();

            activeAnimations = activeAnimations.filter(
                item => item !== animation
            );
        }).catch(() => {});
    }

    function play(panel) {
        const shards = reset(panel);

        if (isReducedMotion()) {
            shards.forEach(reveal);
            return;
        }

        const version = animationVersion;

        shards.forEach((shard, index) => {
            animateShard(shard, index, version);
        });
    }

    function isRunning() {
        return activeAnimations.length > 0;
    }

    return {
        getShards,
        cancel,
        reset,
        play,
        isRunning
    };
})();