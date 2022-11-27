window.addEventListener('DOMContentLoaded', () => {
    const menu = document.querySelector('.Header__Menu');
    const menuItem = document.querySelectorAll('.Header__Link');
    const hamburger = document.querySelector('.Header__Hamburger');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('Header__HamburgerActive');
        menu.classList.toggle('Header__MenuActive');
    });

    menuItem.forEach(item => {
        item.addEventListener('click', () => {
            hamburger.classList.toggle('Header__HamburgerActive');
            menu.classList.toggle('Header__MenuActive');
        });
    });
});