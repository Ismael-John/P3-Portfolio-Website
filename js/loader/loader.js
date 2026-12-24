"use strict";

const pageContainer = document.getElementById("page-container");

let resolveApplication;
let rejectApplication;

const applicationReady = new Promise((resolve, reject) => {
    resolveApplication = resolve;
    rejectApplication = reject;
});

applicationReady.catch(() => {});

async function loadPage(path) {
    const response = await fetch(path);

    if (!response.ok) {
        throw new Error("Could not load " + path + ": HTTP " + response.status);
    }

    return response.text();
}

async function loadPages() {
    const pages = await Promise.all(
        PortfolioLoaderConfig.pages.map(loadPage)
    );

    if (!pageContainer) {
        throw new Error("Missing #page-container");
    }

    pageContainer.innerHTML = pages.join("");
}

function loadScript(path) {
    return new Promise((resolve, reject) => {
        const script = document.createElement("script");

        script.src = path;
        script.async = false;
        script.onload = resolve;

        script.onerror = () => {
            reject(new Error("Could not load " + path));
        };

        document.body.appendChild(script);
    });
}

async function loadScripts(paths) {
    for (const path of paths) {
        await loadScript(path);
    }
}

function updateProgress(progress) {
    const loader = document.getElementById("startup-asset-loader");
    const label = document.getElementById("startup-loading-percentage");

    const percentage = Math.max(0, Math.min(100, Math.floor(progress)));
    const percentageText = percentage + "%";

    if (loader) {
        loader.style.setProperty("--startup-progress", percentageText);
        loader.setAttribute("aria-valuenow", String(percentage));
    }

    if (label) {
        label.textContent = percentageText;
    }
}

async function prepareStartupTypography() {
    const elements = Array.from(document.querySelectorAll(
        ".startup-titles, .startup-loading-percentage, .startup-context-message"
    ));

    const previousVisibility = elements.map(element => element.style.visibility);

    elements.forEach(element => {
        element.style.visibility = "hidden";
    });

    try {
        await PortfolioAssetPreloader.prepareFonts();
    } finally {
        elements.forEach((element, index) => {
            element.style.visibility = previousVisibility[index];
        });
    }
}

function reloadApplication(event) {
    event.preventDefault();
    event.stopImmediatePropagation();

    window.location.reload();
}

function handleReloadKey(event) {
    if (event.key === "Enter" || event.key === " ") {
        reloadApplication(event);
    }
}

function handleInitializationError(error) {
    console.error("[Portfolio Loader]", error);

    const label = document.getElementById("startup-loading-percentage");
    const button = document.getElementById("startup-evoker-button");

    if (label) {
        label.textContent = "Website initialization failed — click to retry";
        label.style.cursor = "pointer";
        label.setAttribute("role", "button");
        label.setAttribute("tabindex", "0");
        label.setAttribute("aria-label", "Reload website");

        label.addEventListener("click", reloadApplication, true);
        label.addEventListener("keydown", handleReloadKey, true);
    }

    if (button) {
        button.disabled = true;
    }
}

async function initialize() {
    let unsubscribe = null;

    try {
        await loadScripts(PortfolioLoaderConfig.preloaderScripts);

        const preloader = window.PortfolioAssetPreloader;

        if (!preloader) {
            throw new Error("Asset preloader missing");
        }

        preloader.setApplicationReady(applicationReady);

        await prepareStartupTypography();
        await loadPages();

        unsubscribe = preloader.onProgress(updateProgress);

        const preloadPromise = preloader.start();

        await loadScripts(PortfolioLoaderConfig.scripts);

        unsubscribe();
        unsubscribe = null;

        resolveApplication();

        const status = await preloadPromise;

        console.info("[Portfolio Loader] Startup status:", status);
    } catch (error) {
        rejectApplication(error);

        if (unsubscribe) {
            unsubscribe();
            unsubscribe = null;
        }

        handleInitializationError(error);
    } finally {
        if (unsubscribe) {
            unsubscribe();
        }
    }
}

initialize();