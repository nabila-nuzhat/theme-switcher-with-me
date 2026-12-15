import { useState } from 'react'
import { Link, Route, Routes } from 'react-router';
// import './App.css'
import { ThemeProvider } from './ThemeContext';
import ThemeDisplay from './components/ThemeDisplay';
import ThemeButton from './components/ThemeButton';
import OrderCard from './components/OrderCard';
import ThemeSwitcherButton from './components/ThemeSwitcherButton';


/* Pages: import Practise React Router  */
import Home from './pages/Home';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import OrdersPage from './pages/OrdersPage';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import SettingsPage from './pages/SettingsPage';




function App() {
  /**  ==========================================================
   * theme practise stage 1 : Create a theme selection state
    ========================================================== */
  // const [theme, setTheme] =useState("dark");
  //   function handleTheme(){
  //     setTheme("light");
  //     console.log(theme);
  // }

  /**  ==========================================================
   * theme practise stage 2: Practise changing state dynamically
    ========================================================== */
  // toggle theme test :1
  const [theme, setTheme] = useState('light');
  function toggleTheme() {
    setTheme(
      (prev) => prev === 'light' ? 'dark' : 'light'
    )
  }
  // toggle theme test :2 
  const [themeBangla, setThemeBangla] = useState('roddur');

  return (
    <>

      {/* ==========================================================
     theme practise stage 1 :  Create a theme selection state
============================================================== */}
      {/* <h1>Hello, the world is {theme} </h1> */}
      {/* <button type="button" onClick={handleTheme}> Change The shine </button> */}
      {/* ==========================================================
     theme practise stage 2 : Practise changing state dynamically
============================================================== */}
      {/* button toggle test 1 -------------------*/}
      <h1>Hello, the world is {theme} </h1>
      <button onClick={toggleTheme}> Shimmer or shine </button>
      <br></br>
      <br></br>
      {/* button toggle test 2 ------------------- */}
      <button className='primary-button' type="button" onClick={() => { setThemeBangla((prev2) => prev2 === 'roddur' ? 'akash meghla' : 'roddur') }}> Ami chai  </button>
      <h2>{themeBangla}</h2>

      {/* ===================================================
  theme practise stage 5 : Read Context from another component
  ======================================================  */}
      <ThemeProvider>
        {/* Routing Practise- Declaritive */}
        <div>
          <nav>
            <Link to="/">Home</Link>{" "}
            <Link to="/login">Login</Link>{" "}
            <Link to="/dashboard">Dashboard</Link>{" "}
            <Link to="/orders">Orders</Link>
          </nav>


          {/* Routes + Route */}
          <Routes>
            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/login"
              element={<LoginPage />}
            />
            {/* Dashboard section------------------ */}
            {/* before Nested Layout: Dashboard */}
            {/* <Route
              path="/dashboard"
              element={<DashboardPage />}
              />
              
              <Route
              path="/orders"
              element={<OrdersPage />}
              /> */}

            {/* with Nested Layout: Dashboard */}
            {/* <Routes> */}
            <Route
              path="/dashboard"
              element={<DashboardLayout />}
            >
              <Route
                index
                element={<DashboardHome />}
              />

              <Route
                path="orders"
                element={<OrdersPage />}
              />

              <Route
                path="settings"
                element={<SettingsPage />}
              />
            </Route>
            {/* </Routes> */}



          </Routes>
        </div>
        <ThemeSwitcherButton />
        <ThemeDisplay />
        <ThemeButton />
        <OrderCard />
      </ThemeProvider>
    </>


  )
}

export default App
