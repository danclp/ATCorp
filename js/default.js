// Scroll background + logo swap
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// Toggle mobile slide-in
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const closeBtn = document.querySelector(".close-btn");

hamburger.addEventListener("click", () => {
  navMenu.classList.add("active");
});

closeBtn.addEventListener("click", () => {
  navMenu.classList.remove("active");
});

// Back to top
document.addEventListener("DOMContentLoaded", () => {
  const backToTop = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});


// Accordion
const accordions = document.querySelectorAll(".accordion-header");
accordions.forEach(header => {
  header.addEventListener("click", () => {
    const item = header.parentElement;
    const accordion = item.parentElement;

    // Close all other items
    accordion.querySelectorAll(".accordion-item").forEach(el => {
      if (el !== item) {
        el.classList.remove("open");
        el.querySelector(".accordion-header").classList.remove("active");
      }
    });

    // Toggle current item
    item.classList.toggle("open");
    header.classList.toggle("active");
  });
});

// Swiper
document.addEventListener("DOMContentLoaded", function () {

  // Hero slider
  new Swiper('.heroSwiper', {
      loop: true,
      autoplay: { delay: 4000, disableOnInteraction: false },
      pagination: { el: '.heroSwiper .swiper-pagination', clickable: true },
      navigation: { nextEl: '.heroSwiper .swiper-button-next', prevEl: '.heroSwiper .swiper-button-prev' }
  });

  // Marquee / continuous scroll
  new Swiper('.marqueeSwiper', {
    slidesPerView: "auto",
    spaceBetween: 30,
    loop: true,
    freeModeMomentum: false,
    allowTouchMove: false,
    //loopedSlides: document.querySelectorAll('.marqueeSwiper .swiper-slide').length,
    speed: 3000,
    autoplay: {delay: 0,  disableOnInteraction: false,},
  });

  // Testimonial - home page
  new Swiper('.hm_testimonial-container', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    //autoplay: { delay: 3000, disableOnInteraction: false },
    //pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    breakpoints: {
      1024: { slidesPerView: 2, spaceBetween: 10 },   // desktop
      1920: { slidesPerView: 3, spaceBetween: 30 }   // wiscren
    } 
  });

  // Testimonial - meet the team page
  new Swiper('.mtt_testimonial-container', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: { delay: 3000, disableOnInteraction: false },
    //pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    breakpoints: {
      640: { slidesPerView: 2, spaceBetween: 20 },   // tablet
      1024: { slidesPerView: 4, spaceBetween: 30 }   // desktop
    } 
  });

  // Culture - Careers page
  new Swiper('.cultureSwiper', {
      slidesPerView: 1,
      spaceBetween: 120,
      loop: true,
      //autoplay: { delay: 4000, disableOnInteraction: false },
      pagination: { el: '.cultureSwiper .swiper-pagination', clickable: true },
      navigation: { nextEl: '.cultureSwiper .swiper-button-next', prevEl: '.cultureSwiper .swiper-button-prev' }
  });

  // Services - home page
  new Swiper('.hm_service-container', {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      //autoplay: { delay: 4000, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
      breakpoints: {
        667: { slidesPerView: 2, spaceBetween: 20 },
        1024: { slidesPerView: 4, spaceBetween: 30 }
      }
  });

    // Services - services page
  new Swiper('.service-container', {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      //autoplay: { delay: 4000, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
      breakpoints: {
        667: { slidesPerView: 3, spaceBetween: 20 },
        1366: { slidesPerView: 7, spaceBetween: 30 }
      }
  });
});


// Button toggle info  - contact page
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".maplinks a");
  const sections = document.querySelectorAll(".map-content > div");

  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault(); // prevent page jump
      const targetId = link.getAttribute("data-target");

      sections.forEach(section => {
        section.classList.remove("active");
      });

      document.getElementById(targetId).classList.add("active");
    });
  });
});