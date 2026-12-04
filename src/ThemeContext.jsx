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
import themes from "./constants/themes.js";

// // both are ok. professionally used null for practical use
// const ThemeContext = createContext(null);
// const ThemeContext = createContext("light"); //.........createContext is placed outside ThemeProvider so the context object is created only once and can be exported for other components to consume.
const ThemeContext = createContext(null); // //........When no matching Provider exists: This also allows you to detect a missing Provider.
// function useTheme() {
//   return useContext(ThemeContext); // //..........When declare useTheme() inside ThemeProvider, it becomes a local function.That means it is only accessible inside ThemeProvider. // // JavaScript function declarations are hoisted, so their declaration order does not create a problem here.
//   // const contextForTheme = useContext(ThemeContext);
//   // return contextForTheme;
// }

/* Validate Themes----------------- */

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
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("nilus-chosen-theme", theme); // // ............Task 13: Save the selected theme
  }
    , [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )

}

function useTheme() { // // theme practise stage 4 : Create a Custom Hook
  return useContext(ThemeContext); // //..........When declare useTheme() inside ThemeProvider, it becomes a local function.That means it is only accessible inside ThemeProvider.
  // const contextForTheme = useContext(ThemeContext);
  // return contextForTheme;
}

export default ThemeContext;
export { ThemeProvider, useTheme };
