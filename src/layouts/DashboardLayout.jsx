import React from 'react'
import { Link, Outlet } from 'react-router'

function DashboardLayout() {
    return (
        <div> <h1>Nilus Kitchen Dashboard</h1>

            <nav>
                <Link to="/dashboard">Overview</Link>{" "}
                <Link to="/dashboard/orders">Orders</Link>{" "}
                <Link to="/dashboard/settings">Settings</Link>
            </nav>

            <main>
                <Outlet></Outlet>
            </main>
        </div>
    )
}

export default DashboardLayout