// Select elements
let food1 = document.getElementById("food1");
let food2 = document.getElementById("food2");
let mainFood = document.getElementById("food");

let menuBtn = document.getElementById("menuBtn");
let nav = document.querySelector(".nav");

// Change food image on click
food1.addEventListener("click", () => {
    mainFood.style.backgroundImage = "url('image/food1.png')";
});

food2.addEventListener("click", () => {
    mainFood.style.backgroundImage = "url('image/food2.png')";
});

// Toggle mobile menu
menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});

let links = document.querySelectorAll(".nav a");

links.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});