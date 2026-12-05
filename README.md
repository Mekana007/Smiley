# Ex07 Smiley Drawing using HTML5 Canvas
## Date: 05-12-2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
### HTML

```html

<!DOCTYPE html>
<html>
<head>
    <title>Drawing Application</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1>Drawing Application</h1>

    <div class="toolbar">
        <label>Shape:</label>

        <select id="shape">
            <option value="pen">Pen</option>
            <option value="line">Line</option>
            <option value="circle">Circle</option>
            <option value="rectangle">Rectangle</option>
            <option value="eraser">Eraser</option>
        </select>

        <label>Colour:</label>
        <input type="color" id="color">

        <label>Width:</label>
        <input type="number" id="width" min="1" max="30" value="3">

        <button onclick="clearCanvas()">Clear Canvas</button>
    </div>

    <canvas id="canvas" width="800" height="450"></canvas>

    <script src="script.js"></script>

</body>
</html>
```

### CSS

```css

body {
    font-family: Arial, sans-serif;
    background-color: #e3eff8;
    text-align: center;
    margin: 30px;
}

h1 {
    color: #345b80;
}

.toolbar {
    background-color: white;
    padding: 15px;
    margin: 20px auto;
    max-width: 770px;
    border-radius: 8px;
}

select, input, button {
    padding: 7px;
    margin: 5px;
}

button {
    background-color: #548abb;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

button:hover {
    background-color: #345b80;
}

canvas {
    background-color: white;
    outline: 2px solid #9ab5cd;
    border-radius: 5px;
    max-width: 100%;
    cursor: crosshair;
    touch-action: none;
}
```

### JavaScript

```javascript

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
```

## OUTPUT

![Drawing Output](drawingpaint.png)



## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
