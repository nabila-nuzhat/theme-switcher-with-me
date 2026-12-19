import React from 'react'
import '../styles.css'
// import { mockOrders } from '../data/mockOrders'

function StatusBadge({ status }) {

  return (
    <span className={`status-${status.toLowerCase()}`} // // ..........Dynamoically add CSS Class to Changing Status // // in the mockOrders The "status" values are in ALL CAPITAL that is why toLOwerCase() to match the CSS class name.
    >
      {status}
    </span>

  )
}

export default StatusBadge