import React, { useEffect, useState } from "react";

const DisplayData = () => {
  const [dashboardData, setDashboardData] = useState({
    totalCars: 0,
    activeCars: 0,
    soldCars: 0,
    messages: 0,
  });

  // Example: API call (abhi dummy data)
  useEffect(() => {
    // Normally yahan API call hogi
    // fetchSellerDashboardData()

    // Dummy response (no data case)
    const response = null;

    if (response) {
      setDashboardData({
        totalCars: response.totalCars || 0,
        activeCars: response.activeCars || 0,
        soldCars: response.soldCars || 0,
        messages: response.messages || 0,
      });
    }
  }, []);

  const Card = ({ title, value }) => (
    <div className="bg-white rounded-xl shadow hover:shadow-black p-6 flex flex-col gap-2">
      <h3 className="text-gray-500 text-sm">{title}</h3>
      <p className="text-3xl font-bold text-gray-900">
        {value}
      </p>
    </div>
  );

  const isEmpty =
    dashboardData.totalCars === 0 &&
    dashboardData.activeCars === 0 &&
    dashboardData.soldCars === 0 &&
    dashboardData.messages === 0;

  return (
    <div className="flex-1 md:w-4/5 h-screen overflow-auto px-6 py-10 bg-gray-100">
      <h2 className="text-3xl font-semibold mb-8 ">
        Seller Dashboard
      </h2>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Listings" value={dashboardData.totalCars} />
        <Card title="Active Cars" value={dashboardData.activeCars} />
        <Card title="Sold Cars" value={dashboardData.soldCars} />
        <Card title="Messages" value={dashboardData.messages} />
      </div>

      {isEmpty && (
        <div className="mt-10 bg-blue-50  border border-blue-200 dark:border-gray-700 p-6 rounded-lg">
          <p className="text-blue-700 dark:text-gray-700 text-lg">
            You haven’t posted any cars yet.
          </p>
          <p className="text-sm text-blue-600 dark:text-gray-500 mt-1">
            Start by adding your first car listing to attract buyers.
          </p>
        </div>
      )}
    </div>
  );
};

export default DisplayData;
