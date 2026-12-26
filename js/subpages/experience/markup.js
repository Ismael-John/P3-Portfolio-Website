window.ExperienceMarkup = (() => {
    function createShard(data, index, group) {
        const shard = document.createElement("button");

        shard.type = "button";
        shard.tabIndex = -1;
        shard.className = "experience-shard";

        shard.dataset.experienceGroup = group;
        shard.dataset.experienceIndex = String(index + 1);
        shard.dataset.shardType = String(index % 2 === 0 ? 1 : 2);

        shard.setAttribute("aria-label", [
            data.title,
            data.description,
            data.year
        ].filter(Boolean).join(", "));

        shard.setAttribute("aria-pressed", "false");

        shard.innerHTML = [
            '<svg class="experience-shard-selection-svg" viewBox="0 0 610 230" preserveAspectRatio="none" aria-hidden="true">',
                '<rect class="experience-shard-selection-red" x="0" y="0" width="610" height="230"></rect>',
            '</svg>',

            '<div class="experience-shard-shape"></div>',

            '<div class="experience-shard-clipping-layer">',
                '<div class="experience-shard-rectangle-canvas">',
                    '<div class="experience-shard-rectangle"></div>',
                '</div>',
            '</div>',

            '<div class="experience-shard-content">',
                '<span class="experience-shard-title"></span>',
                '<span class="experience-shard-description"></span>',
                '<span class="experience-shard-year"></span>',
            '</div>'
        ].join("");

        shard.querySelector(".experience-shard-title").textContent = data.title;
        shard.querySelector(".experience-shard-description").textContent = data.description;
        shard.querySelector(".experience-shard-year").textContent = data.year;

        return shard;
    }

    return { createShard };
})();