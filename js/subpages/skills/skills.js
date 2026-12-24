window.PortfolioSkills = (() => {
    const categories = window.PortfolioSkillsData;

    let activeCategory = 0;
    let expandedSkill = -1;
    let selectedSkill = 0;
    let root = null;
    let initialized = false;

    function getSkills() {
        return categories[activeCategory]?.skills || [];
    }

    function getRoot() {
        return root;
    }

    function clearRoot() {
        root = null;
    }

    function getActiveCategory() {
        return activeCategory;
    }

    function getSelectedSkill() {
        return selectedSkill;
    }

    function updateCards() {
        PortfolioSkillsMarkup.updateCards(
            root,
            getSkills(),
            expandedSkill,
            selectedSkill
        );
    }

    function render(mode = "none") {
        root = PortfolioSkillsUtils.getRoot();

        if (!root || !categories.length) {
            return;
        }

        selectedSkill = PortfolioSkillsCardSelection.normalize(
            getSkills(), selectedSkill
        );

        PortfolioSkillsMarkup.render(
            root,
            categories,
            activeCategory,
            expandedSkill,
            selectedSkill
        );

        PortfolioSkillsCategorySelector.bind(root, getActiveCategory);

        if (mode === "category") {
            PortfolioSkillsEntryAnimation.playCategory(root);
        }
    }

    function selectCategory(index) {
        if (!Number.isInteger(index) || !categories[index]) {
            return;
        }

        PortfolioSkillsCategorySelector.move(root, index, false);

        if (index === activeCategory) {
            return;
        }

        activeCategory = index;
        expandedSkill = -1;
        selectedSkill = 0;

        PortfolioSkillsAudio.play("click");
        PortfolioSkillsMarkup.updateCategories(root, activeCategory);

        updateCards();

        PortfolioSkillsEquipAnimation.play(root, index);
        PortfolioSkillsEntryAnimation.playCategory(root);
    }

    function selectSkill(index) {
        if (!getSkills()[index] || index === selectedSkill) {
            return;
        }

        selectedSkill = index;

        PortfolioSkillsCardSelection.apply(root, selectedSkill);
        PortfolioSkillsAudio.play("hover");
    }

    function toggleSkill(index) {
        if (!getSkills()[index]) {
            return;
        }

        selectedSkill = index;
        expandedSkill = expandedSkill === index ? -1 : index;

        PortfolioSkillsAudio.play("rightCardClick");
        updateCards();
    }

    function hoverCategory(index) {
        PortfolioSkillsCategorySelector.move(root, index);
    }

    function init() {
        if (!initialized) {
            initialized = true;

            PortfolioSkillsEvents.initialize({
                getRoot,
                selectCategory,
                selectSkill,
                toggleSkill,
                hoverCategory
            });
        }

        PortfolioSkillsLifecycle.initialize({
            getRoot,
            render,
            clearRoot,
            getActiveCategory,
            getSelectedSkill
        });
    }

    init();

    return {
        init,
        render
    };
})();