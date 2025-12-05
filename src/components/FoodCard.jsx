import React from "react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";

const FoodCard = ({ item }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="bg-slate-900/60 rounded-2xl overflow-hidden border border-slate-800 shadow-lg flex flex-col"
    >
      <div className="relative h-36 sm:h-40 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
        />
        <div className="absolute top-2 right-2 bg-slate-950/80 text-xs px-2 py-1 rounded-full">
          {item.category}
        </div>
      </div>
      <div className="p-3 sm:p-4 flex-1 flex flex-col">
        <h3 className="font-semibold text-sm sm:text-base line-clamp-1">
          {item.name}
        </h3>
        <p className="text-xs text-slate-400 mt-1 line-clamp-1">
          {item.restaurant}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-semibold text-emerald-400 text-sm sm:text-base">
            ₹{item.price}
          </span>
          <button
            onClick={() => addToCart(item)}
            className="text-xs px-3 py-1.5 rounded-full bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default FoodCard;
