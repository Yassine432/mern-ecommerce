import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const MyOrdersPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const { data } = await axios.get("/api/orders/myorders", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setOrders(data);
    };

    if (user) fetchOrders();
  }, [user]);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

      <table className="w-full border">
        <thead>
          <tr className="border-b">
            <th>ID</th>
            <th>Total</th>
            <th>Status</th>
            <th>CreatedAt</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id} className="border-b text-center">
              <td>{o._id}</td>
              <td>${o.totalPrice}</td>
              <td>{o.status}</td>
              <td>{new Date(o.createdAt).toLocaleString()}</td>
            </tr>
          ))}
          <td>
        <button
        onClick={() => navigate(`/order/${o._id}`)}
        className="px-3 py-1 bg-blue-600 text-white rounded"
        >
           View
        </button>
        </td>

        </tbody>
      </table>
    </div>
  );
};

export default MyOrdersPage;
