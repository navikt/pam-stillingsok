const playButton = document.getElementById("play");
const sample = document.getElementById("sample");
const statusNode = document.getElementById("status");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const narrowViewport = window.matchMedia("(max-width: 700px)");
let timeoutId: number | undefined;
function finish(): void {
    if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
    }
    sample?.classList.remove("running");
    if (playButton instanceof HTMLButtonElement) {
        playButton.disabled = false;
    }
    if (statusNode !== null) {
        statusNode.textContent = "Statisk sluttbilde. Søket og treffområdet flyttes ikke.";
    }
}
playButton?.addEventListener("click", () => {
    finish();
    if (sample === null || !(playButton instanceof HTMLButtonElement)) {
        return;
    }
    if (reducedMotion.matches || narrowViewport.matches) {
        if (statusNode !== null) {
            statusNode.textContent = "Statisk variant vises for mobil eller redusert bevegelse.";
        }
        return;
    }
    sample.classList.add("running");
    playButton.disabled = true;
    if (statusNode !== null) {
        statusNode.textContent = "Nissen klatrer og henger opp lysene.";
    }
    timeoutId = window.setTimeout(finish, 4800);
});
reducedMotion.addEventListener("change", finish);
narrowViewport.addEventListener("change", finish);
window.addEventListener("resize", finish);
window.addEventListener("pagehide", finish);
