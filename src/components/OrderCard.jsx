import React from 'react'
/*  ----PRACTISE Order card Component colors--- */
function OrderCard() {
    return (
        <div className="card">
            <h2>Order #NK-1001</h2>
            <p>Customer: Ayesha</p>
            <p>Order status: Confirmed</p>
            <button className="primary-button">
                View Order
            </button>
        </div>
    )
}

export default OrderCard;