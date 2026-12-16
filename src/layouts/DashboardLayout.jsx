import React from 'react'
import { Link, Outlet } from 'react-router'
import ThemeSwitcherButton from '../components/ThemeSwitcherButton'
import ThemeDisplay from '../components/ThemeDisplay'
import ThemeButton from '../components/ThemeButton'

function DashboardLayout() {
    return (
        <div> <h1>Nilus Kitchen Dashboard</h1>

            <nav>
                <Link to="/dashboard">Overview</Link>{" "}
                <Link to="/dashboard/orders">Orders</Link>{" "}
                <Link to="/dashboard/settings">Settings</Link>
            </nav>
{/* POSTPONED FOR LATER */}
        {/* OLD: Theme Buttons Moved to Dashboard Layout from App.jsx (Theme Switchers: to avoid in Login page)--------------*/}
        {/* NEW: Theme Buttons Moved to ThemedAppLayout from Dash board Layout for commoon layout with Theme Provider, so that Login page can be out of Theme switcher. */}
            {/* <ThemeSwitcherButton />
            <ThemeDisplay />
            <ThemeButton /> */}
            <main>
                <Outlet></Outlet>
            </main>
        </div>
    )
}

export default DashboardLayout