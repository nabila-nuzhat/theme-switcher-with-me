/* ==============================================
Sample Nilus Kitchen order data
reuse the same imaginary data in several exercises. 
====================================================*/
export const mockOrders = [
    {
        _id: "practice-001-mockOrder",
        orderId: "NK-1001",
        customerName: "Ayesha Rahman",
        phone: "01700000001",
        category: "Rice",
        itemName: "Chicken Biryani",
        total: 850,
        status: "CONFIRMED",
    },
    {
        _id: "practice-002",
        orderId: "NK-1002",
        customerName: "Sara Ahmed",
        phone: "01700000002",
        category: "Snacks",
        itemName: "Chicken Roll",
        total: 350,
        status: "DRAFT",
    },
    {
        _id: "practice-003",
        orderId: "NK-1003",
        customerName: "Nusrat Jahan",
        phone: "01700000003",
        category: "Dessert",
        itemName: "Chocolate Cake",
        total: 1200,
        status: "CANCELLED",
    },
];

// TEST Order Object External-----------
export const mockOrdersTEST2 = {
    _id: "TEST_id_practice-001",
    orderId: "NK-1001",
    customerName: "Ayesha Rahman",
    phone: "01700000001",
    category: "Rice",
    itemName: "Chicken Biryani",
    total: 850,
    status: "CONFIRMED",
}