const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

export function drawSegment(seg) {
  ctx.strokeStyle = seg.color;
  ctx.lineWidth = seg.width;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(seg.start.x, seg.start.y);
  ctx.lineTo(seg.end.x, seg.end.y);
  ctx.stroke();
}

export function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

export function getCoords(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top
  };
}
