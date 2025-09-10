const toggleSwitch = document.querySelector('input[type="checkbox"]');
const nav = document.getElementById('nav');
const toggleIcon = document.getElementById('toggle-icon');
const image1 = document.getElementById('image1');
const image2 = document.getElementById('image2');
const image3 = document.getElementById('image3');
const textBox = document.getElementById('text-box');
const themeOptions = document.querySelectorAll('.theme-option');

// Theme configurations
const themes = {
    original: {
        light: {
            '--primary-color': 'rgb(255, 92, 92)',
            '--primary-variant': '#ff2d2d',
            '--secondary-color': '#1b9999',
            '--on-primary': 'rgb(250, 250, 250)',
            '--on-background': 'rgb(66, 66, 66)',
            '--on-background-alt': 'rgba(66, 66, 66, 0.7)',
            '--background': 'rgb(255, 255, 255)',
            '--box-shadow': '0 5px 20px 1px rgba(0, 0, 0, 0.5)'
        },
        dark: {
            '--primary-color': 'rgb(150, 65, 255)',
            '--primary-variant': '#6c63ff',
            '--secondary-color': '#03dac5',
            '--on-primary': '#000',
            '--on-background': 'rgba(255, 255, 255, 0.9)',
            '--on-background-alt': 'rgba(255, 255, 255, 0.7)',
            '--background': '#121212',
            '--box-shadow': '0 5px 20px 1px rgba(0, 0, 0, 0.8)'
        }
    },
    blue: {
        light: {
            '--primary-color': '#3b82f6',
            '--primary-variant': '#2563eb',
            '--secondary-color': '#10b981',
            '--on-primary': '#ffffff',
            '--on-background': '#1f2937',
            '--on-background-alt': '#6b7280',
            '--background': '#f9fafb',
            '--box-shadow': '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        },
        dark: {
           '--primary-color': '#60a5fa',
            '--primary-variant': '#3b82f6',
            '--secondary-color': '#34d399',
            '--on-primary': '#ffffff',
            '--on-background': '#f3f4f6',
            '--on-background-alt': '#d1d5db',
            '--background': '#111827',
            '--box-shadow': '0 4px 6px -1px rgba(0, 0, 0, 0.4)'
        }
    },
    green: {
        light: {
            '--primary-color': '#059669',
            '--primary-variant': '#047857',
            '--secondary-color': '#0d9488',
            '--on-primary': '#ffffff',
            '--on-background': '#1c1917',
            '--on-background-alt': '#57534e',
            '--background': '#fafaf9',
            '--box-shadow': '0 4px 6px -1px rgba(5, 150, 105, 0.1)'
        },
        dark: {
            '--primary-color': '#10b981',
            '--primary-variant': '#34d399',
            '--secondary-color': '#14b8a6',
            '--on-primary': '#ffffff',
            '--on-background': '#e7e5e4',
            '--on-background-alt': '#a8a29e',
            '--background': '#1c1917',
            '--box-shadow': '0 4px 6px -1px rgba(16, 185, 129, 0.2)'
        }
    },
    purple: {
        light: {
            '--primary-color': '#7c3aed',
            '--primary-variant': '#6d28d9',
            '--secondary-color': '#a855f7',
            '--on-primary': '#ffffff',
            '--on-background': '#1e1b4b',
            '--on-background-alt': '#4b5563',
            '--background': '#faf5ff',
            '--box-shadow': '0 4px 6px -1px rgba(124, 58, 237, 0.1)'
        },
        dark: {
            '--primary-color': '#8b5cf6',
            '--primary-variant': '#a78bfa',
            '--secondary-color': '#c084fc',
            '--on-primary': '#ffffff',
            '--on-background': '#e9d5ff',
            '--on-background-alt': '#c4b5fd',
            '--background': '#1e1b4b',
            '--box-shadow': '0 4px 6px -1px rgba(139, 92, 246, 0.3)'
        }
    },
    coral: {
        light: {
            '--primary-color': '#f97316',
            '--primary-variant': '#ea580c',
            '--secondary-color': '#f59e0b',
            '--on-primary': '#ffffff',
            '--on-background': '#292524',
            '--on-background-alt': '#78716c',
            '--background': '#fafaf9',
            '--box-shadow': '0 4px 6px -1px rgba(249, 115, 22, 0.1)'
        },
        dark: {
            '--primary-color': '#fb923c',
            '--primary-variant': '#fdba74',
            '--secondary-color': '#fbbf24',
            '--on-primary': '#1c1917',
            '--on-background': '#fafaf9',
            '--on-background-alt': '#d6d3d1',
            '--background': '#292524',
            '--box-shadow': '0 4px 6px -1px rgba(251, 146, 60, 0.2)'
        }
    },
    gray: {
        light: {
            '--primary-color': '#475569',
            '--primary-variant': '#334155',
            '--secondary-color': '#64748b',
            '--on-primary': '#ffffff',
            '--on-background': '#1e293b',
            '--on-background-alt': '#64748b',
            '--background': '#ffffff',
            '--box-shadow': '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
        },
        dark: {
            '--primary-color': '#94a3b8',
            '--primary-variant': '#cbd5e1',
            '--secondary-color': '#64748b',
            '--on-primary': '#0f172a',
            '--on-background': '#f1f5f9',
            '--on-background-alt': '#cbd5e1',
            '--background': '#0f172a',
            '--box-shadow': '0 4px 6px -1px rgba(148, 163, 184, 0.1)'
        }
    }
};

let currentTheme = 'original';
let isDarkMode = false;

// Initialize theme from localStorage or default
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    const savedMode = localStorage.getItem('isDarkMode');
    
    if (savedTheme) {
        currentTheme = savedTheme;
        document.querySelector(`.theme-option[data-theme="${savedTheme}"]`).classList.add('active');
    } else {
        document.querySelector('.theme-option[data-theme="original"]').classList.add('active');
    }
    
    if (savedMode === 'true') {
        isDarkMode = true;
        toggleSwitch.checked = true;
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    
    applyTheme(currentTheme, isDarkMode);
}

// Apply selected theme
function applyTheme(themeName, darkMode) {
    const mode = darkMode ? 'dark' : 'light';
    const theme = themes[themeName][mode];
    
    // Apply each CSS variable
    for (const [key, value] of Object.entries(theme)) {
        document.documentElement.style.setProperty(key, value);
    }
    
    // Update images based on mode
    imageMode(darkMode ? 'dark' : 'light');
    
    // Update UI based on mode
    if (darkMode) {
        darkModeStyles();
    } else {
        lightModeStyles();
    }
    
    // Save to localStorage
    localStorage.setItem('theme', themeName);
    localStorage.setItem('isDarkMode', darkMode);
}

// Dark or Light Images
function imageMode(color) {
    image1.src = `img/undraw_conference-speaker_${currentTheme}_${color}.svg`;
    image2.src = `img/undraw_co-working_${currentTheme}_${color}.svg`;
    image3.src = `img/undraw_mobile-office_${currentTheme}_${color}.svg`;
}

// Dark Mode Styles
function darkModeStyles() {
    nav.style.backgroundColor = 'rgb(0 0 0 / 50%)';
    textBox.style.backgroundColor = 'rgb(255 255 255 / 50%)';
    toggleIcon.children[0].textContent = 'Dark Mode';
    toggleIcon.children[1].classList.replace('fa-sun', 'fa-moon');
    isDarkMode = true;
}

// Light Mode Styles
function lightModeStyles() {
    nav.style.backgroundColor = 'rgb(255 255 255 / 50%)';
    textBox.style.backgroundColor = 'rgb(0 0 0 / 50%)';
    toggleIcon.children[0].textContent = 'Light Mode';
    toggleIcon.children[1].classList.replace('fa-moon', 'fa-sun');
    isDarkMode = false;
}

// Switch Theme Dynamically
function switchTheme(event) {
    if (event.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        applyTheme(currentTheme, true);
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        applyTheme(currentTheme, false);
    }
}

// Handle theme selection
function selectTheme(event) {
    const selectedTheme = event.currentTarget.dataset.theme;
    
    // Update active class
    themeOptions.forEach(option => option.classList.remove('active'));
    event.currentTarget.classList.add('active');
    
    // Apply the new theme
    currentTheme = selectedTheme;
    applyTheme(currentTheme, isDarkMode);
}

// Event Listeners
toggleSwitch.addEventListener('change', switchTheme);
themeOptions.forEach(option => option.addEventListener('click', selectTheme));

// Initialize the theme when the page loads
document.addEventListener('DOMContentLoaded', initializeTheme);