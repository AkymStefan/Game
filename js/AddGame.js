const Games = document.getElementById('Open-Games');
const addGames = document.getElementById('AddGames');
const closeB = document.querySelector('.CloseBody');
const addContent = document.getElementById('AddGames__content');

Games.addEventListener('click', () => {
    addGames.classList.add('Add__active');
    addContent.classList.add('add-content');
});

closeB.addEventListener('click', () => {
    addGames.classList.remove('Add__active');
    addContent.classList.remove('add-content');
});