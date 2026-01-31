import { socket } from "./websocket.js";
import { drawSegment, clearCanvas, getCoords } from "./canvas.js";


let drawing = false;
let prev = null;
let userId = null;
let strokeId = null;

const colorInput = document.getElementById("color");
const widthInput = document.getElementById("width");

canvas.addEventListener("mousedown", e => {
  drawing = true;
  strokeId = crypto.randomUUID();
  prev = getCoords(e);
});

canvas.addEventListener("mousemove", e => {
  if (!drawing) return;

  const curr = getCoords(e);

  const seg = {
    userId,
    strokeId,
    start: prev,
    end: curr,
    color: colorInput.value,
    width: widthInput.value
  };

  drawSegment(seg);
  socket.emit("stroke_segment", seg);

  prev = curr;
});

canvas.addEventListener("mouseup", () => {
  drawing = false;
});

document.getElementById("undo").onclick = () => {
  socket.emit("undo");
};

socket.on("init", data => {
  userId = data.userId;
  data.strokes.forEach(drawSegment);
});

socket.on("stroke_segment", drawSegment);

socket.on("full_state", strokes => {
  clearCanvas();
  strokes.forEach(drawSegment);
});
