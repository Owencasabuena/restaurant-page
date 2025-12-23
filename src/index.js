import './styles/reset.css'
import './styles/layout.css'

import loadHome from './home/home.js'
import loadMenu from './menu/menu.js'
import loadContact from './contact/contact.js'

const content = document.querySelector('.content');
const navButtons = document.querySelectorAll('.header__nav-button');

function clearContent() {
    content.textContent = '';
}

function setActiveButton(activeButton) {
    const buttons = document.querySelectorAll('.header__nav-button');

    buttons.forEach(button => {
        button.classList.remove('header__nav-button--active');
    });

    activeButton.classList.add('header__nav-button--active');
}

function switchTab(tabName, button) {
    clearContent();

    if(tabName === 'home') {
        loadHome();
    } else if(tabName === 'menu') {
        loadMenu();
    } else {
        loadContact();
    }
    setActiveButton(button);
}


navButtons.forEach(button => {
    button.addEventListener('click', () => {
        switchTab(button.dataset.tab, button);
    });
});

const defaultButton = document.querySelector('[data-tab="home"]');
switchTab('home', defaultButton);
