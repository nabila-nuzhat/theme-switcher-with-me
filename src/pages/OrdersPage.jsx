import React from 'react'
import OrderCard from '../components/OrderCard.jsx'
import { mockOrders } from '../data/mockOrders.js'

function OrdersPage() {
  const {status} = mockOrders;
  return (
    <div>OrdersPage
      {/* Moved to Orders Page from App.jsx: (Order Card)--------------*/}
      <OrderCard status = {status}/>
    </div>
  )
}

export default OrdersPage