import React, { useState } from "react";
import { motion } from "framer-motion";
import { restaurants } from "../data/restaurants";
import { menuItems } from "../data/menuItems";
import RestaurantCard from "../components/RestaurantCard";
import FoodCard from "../components/FoodCard";
import { Link } from "react-router-dom";

const Home = () => {
  const [search, setSearch] = useState("");

  const filteredRestaurants = restaurants.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  const featuredItems = menuItems.slice(0, 4);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8 lg:py-10 space-y-8">
      <section className="grid md:grid-cols-2 gap-6 md:gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-5"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/70 border border-emerald-500/40 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400/90" />
            <span>Instant delivery from top-rated restaurants</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Craving something{" "}
            <span className="bg-gradient-to-tr from-emerald-400 to-lime-300 bg-clip-text text-transparent">
              delicious
            </span>
            ? Get it delivered in minutes.
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl">
            Explore curated restaurants near you, discover trending dishes, and
            track your cravings — all in one clean, responsive experience.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-3">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search for restaurants..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-2xl bg-slate-900 border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 outline-none px-4 py-2.5 text-sm placeholder:text-slate-500"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                ⌕
              </span>
            </div>
            <Link
              to="/menu"
              className="inline-flex justify-center px-4 py-2.5 rounded-2xl bg-emerald-500 text-slate-950 text-sm font-semibold hover:bg-emerald-400"
            >
              View Menu
            </Link>
          </div>

          <div className="flex gap-4 text-xs sm:text-sm text-slate-400 pt-1">
            <div>🚀 Under 30 min delivery</div>
            <div>🧊 Live order tracking (mock)</div>
            <div className="hidden sm:block">💳 Secure payments (UI only)</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative h-60 sm:h-72 md:h-80"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-lime-400/5 to-sky-500/10 rounded-[32px] blur-2xl" />
          <div className="relative h-full rounded-[32px] bg-slate-900 border border-slate-800 overflow-hidden p-4 sm:p-5 flex flex-col">
            <div className="flex gap-3">
              <div className="flex-1 rounded-3xl overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/15611417/pexels-photo-15611417/free-photo-of-poke-bowl-with-salmon-and-rice.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Hero food"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:flex flex-col gap-3 w-32">
                <img
                  src="https://images.pexels.com/photos/1885579/pexels-photo-1885579.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Food 2"
                  className="rounded-2xl h-1/2 object-cover"
                />
                <img
                  src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Food 3"
                  className="rounded-2xl h-1/2 object-cover"
                />
              </div>
            </div>
            <div className="mt-4 flex justify-between items-center text-xs sm:text-sm">
              <div className="space-y-1">
                <p className="text-slate-300">Tonight’s top pick</p>
                <p className="font-semibold">Chef’s Poke Bowl</p>
              </div>
              <div className="text-right space-y-1">
                <p className="text-emerald-400 font-semibold">₹299</p>
                <p className="text-slate-400">Est. 28 mins</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg sm:text-xl font-semibold">
            Top picks near you
          </h2>
          <span className="text-xs sm:text-sm text-slate-400">
            Handpicked based on ratings & speed
          </span>
        </div>

        <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredRestaurants.length === 0 ? (
            <p className="text-sm text-slate-400 col-span-full">
              No restaurants matched your search.
            </p>
          ) : (
            filteredRestaurants.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))
          )}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg sm:text-xl font-semibold">
            Trending dishes
          </h2>
          <Link
            to="/menu"
            className="text-xs sm:text-sm text-emerald-400 hover:text-emerald-300"
          >
            See full menu →
          </Link>
        </div>
        <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {featuredItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
