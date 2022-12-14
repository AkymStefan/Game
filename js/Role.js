const openActions = document.querySelector('.Gamers__Actions');
const roleAdmin = document.querySelector('.RoleAdmin');
const closeAdmin = document.querySelector('.adminClose');

openActions.addEventListener('click', () => {
    roleAdmin.classList.add('openAdmin');
    closeAdmin.classList.add('AdminCloset');
});

closeAdmin.addEventListener('click', () => {
    roleAdmin.classList.remove('openAdmin');
    closeAdmin.classList.remove('AdminCloset');
});

// document.addEventListener('click', (e) => {
//     const click = e.composedPath(); 
//     console.log(click);      
// });