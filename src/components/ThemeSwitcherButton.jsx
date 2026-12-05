import React from 'react'
import { useTheme } from '../ThemeContext'
import themes from '../constants/themes.js';
function ThemeSwitcherButton() {
    const { theme, setTheme } = useTheme();
    return (
        <>
            <h1>
                Theme Switcher: {theme}
            </h1>
            {/* select-option Dropdown of themes */}

            <select value={theme} onChange={(event) => setTheme(event.target.value)}>
                {themes.map((themeName) => (
                    <option key={themeName} value={themeName}>{themeName} </option>
                ))}
            </select>


            {/* list items of themes */}
            <ul>
                {themes.map((themeListOption) => (
                    <li key={themeListOption}>
                        <button className='primary-button'> {themeListOption} </button>
                    </li>
                ))}
            </ul>
            {/* multiple buttons of Themes */}
            {/* {themes.map((themeSingleButton) => (
                <button
                    className='primary-button' 
                    key={themeSingleButton}
                    onClick={()}
                > {themeSingleButton} </button>
            ))} */}
        </>
    )
}

export default ThemeSwitcherButton;