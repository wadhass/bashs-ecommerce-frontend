import React from 'react';
import { useGetAllOrdersQuery, useUpdateOrderStatusMutation } from '../../redux/features/orders/ordersApi';

const ManageOrders = () => {
  const { data: orders = [], isLoading, error } = useGetAllOrdersQuery();
  const [updateOrderStatus, { isLoading: isUpdating }] = useUpdateOrderStatusMutation();

  const handleStatusChange = async (orderId, status) => {
    try {
      await updateOrderStatus({ orderId, status }).unwrap();
    } catch (updateError) {
      console.error('Unable to update order status', updateError);
    }
  };

  if (isLoading) return <div>Loading orders…</div>;
  if (error) return <div>Unable to load orders.</div>;

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h1 className="text-2xl font-semibold">Manage Orders</h1>
        <p className="text-gray-600 mt-2">View all orders placed by customers.</p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white p-6 rounded-lg shadow-sm">No orders have been placed yet.</div>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <div key={order._id} className="bg-white p-5 rounded-lg shadow-sm">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">
                <div>
                  <h2 className="font-semibold">Order #{order._id.slice(-6)}</h2>
                  <p className="text-gray-600">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <span className="font-semibold">${order.grandTotal.toFixed(2)}</span>
                </div>
              </div>
              <p className="mt-3 text-gray-700">User ID: {order.userId}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <label className="text-gray-700">Status:</label>
                <select
                  value={order.status}
                  disabled={isUpdating}
                  onChange={(event) => handleStatusChange(order._id, event.target.value)}
                  className="border border-gray-300 rounded px-3 py-2"
                >
                  {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageOrders;
