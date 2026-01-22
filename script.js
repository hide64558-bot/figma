let images = [
    
    "./image/ibrahimshaikh.jpg", 
    "./image/yunus.jpg",
    "./image/yunus water mark.jpg",
     "./image/ibi.jpg",
      "./image/yunus vip.jpg",
       "./image/ibi2.jpg",
    
];

let currentIndex = 0;
let interval;
let started = false;

function showNextImage() {
    const img = document.getElementById("sliderImage");
    img.src = images[currentIndex];
    currentIndex = (currentIndex + 1) % images.length;
}
function startSlider() {
    const text = document.getElementById("clickText");
    const img = document.getElementById("sliderImage");

    if (!started) {
        started = true;

        text.style.display = "none";

        img.style.display = "block";

        showNextImage();

        interval = setInterval(showNextImage, 2000);

        img.addEventListener("click", showNextImage);
    }
}




















document.addEventListener("DOMContentLoaded", () => {
    let images = [
        ["./image/necklace.jpg", "./image/necklace 2.webp"],
        ["./image/mens rings.jpg", "./image/mens rings.jpg"],
        ["./image/women ring.jpg", "./image/women ring 2.jpg"],
        ["./image/bracelet 1.jpg", "./image/bracelet 2.jpg"],
        ["./image/engag 1.jpg", "./image/engag 2.jpg"]
    ];

    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {
        const img = card.querySelector("img");
        const original = images[index][0];
        const hoverImg = images[index][1];

        card.addEventListener("mouseenter", () => {
            img.src = hoverImg;
        });

        card.addEventListener("mouseleave", () => {
            img.src = original;
        });
    });
});















const accordions = document.querySelectorAll(".accordion");

accordions.forEach(acc => {
    const header = acc.querySelector(".accordion-header");
    const icon = acc.querySelector(".icon");

    header.addEventListener("click", () => {
        acc.classList.toggle("active");

        if (acc.classList.contains("active")) {
            icon.textContent = "-";
        } else {
            icon.textContent = "+";
        }
    });
});

















document.getElementById("signupForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    if (name === "" || email === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    alert("Signup Successful!");

    
    window.location.href = "link-here-attach";
});



