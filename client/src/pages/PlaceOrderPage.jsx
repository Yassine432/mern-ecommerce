import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const PlaceOrderPage = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { user } = useAuth();

  const cartItems = state?.cartItems || [];

  const itemsPrice = cartItems.reduce((acc, item) => {
    const price = Number(item.price);
    const qty = Number(item.qty);   
    return acc + price * qty;
  }, 0);

  const shippingPrice = itemsPrice > 300 ? 0 : 30;
  const cartTotal = itemsPrice + shippingPrice;

  const placeOrderHandler = async () => {
    if (!user) {
      navigate("/login?redirect=/place-order");
      return;
    }

    const orderPayload = {
      orderItems: cartItems.map((item) => ({
        product: item.productId,
        name: item.name,
        image: item.image,
        price: Number(item.price),
        quantity: Number(item.qty),  
      })),
      shippingAddress: state.shipping,
      itemsPrice,
      shippingPrice,
      totalPrice: cartTotal,
    };

    try {
      const { data: order } = await axios.post(
        "/api/orders",
        orderPayload,
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      navigate("/order-success", {
        state: { orderId: order._id, status: order.status },
      });
    } catch (error) {
      console.error("Failed to place order", error);
    }
  };

  if (!state?.shipping || cartItems.length === 0) {
    return (
      <div className="container mx-auto p-6 text-center">
        <h1 className="text-2xl font-bold mb-4">Place Order</h1>
        <p className="mb-2">Missing shipping details or cart is empty.</p>
        <p className="text-sm text-slate-600">
          Go back to checkout and try again.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Review & Place Order</h1>

      <div className="space-y-4 mb-6">
        <div className="border p-4 rounded">
          <h2 className="font-semibold mb-2">Shipping</h2>
          <p className="text-sm text-slate-700">
            {state.shipping.address}, {state.shipping.city},{" "}
            {state.shipping.postalCode}, {state.shipping.country}
          </p>
        </div>

        <div className="border p-4 rounded">
          <h2 className="font-semibold mb-2">Order Summary</h2>
          <p className="text-sm text-slate-700">Items: {cartItems.length}</p>
          <p className="text-sm text-slate-700">
            Items Price: ${itemsPrice.toFixed(2)}
          </p>
          <p className="text-sm text-slate-700">
            Shipping: ${shippingPrice.toFixed(2)}
          </p>
          <p className="font-semibold mt-2">
            Total: ${cartTotal.toFixed(2)}
          </p>
        </div>
      </div>

      <button
        onClick={placeOrderHandler}
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 rounded-full text-sm font-medium shadow-sm hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg transition-all duration-200"
      >
        Place Order
      </button>
    </div>
  );
};

export default PlaceOrderPage;
