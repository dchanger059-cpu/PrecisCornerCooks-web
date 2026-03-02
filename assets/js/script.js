'use strict';

/**
 * BOAT Restaurant - Main JavaScript File
 * Contains all interactive functionality
 */

// ========================================
// MOBILE NAVIGATION
// ========================================

const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('[data-navbar]');
const navLinks = document.querySelectorAll('.nav-link');
const header = document.querySelector('[data-header]');

// Toggle mobile menu
if (navToggle) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
  });
}

// Close mobile menu when clicking a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      nav.classList.remove('active');
    }
  });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (window.innerWidth <= 768) {
    if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
      nav.classList.remove('active');
    }
  }
});


// ========================================
// HEADER SCROLL EFFECT
// ========================================

let lastScrollPos = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  // Add active class when scrolling
  if (currentScroll > 50) {
    header.classList.add('active');
  } else {
    header.classList.remove('active');
  }
  
  lastScrollPos = currentScroll;
});


// ========================================
// ACTIVE NAVIGATION LINK ON SCROLL
// ========================================

const sections = document.querySelectorAll('section[id]');

function activateNavLink() {
  const scrollY = window.pageYOffset;
  
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      // Remove active class from all links
      navLinks.forEach(link => link.classList.remove('active'));
      
      // Add active class to current link
      if (navLink) {
        navLink.classList.add('active');
      }
    }
  });
}

// Listen for scroll events
window.addEventListener('scroll', activateNavLink);


// ========================================
// SMOOTH SCROLLING
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    const target = document.querySelector(this.getAttribute('href'));
    
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});


// ========================================
// FORM SUBMISSIONS
// ========================================

// Handle all forms on the page
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const formType = this.classList.contains('Order-form') ? 'Order' : 'contact';
    
    // Handle reservation form
    if (formType === 'Order') {
      const name = formData.get('name');
      const phone = formData.get('phone');
      const location = formData.get('location');
      const message = formData.get('message');
      const email = formData.get('email')
      const menu = formData.get('Menu')
      
      // Validate required fields
      if (!name || !phone || !location || !Menu || !email) {
        alert('Please fill in all required fields.');
        return;
      }
      
      // Success message with details
      let successMessage = `Thank you ${name}! Your reservation request has been received.\n\n`;
      successMessage += `Details:\n`;
      successMessage += `- Order: ${order}\n`;
      successMessage += `- Quantity: ${number}\n`;
      successMessage += `- location: ${location}\n`;

      function calculateOrder(){
        let food=document.getElementById('food-select').value;
        let quantity= parseInt(document.getElementById('quantity').value);

        if (isNaN(quantity) || quantity <= 0) {
          document.getElementById('tottal').innerText = 'Please enter a valid quantity';
          return;
        }

        let price = parseInt(food.split('-₵')[1]);
        let total = price * quantity;
        document.getElementById('total').innerText = 'Total:₵${total}';
      }
      
      if (message) {
        successMessage += `- Special Request: ${message}\n`;
      }

      
      
      successMessage += `\nWe will confirm your your order shortly at ${phone}.`;
      
      alert(successMessage);
    } 
    // Handle contact form
    else {
      const name = formData.get('name');
      const email = formData.get('email');
      const message = formData.get('message');
      
      // Validate required fields
      if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
      }
      
      alert(`Thank you ${name}! Your message has been received.\n\nWe will get back to you at ${email} as soon as possible.`);
    }
    
    // Reset form after successful submission
    this.reset();
  });
});


// ========================================
// MENU ITEM ANIMATIONS
// ========================================

// Observe menu items for animation on scroll
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const menuObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
    }
  });
}, observerOptions);

// Observe all menu items
const menuItems = document.querySelectorAll('.menu-item');
menuItems.forEach(item => {
  menuObserver.observe(item);
});


// ========================================
// DATE INPUT - Set minimum date to today
// ========================================

const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}


// ========================================
// INITIALIZE ON PAGE LOAD
// ========================================

window.addEventListener('load', () => {
  // Activate current nav link on load
  activateNavLink();
  
  // Log success message
  console.log('BOAT Restaurant website loaded successfully! ðŸš¤');
});