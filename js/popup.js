"use strict";

const openPopup = document.getElementById('open-Popup');
const popup = document.getElementById('popup');
const backdrop = document.querySelector('.backdrop');

openPopup.addEventListener('click', () =>{
    popup.classList.add('popup__active');
});

backdrop.addEventListener('click', () => {
    popup.classList.remove('popup__active');
});

// document.addEventListener('click', (e) => {
//     const click = e.composedPath(); 
//     console.log(click);      
// });