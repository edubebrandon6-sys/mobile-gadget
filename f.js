/* WHATSAPP NUMBER */

// Replace this with your real WhatsApp number.
// Use country code without + or spaces.
const phoneNumber = "237XXXXXXXXX";


/* WHATSAPP ORDERING */

function orderWhatsApp(food, price) {

  const message = `Hello Savannah Table!

I would like to order:

Food: ${food}
Price: ${Number(price).toLocaleString("en-US")} FCFA

Please let me know how to proceed.`;

  const whatsappURL =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");

}


/* FOOD ORDER BUTTONS */

const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(button => {

  button.addEventListener("click", () => {

    const food = button.dataset.food;
    const price = button.dataset.price;

    orderWhatsApp(food, price);

  });

});


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {

  navbar.classList.toggle("active");

  const isOpen = navbar.classList.contains("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

});


// Close menu after clicking a navigation link

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

  link.addEventListener("click", () => {

    navbar.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");

  });

});


/* FOOD CATEGORY FILTERING */

const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    // Remove active class from all buttons

    filterButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    // Activate selected button

    button.classList.add("active");

    const selectedCategory = button.dataset.filter;

    foodCards.forEach(card => {

      const cardCategory = card.dataset.category;

      if (
        selectedCategory === "all" ||
        selectedCategory === cardCategory
      ) {

        card.classList.remove("hide");

      } else {

        card.classList.add("hide");

      }

    });

  });

});


/* TESTIMONIAL SLIDER */

const testimonials = document.querySelectorAll(".testimonial");

const prevButton = document.getElementById("prev-review");
const nextButton = document.getElementById("next-review");

const dotsContainer = document.getElementById("slider-dots");

let currentReview = 0;


// Create slider dots

testimonials.forEach((review, index) => {

  const dot = document.createElement("button");

  dot.classList.add("slider-dot");

  dot.setAttribute("aria-label", `Show review ${index + 1}`);

  dot.addEventListener("click", () => {

    currentReview = index;

    showReview();

  });

  dotsContainer.appendChild(dot);

});


const sliderDots = document.querySelectorAll(".slider-dot");


// Display selected review

function showReview() {

  testimonials.forEach(review => {
    review.classList.remove("active");
  });

  sliderDots.forEach(dot => {
    dot.classList.remove("active");
  });

  testimonials[currentReview].classList.add("active");

  sliderDots[currentReview].classList.add("active");

}


// Next review

nextButton.addEventListener("click", () => {

  currentReview++;

  if (currentReview >= testimonials.length) {
    currentReview = 0;
  }

  showReview();

});


// Previous review

prevButton.addEventListener("click", () => {

  currentReview--;

  if (currentReview < 0) {
    currentReview = testimonials.length - 1;
  }

  showReview();

});


// Start slider

showReview();


/* TABLE RESERVATION */

const reservationForm = document.getElementById("reservation-form");

reservationForm.addEventListener("submit", event => {

  event.preventDefault();

  const name = document.getElementById("customer-name").value;

  const customerPhone = document.getElementById("customer-phone").value;

  const date = document.getElementById("booking-date").value;

  const time = document.getElementById("booking-time").value;

  const guests = document.getElementById("guests").value;

  const message = document.getElementById("booking-message").value;


  const reservationMessage = `Hello Savannah Table!

I would like to reserve a table.

Name: ${name}
Phone: ${customerPhone}
Date: ${date}
Time: ${time}
Number of Guests: ${guests}

Additional Message: ${message}

Please confirm my reservation.`;

  const whatsappURL =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(reservationMessage)}`;

  window.open(whatsappURL, "_blank");

});


/* SET MINIMUM RESERVATION DATE */

const bookingDate = document.getElementById("booking-date");

const today = new Date();

const localDate = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localDate;


/* FLOATING WHATSAPP BUTTON */

const floatingWhatsApp = document.getElementById("floating-whatsapp");

const whatsappMessage = encodeURIComponent(
  "Hello Savannah Table! I would like to make an enquiry."
);

floatingWhatsApp.href =
  `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;


/* FOOTER WHATSAPP */

const footerWhatsApp = document.getElementById("footer-whatsapp");

footerWhatsApp.href =
  `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;


/* AUTOMATIC COPYRIGHT YEAR */

document.getElementById("year").textContent =
  new Date().getFullYear();