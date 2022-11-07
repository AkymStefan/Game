window.addEventListener('DOMContentLoaded', () => {
    let menu = document.querySelector('.Header__Menu'),
        menuItem = document.querySelectorAll('.Header__Menu__Link'),
        hamburger = document.querySelector('.Header__Hamburger');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('Header__HamburgerActive');
        menu.classList.toggle('Header__MenuActive');
    });

    menuItem.forEach(item => {
        item.addEventListener('click', () => {
            hamburger.classList.toggle('Header__HamburgerActive');
            menu.classList.toggle('Header__MenuActive');
        })
    })
})