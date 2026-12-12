const themeToggle = document.querySelector('theme-toggle');
const logoBlack = document.getElementById('logo-black');
const logoWhite = document.getElementById('logo-white');
const moonIcon = document.getElementById('moon-icon');
const sunIcon = document.getElementById('sun-icon');

themeToggle.addEventListener('click', () => {
    const oldTheme = document.documentElement.dataset.theme;
    let newTheme;
    if (oldTheme === 'light') {
        newTheme = 'dark';
    }
    else {
        newTheme = 'light';
    }
    document.documentElement.dataset.theme = newTheme;

    logoBlack.toggleAttribute('hidden');
    logoWhite.toggleAttribute('hidden');
    moonIcon.toggleAttribute('hidden');
    sunIcon.toggleAttribute('hidden');

    try {
        localStorage.setItem('theme', newTheme);
    }
    catch (error) {
        console.log('Could not save theme preference to localStorage:', error);
    }
});