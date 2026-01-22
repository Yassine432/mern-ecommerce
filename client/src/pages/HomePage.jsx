import React, { useState, useEffect } from "react";
import axios from "../axiosConfig"; 
import { useAuth } from "../context/AuthContext";
import { useDispatch } from "react-redux";
import { addToCartAsync } from "../redux/cartSlice";

const HomePage = () => {
  const { user } = useAuth();
  const dispatch = useDispatch();
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState(""); 
  
  const [debouncedKeyword, setDebouncedKeyword] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(keyword);
    }, 500);

    return () => clearTimeout(timer);
  }, [keyword]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`/api/products?keyword=${debouncedKeyword}`, { 
          withCredentials: true 
        });
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [debouncedKeyword]); // L'appel ne part que quand le debounce est fini

  const handleAddToCart = (product) => {
    dispatch(addToCartAsync({ productId: product._id, qty: 1 }));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <h1 className="text-2xl font-bold mb-6 bg-black text-center text-white rounded-lg p-2">
        Welcome {user?.name}
      </h1>

      <div className="mb-8 flex justify-center">
        <form onSubmit={(e) => e.preventDefault()} className="w-full max-w-md">
          <input
            className="bg-blue-500 text-white w-full h-12 text-center rounded-lg placeholder-blue-100 focus:outline-none shadow-md"
            type="text"
            placeholder="Search your product..."
            value={keyword} // Toujours lié à 'keyword' pour être fluide
            onChange={(e) => setKeyword(e.target.value)}
          />
        </form>
      </div>

      {loading ? (
        <div className="text-center mt-10 text-blue-600 font-bold">Searching...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.length > 0 ? (
            products.map((product) => (
              <div key={product._id} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition flex flex-col justify-between">
                <div className="h-48 flex items-center justify-center overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                </div>
                <h2 className="mt-2 font-semibold text-center">{product.name}</h2>
                <p className="text-gray-700 mt-1 text-center font-bold">${product.price}</p>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                >
                  Add to Cart
                </button>
              </div>
            ))
          ) : (
           <div className="col-span-full flex flex-col items-center justify-center min-h-[400px] w-full bg-white rounded-2xl shadow-sm border-2 border-dashed border-gray-200 mt-10">
            <div className="text-6xl mb-4 animate-bounce">🔍</div>
  
            <h3 className="text-xl font-bold text-gray-800">
              No products found for <span className="text-blue-600">"{debouncedKeyword}"</span>
            </h3>
  
            <p className="text-gray-500 mt-2 text-lg">
            Try checking your spelling or use more general terms.
            </p>

            <button 
              onClick={() => setKeyword("")}
              className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors shadow-lg font-medium"
            >
             Clear Search
            </button>
            </div>
             )}
        </div> 
      )}
    </div>
  );
};

export default HomePage;