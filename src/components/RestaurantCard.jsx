import React from "react";
import { motion } from "framer-motion";

const RestaurantCard = ({ restaurant }) => {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="bg-slate-900/60 rounded-2xl overflow-hidden border border-slate-800 shadow-lg"
    >
      <div className="relative h-40 sm:h-44 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
        />
        <div className="absolute top-2 left-2 bg-slate-950/80 text-xs px-2 py-1 rounded-full flex items-center gap-1">
          <span>⭐</span>
          <span className="font-semibold">{restaurant.rating}</span>
        </div>
        <div className="absolute bottom-2 left-2 bg-slate-950/70 text-xs px-2 py-1 rounded-full">
          {restaurant.deliveryTime}
        </div>
      </div>
      <div className="p-3 sm:p-4">
        <h3 className="font-semibold text-sm sm:text-base line-clamp-1">
          {restaurant.name}
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 line-clamp-2 mt-1">
          {restaurant.cuisine}
        </p>
      </div>
    </motion.div>
  );
};

export default RestaurantCard;
