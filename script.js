const navbar = document.getElementById("navbar");

/* Navbar Scroll Effect */

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.classList.add("scrolled");

    }

    else{

        navbar.classList.remove("scrolled");

    }

});


/* Reveal Animation */

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

    cards.forEach((card) => {

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < window.innerHeight - 100){

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

        }

    });

});


/* Initial Card Style */

cards.forEach((card) => {

    card.style.opacity = "0";

    card.style.transform = "translateY(50px)";

    card.style.transition = "0.6s";

});
/* Section Reveal Animation */

const hiddenElements = document.querySelectorAll(
".about, .services, .contact"
);

window.addEventListener("scroll", () => {

    hiddenElements.forEach((el) => {

        const elementTop =
        el.getBoundingClientRect().top;

        if(elementTop < window.innerHeight - 100){

            el.classList.add("show");

        }

    });

});


hiddenElements.forEach((el) => {

    el.classList.add("hidden");

});
/* Back To Top Button */

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

});


topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});
/* Typing Animation */

const text =
"Build Stunning Responsive Websites";

let index = 0;

function typeEffect(){

    if(index < text.length){

        document.getElementById(
        "typing-text"
        ).innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect, 80);
    }
}

window.onload = typeEffect;