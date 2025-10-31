// Mobile Navbar Toggle
const toggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

toggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// script.js

const toggleButton = document.getElementById('dark-mode-toggle');

// Check localStorage on page load
if(localStorage.getItem('dark-mode') === 'enabled') {
    document.body.classList.add('dark-mode');
    toggleButton.textContent = '☀️';
}

// Toggle dark mode on button click
toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if(document.body.classList.contains('dark-mode')) {
        toggleButton.textContent = '☀️'; // Sun icon
        localStorage.setItem('dark-mode', 'enabled'); // Save preference
    } else {
        toggleButton.textContent = '🌙'; // Moon icon
        localStorage.setItem('dark-mode', 'disabled'); // Save preference
    }
});

