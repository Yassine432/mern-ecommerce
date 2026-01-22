import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { updateQty, removeItem } from "../redux/cartSlice";

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.cartItems);

  const updateQuantity = (productId, qty, countInStock) => {
    if (qty > 0 && qty <= countInStock) {
      dispatch(updateQty({ productId, qty }));
    }
  };

  const removeFromCart = (productId) => {
    dispatch(removeItem(productId));
  };

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.qty * item.price,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto p-6 text-center">
        <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
        <p className="mb-4">Your cart is empty</p>
        <Link to="/" className="text-blue-600 underline">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="md:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.productId}
              className="flex flex-col sm:flex-row items-center gap-4 border p-4 rounded"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded"
              />

              <Link
                to={`/product/${item.productId}`}
                className="flex-1 font-semibold hover:underline"
              >
                {item.name}
              </Link>

              {/* Quantity Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    updateQuantity(
                      item.productId,
                      item.qty - 1,
                      item.countInStock
                    )
                  }
                  disabled={item.qty <= 1}
                  className="w-10 h-10 rounded bg-black text-white flex items-center justify-center disabled:opacity-40"
                >
                  −
                </button>

                <span className="px-3">{item.qty}</span>

                <button
                  type="button"
                  onClick={() =>
                    updateQuantity(
                      item.productId,
                      item.qty + 1,
                      item.countInStock
                    )
                  }
                  disabled={item.qty >= item.countInStock}
                  className="w-10 h-10 rounded bg-black text-white flex items-center justify-center disabled:opacity-40"
                >
                  +
                </button>
              </div>

              {/* Item Total */}
              <span className="font-bold">
                ${(item.price * item.qty).toFixed(2)}
              </span>

              {/* Remove */}
              <button
                type="button"
                onClick={() => removeFromCart(item.productId)}
                className="text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="border p-6 rounded h-fit">
          <h2 className="text-xl font-bold mb-4">
            Subtotal ({totalItems}) items
          </h2>
          <p className="text-lg font-semibold mb-6">
            Total: ${totalPrice.toFixed(2)}
          </p>
          <button
            type="button"
            onClick={() => navigate("/checkout")}
            className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
          >
            Proceed To Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
