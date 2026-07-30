// REVIEW SWIPER !!!

window.addEventListener("load", function () {
  const swiper = new Swiper(".myReviewsSwiper", {
    loop: true,
    slidesPerView: "auto",
    centeredSlides: true,
    spaceBetween: 40,
    grabCursor: true,
    speed: 600,
    effect: "coverflow",
    coverflowEffect: {
      rotate: 30,
      depth: 100,
      modifier: 0.5,
      slideShadows: false,
    },

    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
});

// REVIEWS MODAL !!!

document.addEventListener("DOMContentLoaded", function () {
  let i = 1;

  while (true) {
    const btnOpen = document.getElementById(`review-modal-${i}`);
    const btnClose = document.getElementById(`close-modal-${i}`);
    const modal = document.getElementById(`modal-${i}`);

    if (!modal) break;

    if (btnOpen) {
      btnOpen.addEventListener("click", () => modal.showModal());
    }

    if (btnClose) {
      btnClose.addEventListener("click", () => modal.close());
    }

    i++;
  }
});

// NAVBAR !!!

const toggleButton = document.getElementById("burger-toggle");
const navbar = document.getElementById("navbar");

function toggleSubMenu(button) {
  if (!button.nextElementSibling.classList.contains("show")) {
    closeAllSubMenus();
  }

  button.nextElementSibling.classList.toggle("show");
  button.classList.toggle("rotate");
}

toggleButton.addEventListener("change", function () {
  const isOpen = navbar.classList.toggle("open");

  if (!isOpen) {
    closeAllSubMenus();
  }
});

function closeAllSubMenus() {
  Array.from(navbar.getElementsByClassName("show")).forEach((ul) => {
    ul.classList.remove("show");
    ul.previousElementSibling.classList.remove("rotate");
  });
}
