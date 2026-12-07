// Multiple Themes Switcher Componnent------------------------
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
            <h3>Using Select-Options Element</h3>
            {/* select-option Dropdown of themes */}

            <select value={theme} onChange={(event) => setTheme(event.target.value)}>
                {themes.map((themeName) => (
                    <option key={themeName} value={themeName}>{themeName} </option>
                ))}
            </select>


            {/* list items of themes */}
            <h1>Multiple Theme Switcher Buttons: using ul li elements </h1>

            <ul>
                {themes.map((themeListOption) => (
                    <li key={themeListOption}>
                        <button
                            className={theme === themeListOption
                                ? "primary-button theme-button-selected"
                                : "primary-button" // // .......................theme = the selected theme button then opacity 0.5, the rest is main button design with no low opacity
                            }
                            onClick={() => setTheme(themeListOption)}
                        >
                            {themeListOption}
                        </button>
                    </li>
                ))}
            </ul>


            <div className='card'>
                <h1>Multiple Theme Switcher Buttons: using button elements </h1>

                {/* multiple buttons of Themes */}
                {themes.map((themeSingleButton) => (
                    <button
                        // className='primary-button' 
                        className={theme === themeSingleButton
                            ? "primary-button theme-button-selected"
                            : "primary-button" // // .......................theme = the selected theme button then opacity 0.5, the rest is main button design with no low opacity
                        }
                        key={themeSingleButton}
                        onClick={() => setTheme(themeSingleButton)}
                    > {themeSingleButton} </button>
                ))}

            </div>

{/* multiple buttons of Themes: using radio button */}
            <div className='card'>
                <h1>Multiple Theme Switcher Buttons: using Radio input elements </h1>

                {/* multiple buttons of Themes */}
                {themes.map((themeRadioButton) => (

                    <label key={themeRadioButton}>
                        <input 
                            type='radio'
                            name='theme'
                            value={themeRadioButton}
                            checked ={theme === themeRadioButton}
                            onChange={()=>setTheme(themeRadioButton)}
                        >
                       
                        </input>
                         {themeRadioButton}
                    </label>
                    // <button
                    //     // className='primary-button' 
                    //     className={theme === themeSingleButton
                    //         ? "primary-button theme-button-selected"
                    //         : "primary-button" // // .......................theme = the selected theme button then opacity 0.5, the rest is main button design with no low opacity
                    //     }
                    //     key={themeSingleButton}
                    //     onClick={() => setTheme(themeSingleButton)}
                    // > {themeSingleButton} </button>
                )
                )}

            </div>
        </>
    )
}

export default ThemeSwitcherButton;