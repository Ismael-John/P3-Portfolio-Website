window.PortfolioSkillsAudio = (() => {
    const soundNames = {
        click: "skillsClick",
        rightCardClick: "skillsRightCardClick"
    };

    const sounds = {};

    function play(type) {
        if (type === "hover") {
            PortfolioAudio.play("hover");
            return;
        }

        const name = soundNames[type];

        if (!name) {
            return;
        }

        if (!sounds[name]) {
            sounds[name] = PortfolioAudio.createSound(name);
        }

        PortfolioAudio.playSound(sounds[name]);
    }

    return { play };
})();