import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCartAsync } from "../redux/cartSlice";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:5000/api/products/${id}`);
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const addToCartHandler = async () => {
    try {
      await dispatch(addToCartAsync({ productId: product._id, qty }));
      navigate("/cart"); 
    } catch (err) {
      console.error("Failed to add to cart:", err);
    }
  };

  if (loading) return <div className="p-6 text-center">Loading...</div>;
  if (error) return <div className="p-6 text-center text-red-500">{error}</div>;
  if (!product) return null;

  return (
    <div className="container mx-auto p-6">
      <Link to="/" className="text-blue-600 hover:underline">
        ← Back to products
      </Link>

      <div className="grid md:grid-cols-2 gap-8 mt-6">
        {/* Product Image */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-xl font-semibold">${product.price?.toFixed(2)}</p>
          <p>{product.description}</p>
          <p className={product.countInStock > 0 ? "text-green-600" : "text-red-600"}>
            {product.countInStock > 0 ? "In Stock" : "Out of Stock"}
          </p>

          {/* Quantity Selector */}
          {product.countInStock > 0 && (
            <div className="flex items-center gap-4">
              <span className="font-medium">Qty</span>
              <select
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="border p-2 rounded"
              >
                {[...Array(product.countInStock).keys()].map((x) => (
                  <option key={x + 1} value={x + 1}>
                    {x + 1}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Add To Cart Button */}
          <button
            onClick={addToCartHandler}
            disabled={product.countInStock === 0}
            className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 disabled:opacity-50"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
