import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import AppCard from "../components/AppCard";

const Installation = () => {
  const [installedApps, setInstalledApps] = useState([]);

  useEffect(() => {
    const fetchInstalledApps = async () => {
      try {
        const res = await fetch("/appData.json");
        const data = await res.json();
        const filtered = data.filter((app) =>
          localStorage.getItem(`installed-${app.id}`)
        );
        setInstalledApps(filtered);
      } catch (error) {
        console.error("Error loading installed apps", error);
      }
    };
    fetchInstalledApps();
  }, []);

  const handleUninstall = (id) => {
    localStorage.removeItem(`installed-${id}`);
    setInstalledApps((prev) => prev.filter((app) => app.id !== id));
    toast.info("App Uninstalled Successfully!");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">My Installed Apps</h2>

      {installedApps.length === 0 ? (
        <div className="text-center text-gray-500">No apps installed yet.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {installedApps.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-lg shadow p-4 flex flex-col items-center text-center"
            >
              <img
                src={app.image}
                alt={app.title}
                className="w-20 h-20 object-contain mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-800">{app.title}</h3>
              <p className="text-sm text-gray-500 mt-1">
                Downloads: {app.downloads.toLocaleString()}
              </p>
              <p className="text-sm text-yellow-500 mt-1">
                ⭐ {app.ratingAvg.toFixed(1)} / 5
              </p>
              <button
                onClick={() => handleUninstall(app.id)}
                className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
              >
                Uninstall
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Installation;