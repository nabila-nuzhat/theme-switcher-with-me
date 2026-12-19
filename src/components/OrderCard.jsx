import React from 'react'
import { useTheme } from '../ThemeContext';
import '../styles.css'
import StatusBadge from './StatusBadge';


/*  ----PRACTISE Order card Component colors--- */
// function OrderCard({ordersTest2}) {  {/*............. // // TEST Order Object External----------- */}
function OrderCard({orderMockTest}) { 
    const {theme, setTheme} = useTheme();
    return (
        
        <div className="card">
            {/* <h2>Order #NK-1001 {ordersTest.orderId} </h2> */}
           {/* <h2>Order #NK-1001 {ordersTest2._id} </h2> */} {/* // // TEST Order Object External----------- */}
            <h2>Order #NK-1001 {orderMockTest._id} </h2> {/* // // TEST Order Object External----------- */}
            <p>Customer: Ayesha</p>
            <p>Order status: Confirmed</p>
            <button className="primary-button">
                View Order
                
            </button>
      
            <StatusBadge status = {orderMockTest.status} ></StatusBadge>


            {/* <button onClick={() => { setTheme(prev3 => (prev3 === 'light' ? "dark" : "light")) }} > {theme} </button>
            <br /><br /> */}
        </div>
    )
}

export default OrderCard;