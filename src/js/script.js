// import Swiper JS
import Swiper from "swiper";
import { Navigation } from "swiper/modules";
// import Swiper and modules styles
import "swiper/css";
import "swiper/css/navigation";

const menuBtn = document.querySelector(".header__menu-btn");
const menu = document.querySelector(".header__menu-list");
menuBtn.addEventListener("click", toggleMenu);

function toggleMenu(e) {
  menu.classList.toggle("active");
}

const swiper = new Swiper(".projects__swiper", {
  modules: [Navigation],
  // Optional parameters
  loop: true,
  spaceBetween: 20,
  breakpoints: {
    // 540: {
    //   slidesPerView: 1,
    // },
    620: {
      slidesPerView: 2,
    },
    1000: {
      slidesPerView: 3,
    },
  },

  // Navigation arrows
  navigation: {
    nextEl: ".projects__button-next",
    prevEl: ".projects__button-prev",
  },
});
