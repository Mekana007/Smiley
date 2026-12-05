
let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

let drawing = false;
let startX, startY;
let savedImage;
let shape;

function getPosition(e) {
    let rect = canvas.getBoundingClientRect();

    return {
        x: (e.clientX - rect.left) * canvas.width / rect.width,
        y: (e.clientY - rect.top) * canvas.height / rect.height
    };
}

canvas.onpointerdown = function(e) {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);

    let pos = getPosition(e);
    startX = pos.x;
    startY = pos.y;

    shape = document.getElementById("shape").value;
    ctx.strokeStyle = document.getElementById("color").value;
    ctx.lineWidth = Number(document.getElementById("width").value) || 3;
    ctx.lineCap = "round";

    if (shape === "eraser") {
        ctx.strokeStyle = "white";
    }

    savedImage = ctx.getImageData(0, 0, canvas.width, canvas.height);
};

canvas.onpointermove = function(e) {
    if (!drawing) return;

    let pos = getPosition(e);
    let x = pos.x;
    let y = pos.y;

    if (shape === "pen" || shape === "eraser") {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(x, y);
        ctx.stroke();

        startX = x;
        startY = y;
    } else {
        ctx.putImageData(savedImage, 0, 0);
        ctx.beginPath();

        if (shape === "line") {
            ctx.moveTo(startX, startY);
            ctx.lineTo(x, y);
        } else if (shape === "rectangle") {
            ctx.rect(startX, startY, x - startX, y - startY);
        } else if (shape === "circle") {
            let radius = Math.hypot(x - startX, y - startY);
            ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        }

        ctx.stroke();
    }
};

canvas.onpointerup = function(e) {
    canvas.onpointermove(e);
    drawing = false;
};

canvas.onpointercancel = function() {
    drawing = false;
};

function clearCanvas() {
    drawing = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}
