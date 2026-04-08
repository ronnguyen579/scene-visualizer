export function renderScene(positions) {
    const canvas = document.getElementById("sv-canvas");
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    Object.entries(positions).forEach(([name, pos]) => {
        // vẽ nhân vật
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 10, 0, 2 * Math.PI);
        ctx.fillStyle = "white";
        ctx.fill();

        // label
        ctx.fillStyle = "white";
        ctx.fillText(name, pos.x + 12, pos.y);
    });
}