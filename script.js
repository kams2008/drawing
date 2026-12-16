// Find the elements on the page
const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('colorPicker');
const brushSize = document.getElementById('brushSize');
const sizeValue = document.getElementById('sizeValue');
const penBtn = document.getElementById('penBtn');
const eraserBtn = document.getElementById('eraserBtn');
const clearBtn = document.getElementById('clearBtn');
const saveBtn = document.getElementById('saveBtn');

// Settings
let drawing = false;
let erasing = false;

// Fill the board with white at the start
ctx.fillStyle = 'white';
ctx.fillRect(0, 0, canvas.width, canvas.height);

// Round, smooth lines
ctx.lineCap = 'round';
ctx.lineJoin = 'round';

// Get the mouse position inside the canvas
function getPosition(event) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
        x: (event.clientX - rect.left) * scaleX,
        y: (event.clientY - rect.top) * scaleY
    };
}

// Start drawing when the mouse button is pressed
canvas.addEventListener('mousedown', function (event) {
    drawing = true;
    const pos = getPosition(event);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
});

// Draw while the mouse moves
canvas.addEventListener('mousemove', function (event) {
    if (!drawing) return;
    const pos = getPosition(event);
    ctx.strokeStyle = erasing ? 'white' : colorPicker.value;
    ctx.lineWidth = brushSize.value;
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
});

// Stop drawing when the mouse button is released or leaves the board
canvas.addEventListener('mouseup', function () { drawing = false; });
canvas.addEventListener('mouseleave', function () { drawing = false; });

// Show the brush size number
brushSize.addEventListener('input', function () {
    sizeValue.textContent = brushSize.value;
});

// Pen button
penBtn.addEventListener('click', function () {
    erasing = false;
    penBtn.classList.add('active');
    eraserBtn.classList.remove('active');
});

// Eraser button
eraserBtn.addEventListener('click', function () {
    erasing = true;
    eraserBtn.classList.add('active');
    penBtn.classList.remove('active');
});

// Clear button
clearBtn.addEventListener('click', function () {
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
});

// Save button: download the drawing as a picture
saveBtn.addEventListener('click', function () {
    const link = document.createElement('a');
    link.download = 'my-drawing.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
});