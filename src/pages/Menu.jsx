import React, { useMemo, useState } from "react";
import { menuItems } from "../data/menuItems";
import FoodCard from "../components/FoodCard";

const Menu = () => {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sort, setSort] = useState("default");

  const categories = ["all", ...new Set(menuItems.map((i) => i.category))];

  const filteredItems = useMemo(() => {
    let items = menuItems.filter(
      (item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.restaurant.toLowerCase().includes(search.toLowerCase())
    );

    if (categoryFilter !== "all") {
      items = items.filter((item) => item.category === categoryFilter);
    }

    if (sort === "lowToHigh") {
      items = [...items].sort((a, b) => a.price - b.price);
    } else if (sort === "highToLow") {
      items = [...items].sort((a, b) => b.price - a.price);
    }

    return items;
  }, [search, categoryFilter, sort]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8 lg:py-10 space-y-6">
      <header className="space-y-3">
        <h1 className="text-2xl sm:text-3xl font-bold">Menu</h1>
        <p className="text-sm text-slate-300 max-w-xl">
          Browse our carefully curated dishes from top restaurants. Mix, match,
          and build your perfect order with a clean, responsive UI.
        </p>

        <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <input
            type="text"
            placeholder="Search by dish or restaurant..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl bg-slate-900 border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 outline-none px-3 py-2 text-sm placeholder:text-slate-500"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full rounded-2xl bg-slate-900 border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 outline-none px-3 py-2 text-sm"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "all" ? "All Categories" : cat}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full rounded-2xl bg-slate-900 border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 outline-none px-3 py-2 text-sm"
          >
            <option value="default">Sort by</option>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>
        </div>
      </header>

      <section>
        {filteredItems.length === 0 ? (
          <p className="text-sm text-slate-400">
            No items found for this filter. Try adjusting your search.
          </p>
        ) : (
          <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Menu;
