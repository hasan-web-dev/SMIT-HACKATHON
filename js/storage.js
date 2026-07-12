function initializeStorage() {

    if (!localStorage.getItem("assets")) {
        localStorage.setItem("assets", JSON.stringify(demoAssets));
    }

    if (!localStorage.getItem("issues")) {
        localStorage.setItem("issues", JSON.stringify([]));
    }

    if (!localStorage.getItem("history")) {
        localStorage.setItem("history", JSON.stringify([]));
    }

}

function getAssets() {
    return JSON.parse(localStorage.getItem("assets")) || [];
}

function saveAssets(assets) {
    localStorage.setItem("assets", JSON.stringify(assets));
}

function getIssues() {
    return JSON.parse(localStorage.getItem("issues")) || [];
}

function saveIssues(issues) {
    localStorage.setItem("issues", JSON.stringify(issues));
}

function getHistory() {
    return JSON.parse(localStorage.getItem("history")) || [];
}

function saveHistory(history) {
    localStorage.setItem("history", JSON.stringify(history));
}