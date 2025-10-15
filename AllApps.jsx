import React, { useEffect, useState } from "react";
import AppCard from "../components/AppCard";

const AllApps = () => {
  const [apps, setApps] = useState([]);
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const res = await fetch("/appData.json");
        const data = await res.json();
        setApps(data);
        setLoading(false);
      } catch (error) {
        console.error("Failed to load app data", error);
        setLoading(false);
      }
    };
    fetchApps();
  }, []);

  const handleSearch = (e) => {
    setQuery(e.target.value.toLowerCase());
  };

  const handleSort = (e) => {
    setSortOrder(e.target.value);
  };

  const filteredApps = apps
    .filter((app) => app.title.toLowerCase().includes(query))
    .sort((a, b) => {
      if (sortOrder === "high-low") return b.downloads - a.downloads;
      if (sortOrder === "low-high") return a.downloads - b.downloads;
      return 0;
    });

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-blue-700">
          Total Apps: {filteredApps.length}
        </h2>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Search apps..."
            value={query}
            onChange={handleSearch}
            className="px-4 py-2 border rounded w-64"
          />
          <select
            value={sortOrder}
            onChange={handleSort}
            className="px-4 py-2 border rounded"
          >
            <option value="default">Sort by</option>
            <option value="high-low">High-Low Downloads</option>
            <option value="low-high">Low-High Downloads</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center text-gray-500">Loading apps...</div>
      ) : filteredApps.length === 0 ? (
        <div className="text-center text-red-500 font-semibold">No App Found</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </div>
  );
};

export default AllApps;