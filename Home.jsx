import React from "react";
import Banner from "../components/Banner";
import StateCard from "../components/StateCard";
import AppCard from "../components/AppCard";
import appsData from "../../public/appsData.json";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <Banner />

      {/* States Section */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <StateCard title="Total Apps" value="20+" bgColor="bg-blue-600" />
        <StateCard title="Downloads" value="50K+" bgColor="bg-green-600" />
        <StateCard title="Reviews" value="10K+" bgColor="bg-purple-600" />
      </section>
      {/* Top Apps Section */}
<section className="max-w-6xl mx-auto px-4 py-12">
  <h2 className="text-2xl font-bold mb-6 text-blue-700">Top Apps</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
    {appsData.slice(0, 8).map((app) => (
      <AppCard key={app.id} app={app} />
    ))}
  </div>
  <div className="mt-8 text-center">
    <Link
      to="/apps"
      className="inline-block bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
    >
      Show All
    </Link>
  </div>
</section>

    </div>
  );
};

export default Home;