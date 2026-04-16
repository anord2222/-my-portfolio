document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let messageBox = document.getElementById("successMessage");

    messageBox.textContent = "Thank you " + name + "! 😊 Your message has been sent successfully.";

    // add animation class
    messageBox.classList.add("show");

    // reset form
    document.getElementById("contactForm").reset();

    // hide message after 3 seconds
    setTimeout(() => {
        messageBox.classList.remove("show");
    }, 3000);
});
document.getElementById("menu-toggle").addEventListener("click", function() {
    document.getElementById("nav-links").classList.toggle("active");
});
document.getElementById("darkToggle").addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        this.textContent = "☀ Light Mode";
    } else {
        this.textContent = "🌙 Dark Mode";
    }
});
const sections = document.querySelectorAll("section");

function showSectionsOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < triggerBottom) {
            section.classList.add("show");
        } else {
            section.classList.remove("show");
        }
    });
}

window.addEventListener("scroll", showSectionsOnScroll);
showSectionsOnScroll();