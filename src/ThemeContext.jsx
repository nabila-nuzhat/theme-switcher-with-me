// /**  ===================================================
//  * theme practise stage 3
// Create a Context object
//   ====================================================== */

// import { createContext, useState } from "react";

// const ThemeContext = createContext('light');

// return
// export default ThemeContext;
// ==========================================================

/**  ===================================================
 * theme practise stage 4 : Create a Context Provider
  ====================================================== */

import { createContext, useContext, useEffect, useState } from "react";
import themes from "./constants/themes.js"; // // collection of multiple custom themes

// // both are ok. professionally used null for practical use
// const ThemeContext = createContext(null);
// const ThemeContext = createContext("light"); //.........createContext is placed outside ThemeProvider so the context object is created only once and can be exported for other components to consume.
const ThemeContext = createContext(null); // //........When no matching Provider exists: This also allows you to detect a missing Provider.
// function useTheme() {
//   return useContext(ThemeContext); // //..........When declare useTheme() inside ThemeProvider, it becomes a local function.That means it is only accessible inside ThemeProvider. // // JavaScript function declarations are hoisted, so their declaration order does not create a problem here.
//   // const contextForTheme = useContext(ThemeContext);
//   // return contextForTheme;
// }

/* ThemeProvider Component */
function ThemeProvider({ children }) {

  // const [theme, setTheme] = useState("light"); // // ........made in  theme practise stage 4 : Create a Context Provider // // stage 7: for Creating a custom useTheme() Hook

  const [theme, setTheme] = useState(
    // ()=> localStorage.getItem("nilus-chosen-theme") || "light" // // ........Task 14: Load the saved theme on page refresh // // React uses the function as a lazy initializer. It reads storage when initializing the state, rather than calling getItem() on every render.
    () => {
      const savedTheme = localStorage.getItem("nilus-chosen-theme"); // // ........ Task 15: Validate the saved value
      if (themes.includes(savedTheme)) {
        return savedTheme;
      }
      return "light";
    }

  );

  /* OLDER useEffect: before System Theme Preference code */
    /* useEffect(() => {
      document.documentElement.setAttribute("data-theme", theme);

      // localStorage.setItem("nilus-chosen-theme", theme); // // ............Task 13: Save the selected theme
    }
      , [theme]);  */



/* OLDer code THEME PROVIDER component: before System Preference theme option added */
  // return (
  //   <ThemeContext.Provider value={{ theme, setTheme }}>
  //     {children}
  //   </ThemeContext.Provider>
  // )

  /* =========================================================================
    NEW CODE with SYSTEM THEME PREFERENCE
    Stage 5 — Practise System theme and OS preference  
    ==========================================================================
  */

  // sytem preference theme usestate
  const [systemTheme, setSystemTheme] = useState("light"); // // when active theme(user's selected theme is "system" then sytemTheme system preference theme will be applied. that time the setThemeTheme will be triggeered)


  // useEffect for system preference theme: Check the current system preference
  useEffect(() => {
    //  creating MediaQueryList
    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)" // // syntax corrected............
    );
    // creating eveny handler for triggered "change" event when System Prefered Theme changes. // // Handle future system preference changes
    function handleSystemThemeChange(event) {
      const systemChangedTheme = event.matches ? "dark" : "light";
      setSystemTheme(systemChangedTheme); // // ... when user changes OS(system) theme
    }

    // Set the initial system preference ???????????????????
    setSystemTheme(
      mediaQuery.matches ? "dark" : "light"
    ); // // ????????????????????????????????
    // when mediaQueryList value changes theme value : sytem's theme
    // target.addEventListener(eventName, eventHandler);
    mediaQuery.addEventListener("change", handleSystemThemeChange);

    // return clean up function to clear the event handler
    return () => {
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
    }
  }, [])

  // calculate active theme both sytem theme + user selected theme: when the attribute data-thene value is "sytem" then it'll use "systemTheme" from the system-preference state
  const activeTheme = theme === "system" ? systemTheme : theme;

   useEffect(() => {
    document.documentElement.setAttribute("data-theme", activeTheme);

    // localStorage.setItem("nilus-chosen-theme", theme); // // ............Task 13: Save the selected theme
  }
    , [activeTheme]);
    
  useEffect(() => {
    localStorage.setItem("nilus-chosen-theme", theme); // // .......... Save the selected theme(actuve theme)
  }, [theme])


   return (
    <ThemeContext.Provider value={{ theme, setTheme, systemTheme, activeTheme }}>
      {children}
    </ThemeContext.Provider>
  )

}



/**
 * useTheme() custom hook
 */

function useTheme() { // // theme practise stage 4 : Create a Custom Hook
  return useContext(ThemeContext); // //..........When declare useTheme() inside ThemeProvider, it becomes a local function.That means it is only accessible inside ThemeProvider.
  // const contextForTheme = useContext(ThemeContext);
  // return contextForTheme;
}

export default ThemeContext;
export { ThemeProvider, useTheme };
