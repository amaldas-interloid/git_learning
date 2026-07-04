const button = document.getElementById("colorBtn");

const colors = [
    "lightblue",
    "lightgreen",
    "lightyellow",
    "lightpink",
    "lavender",
    "peachpuff",
    "lightgray"
];

button.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor = colors[randomIndex];
});