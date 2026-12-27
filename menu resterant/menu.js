


const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });

    
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
        });
    });
}




const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

       
        this.classList.add("active");

        const category = this.dataset.filter;

        
        menuCards.forEach(card => {

            const foodCategory = card.dataset.category;

            if (category === "all" || category === foodCategory) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});




const reservationForm = document.querySelector(".reservation-form");

if (reservationForm) {

    reservationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const date = document.getElementById("date").value;
        const guests = document.getElementById("guests").value;

        if (!name || !email || !date || !guests) {
            alert("Please complete all required fields!");
            return;
        }

        alert(
            "Thank you, " + name +
            "! Your reservation request has been received."
        );

        reservationForm.reset();

    });

}




const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

