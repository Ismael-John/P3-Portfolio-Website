window.PortfolioLanguageTranslator = (() => {
    const englishToDutch = new Map();
    const dutchToEnglish = new Map();

    function normalize(value) {
        return String(value ?? "")
            .replace(/\r\n?/g, "\n")
            .replace(/\u00a0/g, " ")
            .replace(/[ \t]*\n[ \t]*/g, "\n")
            .replace(/[ \t]+/g, " ")
            .trim();
    }

    function normalizeLanguage(value) {
        const language = String(value ?? "")
            .trim()
            .toLowerCase();

        if (["nl", "dutch", "nederlands"].includes(language)) {
            return "nl";
        }

        return "en";
    }

    function createTranslationMaps() {
        for (const [english, dutch] of Object.entries(PortfolioLanguageData)) {
            englishToDutch.set(normalize(english), dutch);

            const dutchKey = normalize(dutch);

            if (!dutchToEnglish.has(dutchKey)) {
                dutchToEnglish.set(dutchKey, english);
            }
        }
    }

    function translateLine(line, dictionary) {
        if (/^\r?\n$/.test(line)) {
            return line;
        }

        const match = line.match(/^(\s*(?:[·•-]\s*)?)(.*?)(\s*)$/);

        if (!match) {
            return line;
        }

        const prefix = match[1];
        const content = match[2];
        const suffix = match[3];

        const translated = dictionary.get(normalize(content));

        if (translated === undefined) {
            return line;
        }

        return prefix + translated + suffix;
    }

    function translate(value, language = "en") {
        const original = String(value ?? "");

        let dictionary = dutchToEnglish;

        if (normalizeLanguage(language) === "nl") {
            dictionary = englishToDutch;
        }

        const exact = dictionary.get(normalize(original));

        if (exact !== undefined) {
            return exact;
        }

        return original
            .split(/(\r?\n)/)
            .map(line => translateLine(line, dictionary))
            .join("");
    }

    createTranslationMaps();

    return {
        normalizeLanguage,
        translate
    };
})();