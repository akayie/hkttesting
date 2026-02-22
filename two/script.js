// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({ behavior: "smooth" });
    });
});

// Card animation on scroll
window.addEventListener("scroll", () => {
    const cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        const position = card.getBoundingClientRect().top;
        const screen = window.innerHeight / 1.2;

        if(position < screen){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});

window.addEventListener("load", () => {
    document.querySelectorAll(".card").forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "all 0.5s ease";
    });
});