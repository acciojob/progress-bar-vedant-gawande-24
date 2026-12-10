
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const progress = document.getElementById("progress");
const circles = document.querySelectorAll(".circle");

let currentActive = 1;

// Update progress bar and buttons
function update() {
    circles.forEach((circle, index) => {
        if (index < currentActive) {
            circle.classList.add("active");
        } else {
            circle.classList.remove("active");
        }
    });

    // Calculate progress width
    const activeCircles = document.querySelectorAll(".circle.active");

    progress.style.width =
        ((activeCircles.length - 1) / (circles.length - 1)) * 100 + "%";

    // Disable buttons when necessary
    prev.disabled = currentActive === 1;
    next.disabled = currentActive === circles.length;
}

// Next button
next.addEventListener("click", () => {
    if (currentActive < circles.length) {
        currentActive++;
        update();
    }
});

// Previous button
prev.addEventListener("click", () => {
    if (currentActive > 1) {
        currentActive--;
        update();
    }
});

// Initialize
update();
