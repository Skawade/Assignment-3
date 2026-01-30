function greetUser() {
    const name = document.getElementById("nameInput").value;
    const greeting = document.getElementById("greeting");

    greeting.textContent = name ? `Hello, ${name}` : "Hello";
}

    document.querySelectorAll(".box").forEach(box => {
    box.addEventListener("click", () => {
        const color = box.dataset.color;

        box.style.backgroundColor = color;

        // Special case for yellow
        if (color === "yellow") {
            box.style.color = "black";
        } else {
            box.style.color = "white";
        }
    });
});