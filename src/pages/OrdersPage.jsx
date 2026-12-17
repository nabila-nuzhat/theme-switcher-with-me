import React from 'react'
import OrderCard from '../components/OrderCard.jsx'
import { mockOrders } from '../data/mockOrders.js'

function OrdersPage() {
  
  return (
    <div>OrdersPage
      {/* Moved to Orders Page from App.jsx: (Order Card)--------------*/}
      <OrderCard/>
    </div>
  )
}

export default OrdersPage