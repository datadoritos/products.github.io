// Mobile toggle
document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("nav-links").classList.toggle("show");
});

// Smooth scroll
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });

    // remove menu on mobile
    document.getElementById("nav-links").classList.remove("show");

    // active class
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    this.classList.add('active');
  });
});

// Start AOS Animation

  AOS.init({
    duration: 1000,
    once: true,
  });

// End AOS Animation

// Start Pricing

  const toggle = document.getElementById('billingToggle');
  const prices = document.querySelectorAll('.price');

  toggle.addEventListener('change', () => {
    prices.forEach((price, index) => {
      if (toggle.checked) {
        // Yearly pricing
        if (index === 0) price.innerHTML = "$180<span>/yr</span>";
        if (index === 1) price.innerHTML = "$450<span>/yr</span>";
        if (index === 2) price.innerHTML = "$900<span>/yr</span>";
      } else {
        // Monthly pricing
        if (index === 0) price.innerHTML = "$19<span>/mo</span>";
        if (index === 1) price.innerHTML = "$49<span>/mo</span>";
        if (index === 2) price.innerHTML = "$99<span>/mo</span>";
      }
    });
  });

// End Pricing

// Start Testimonials

$(document).ready(function(){
  $('.testimonial-slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    dots: true,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: false,
    cssEase: 'ease-in-out',
    speed: 800,
    adaptiveHeight: true
  });
});


// End Testimonials

// Start FAQ

document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const icon = btn.querySelector('.faq-toggle-icon');
    const isActive = item.classList.contains('active');
    const openItem = document.querySelector('.faq-item.active');

    // Close currently open item
    if (openItem && openItem !== item) {
      openItem.classList.remove('active');
      const openIcon = openItem.querySelector('.faq-toggle-icon');
      if (openIcon) openIcon.textContent = '+';
    }

    // Toggle current item
    item.classList.toggle('active');
    icon.textContent = isActive ? '+' : '×';
  });
});

// End FAQ