document.addEventListener("DOMContentLoaded", function () {

    const packages = {
        "Ooty Nature Escape": 5999,
        "Munnar Adventure": 6999,
        "Manali Mountain Adventure": 14999,
        "Bali Tropical Holiday": 39999,
        "Maldives Dream Escape": 54999,
        "Paris City Explorer": 89999
    };

    const modal = document.getElementById("booking-modal");
    const selectedPackage = document.getElementById("selected-package");
    const totalDisplay = document.getElementById("booking-total");
    const bookingForm = document.getElementById("booking-form");
    const travellersInput = document.getElementById("travellers");
    const message = document.getElementById("booking-message");

    let currentPackage = "";
    let currentPrice = 0;

    function updateTotal() {
        const count = Number(travellersInput.value);
        totalDisplay.textContent =
            count > 0 && count <= 20
            ? "Estimated total: ₹" + (currentPrice * count).toLocaleString("en-IN")
            : "Enter 1 to 20 travellers";
    }

    function openBooking(packageName) {
        currentPackage = packageName;
        currentPrice = packages[packageName] || 0;

        selectedPackage.textContent =
            "Selected package: " + packageName;

        travellersInput.value = 1;
        message.textContent = "";
        updateTotal();

        modal.style.display = "flex";
    }

    document.querySelectorAll(".book-package").forEach(function(button) {
        button.addEventListener("click", function() {
            openBooking(button.dataset.package);
        });
    });

    // Navbar Book Now button
    document.querySelectorAll(".nav-btn").forEach(function(button) {
        button.addEventListener("click", function(event) {
            event.preventDefault();
            openBooking("Ooty Nature Escape");
        });
    });

    travellersInput.addEventListener("input", updateTotal);

    document.getElementById("close-booking")
        .addEventListener("click", function() {
            modal.style.display = "none";
        });

    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });

    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("customer-name").value.trim();
        const email = document.getElementById("customer-email").value.trim();
        const count = Number(travellersInput.value);
        const date = document.getElementById("travel-date").value;

        if (!name || !email || count < 1 || count > 20 || !date) {
            message.textContent = "Please enter valid booking details.";
            return;
        }

        const total = currentPrice * count;

        message.textContent =
            "Thank you, " + name + "! Your booking request for " +
            currentPackage + " has been received. Estimated total: ₹" +
            total.toLocaleString("en-IN") +
            ". This is a demo request, not a confirmed reservation.";

        bookingForm.reset();
        travellersInput.value = 1;
    });

    const year = document.getElementById("year");
    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
// JollyWorld Contact Form

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const customerName =
            document.getElementById("contact-name").value.trim();

        const response =
            document.getElementById("contact-response");

        response.textContent =
            "Thank you, " + customerName +
            "! Your enquiry has been successfully submitted. Our travel team will review your request and get back to you soon. We look forward to making your journey memorable!";

        contactForm.reset();
    });
}