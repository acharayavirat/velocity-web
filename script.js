// Simple animation effect
document.addEventListener("mousemove", (e) => {
  const circle = document.querySelector(".circle");
  circle.style.transform = `translate(${e.clientX/50}px, ${e.clientY/50}px)`;
});