"use strict";

const openPopup = document.getElementById('open-Popup');
const popup = document.getElementById('popup');
const backdrop = document.querySelector('.backdrop');
const popupBody = document.getElementById('popup__content');



openPopup.addEventListener('click', () => {
    popup.classList.add('popup__active');
    popupBody.classList.add('popup-content');
});

backdrop.addEventListener('click', () => {
    popup.classList.remove('popup__active');
    popupBody.classList.remove('popup-content');
});

// document.addEventListener('click', (e) => {
//     const click = e.composedPath(); 
//     console.log(click);      
// });