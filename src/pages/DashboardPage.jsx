import React from 'react'
import Header from '../components/Header'
import WelcomePanel from '../components/WelcomePanel'

function DashboardPage() {
  return (
    <main>
      <Header></Header>
      <WelcomePanel></WelcomePanel>
       <h3>~~ Manage your food orders here. ~~</h3>
    </main>
  )
}

export default DashboardPage