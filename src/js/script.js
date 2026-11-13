// Dynamic footer year
const footerYear = document.getElementById("footer-year");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}

const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

let mouseX = 0;
let mouseY = 0;
let outlineX = 0;
let outlineY = 0;

//TRACK MOUSE CORDS
window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    //move innerdot immediately
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`
})



//smooth trailing animation loop for outer ring
function animateOutline() {
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;

    cursorOutline.style.left = `${outlineX}px`;
    cursorOutline.style.top = `${outlineY}px`

    requestAnimationFrame(animateOutline)

}

animateOutline()

const interactiveElements = document.querySelectorAll("a, button, .hover-target");

interactiveElements.forEach((element) => {
    element.addEventListener("mouseenter", () => {
        cursorOutline.classList.add("w-14", "h-14", "bg-accent/15");
        cursorOutline.classList.remove("w-9", "h-9");
    })

    element.addEventListener("mouseleave", () => {
        cursorOutline.classList.remove("w-14", "h-14", "bg-accent/15");
        cursorOutline.classList.add("w-9", "h-9");
    })
});

window.addEventListener("mousedown", () => {
    cursorOutline.classList.add("scale-75");
});

window.addEventListener("mouseup", () => {
    cursorOutline.classList.remove("scale-75");
});
