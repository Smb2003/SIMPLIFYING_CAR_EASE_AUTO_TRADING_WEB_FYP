import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import AxiosInstance from "../config/AxiosInstance";

const MyListings = () => {
  const [page, setPage] = useState(1);
    const [listings, setListings] = useState([]);
  // Dummy data (API se ayega)
  useEffect(() => {
    // fetchListings(page)
    const fetchData = async () => {
        const response = await AxiosInstance.get(`/getAllPost`);
        const data = response.data.data;
        console.log("Fetched Listings:", data);
        setListings(data || []  );
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-6 space-x-5 flex-1 md:w-4/5 h-screen overflow-auto px-6 py-10 bg-gray-100">
      <div className="flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-bold text-gray-800">My Listings</h2>
            <p className="text-sm text-gray-500">
            Manage your posted cars
            </p>
        </div>

        <Link
            to="/dashboard/create"
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded-lg text-sm font-medium"
        >
            + Add Listing
        </Link>
        </div>


      {/* TABLE */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">

        <table className="w-full text-left">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
                <th className="px-5 py-4">Image</th>
                <th className="px-5 py-4">Title</th>
                <th className="px-5 py-4">Make / Model</th>
                <th className="px-5 py-4">Engine</th>
                <th className="px-5 py-4">Color</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Created</th>
                <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {listings.map(item => (
              <tr key={item._id} className="border-t hover:bg-gray-50 transition">
                <td className="p-3">
                  <img
                    src={item.photos[0]}
                    alt=""
                    className="w-16 h-12 object-cover rounded "
                  />
                </td>

                <td className="p-3 font-medium">{item.title}</td>

                <td className="p-3">
                  {item.make} {item.model}
                </td>

                <td className="p-3">
                  {item.engineType} {item.engineCC}cc
                </td>

                <td className="p-3">{item.color}</td>

                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      item.status === "active"
                        ? "bg-green-100 text-green-700"
                        : item.status === "sold"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                <td className="p-3 text-sm">
                  {new Date(item.createdAt).toLocaleDateString()}
                </td>

                <td className="p-3">
                  <Link
                    to={`/dashboard/edit/${item._id}`}
                    className="text-blue-600 text-sm"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-end items-center gap-3 mt-5">
        <button
          onClick={() => setPage(p => Math.max(p - 1, 1))}
          className="px-3 py-1 border rounded"
        >
          Prev
        </button>

        <span className="text-sm">Page {page}</span>

        <button
          onClick={() => setPage(p => p + 1)}
          className="px-3 py-1 border rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default MyListings;
