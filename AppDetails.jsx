import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const AppDetails = () => {
  const { id } = useParams();
  const [app, setApp] = useState(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const fetchApp = async () => {
      try {
        const res = await fetch("/appData.json");
        const data = await res.json();
        const foundApp = data.find((item) => item.id === parseInt(id));
        setApp(foundApp);
        if (localStorage.getItem(`installed-${id}`)) {
          setInstalled(true);
        }
      } catch (error) {
        console.error("Error loading app data", error);
      }
    };
    fetchApp();
  }, [id]);

  const handleInstall = () => {
    localStorage.setItem(`installed-${id}`, true);
    setInstalled(true);
    toast.success("App Installed Successfully!");
  };

  if (!app) {
    return (
      <div className="text-center text-red-500 font-semibold py-20">
        App Not Found
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <img
          src={app.image}
          alt={app.title}
          className="w-40 h-40 object-contain mx-auto"
        />
        <div>
          <h2 className="text-3xl font-bold text-blue-700 mb-2">{app.title}</h2>
          <p className="text-gray-600 mb-1">Company: {app.companyName}</p>
          <p className="text-gray-600 mb-1">Downloads: {app.downloads.toLocaleString()}</p>
          <p className="text-gray-600 mb-1">Reviews: {app.reviews}</p>
          <p className="text-yellow-500 mb-4">⭐ {app.ratingAvg.toFixed(1)} / 5</p>
          <button
            onClick={handleInstall}
            disabled={installed}
            className={`px-6 py-2 rounded text-white ${
              installed ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {installed ? "Installed" : "Install"}
          </button>
        </div>
      </div>

      {/* Chart Section */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-4 text-blue-600">Review Chart</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={app.ratings}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Description Section */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-2 text-blue-600">Description</h3>
        <p className="text-gray-700">{app.description}</p>
      </div>
    </div>
  );
};

export default AppDetails;