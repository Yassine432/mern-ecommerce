import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
    
    if (!product) return null;

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            
            <div className="relative">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                />
                {product.oldPrice && (
                    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                        SALE
                    </span>
                )}
            </div>

            <div className="p-4">
                <Link to={`/product/${product._id}`} className="block mb-2">
                    <h3 className="text-lg font-semibold text-gray-800 hover:text-blue-600 truncate">
                        {product.name}
                    </h3>
                </Link>

                <div className="flex items-center mb-2">
                    <span className="text-yellow-400">★</span>
                    <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                </div>


                <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-gray-900">
                        ${product.price}
                    </span>
                    
                    {product.oldPrice && (
                        <span className="text-sm text-gray-500 line-through">
                            ${product.oldPrice}
                        </span>
                    )}
                </div>
            </div>

            <div className="p-4 border-t">
                <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors">
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;