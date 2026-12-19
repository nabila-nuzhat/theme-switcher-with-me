import React from 'react'
import OrderCard from '../components/OrderCard.jsx'
import { mockOrders } from '../data/mockOrders.js'
import { mockOrdersTEST2 } from '../data/mockOrders.js';  // // TEST Order Object External

// TEST ORDER OBJECT------
const mockOrdersTEST = {
        orderId: "TESTNK-1001",
        customerName: "Rahim",
        orderStatus: "CONFIRMED"
    };
function OrdersPage() {
  // const orders = mockOrders;
  return (
    <div>OrdersPage
      {/* Moved to Orders Page from App.jsx: (Order Card)--------------*/}
      {/* <OrderCard ordersTest={mockOrdersTEST}/> */}
      {/* <OrderCard ordersTest2={mockOrdersTEST2}/> */}   {/* // // TEST Order Object External----------- */}

      {/* Using External Mock Orders Data ---------------- */}
      {mockOrders.map((orderMock)=>(
        <OrderCard orderMockTest={orderMock} key={orderMock._id}></OrderCard>
      )
    )}
    </div>
  )
}

export default OrdersPage