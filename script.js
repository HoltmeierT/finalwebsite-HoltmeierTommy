document.addEventListener('DOMContentLoaded', function() {

    // Dropdown Menu
    // AI was used to help with the idea of using .forEach
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dropdown => {
        const content = dropdown.querySelector('.dropdown-content');

        dropdown.addEventListener('mouseenter', function() {
            dropdown.classList.add('show');
        });

        dropdown.addEventListener('mouseleave', function() {
            dropdown.classList.remove('show');
        });
    });

    // Back to the Top Button
    // AI helped to make it so the button appears only after you have scrolled some.
    const backToTopButton = document.getElementById('back-to-top');

    if (backToTopButton) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 150) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });
    }

    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});