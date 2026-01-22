import { Link, useLocation } from "react-router-dom";

const OrderSuccessPage = () => {
  const { state } = useLocation();

  return (
    <div className="container mx-auto p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">Order Placed 🎉</h1>
      <p>Order ID: {state?.orderId}</p>
      <p>Status: {state?.status}</p>

      <div className="mt-6 space-x-4">
        <Link to="/orders" className="underline">
          My Orders
        </Link>
        <Link to="/" className="underline">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
