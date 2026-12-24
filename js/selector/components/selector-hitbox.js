window.PortfolioSelectorHitbox = (() => {
    function create(text) {
        const hitbox = document.createElement("button");

        hitbox.classList.add("menu-hitbox");
        hitbox.setAttribute("aria-label", text);

        const textWidth = Math.max(100, text.length * 45);

        hitbox.style.width = textWidth + "px";

        return hitbox;
    }

    return { create };
})();