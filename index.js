import { parseScene } from "./parser.js";
import { renderScene } from "./renderer.js";

function injectUI() {
    const container = document.createElement("div");
    container.innerHTML = await (await fetch("/scripts/extensions/scene-visualizer/ui.html")).text();
    document.body.appendChild(container);

    document.getElementById("sv-generate").onclick = runVisualizer;
}

async function runVisualizer() {
    const chat = getContext().chat;
    const lastMessage = chat[chat.length - 1].mes;

    const sceneData = parseScene(lastMessage);
    renderScene(sceneData);
}

injectUI();