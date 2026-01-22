import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const CheckoutPage = () => {
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.cartItems);
  const cartTotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const [shipping, setShipping] = useState({
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });

  const submitHandler = (e) => {
    e.preventDefault();
    navigate("/place-order", { state: { shipping, cartItems, total: cartTotal } });
  };

  if (cartItems.length === 0) {
    return <p className="p-6">Your cart is empty</p>;
  }

  return (
    <div className="container mx-auto p-6 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      <form onSubmit={submitHandler} className="space-y-4">
        {Object.keys(shipping).map((field) => (
          <input
            key={field}
            type="text"
            placeholder={field}
            value={shipping[field]}
            onChange={(e) =>
              setShipping({ ...shipping, [field]: e.target.value })
            }
            required
            className="w-full border p-2 rounded"
          />
        ))}

        <div className="border p-4 rounded">
          <h2 className="font-bold mb-2">Order Summary</h2>
          <p>Total: ${cartTotal.toFixed(2)}</p>
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded"
        >
          Continue
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;
