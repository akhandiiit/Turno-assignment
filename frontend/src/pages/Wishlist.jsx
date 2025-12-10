import { useEffect, useState } from "react";
import { api } from "../api";

export default function Wishlist() {
  const [list, setList] = useState([]);

  const load = async () => {
    const data = await api.getBookmarks();
    setList(data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mx-auto">

      <h2 className="text-2xl font-bold mb-4">Wishlist</h2>

      {list.length === 0 && (
        <p className="text-gray-600">Your wishlist is empty.</p>
      )}

      {list.map(i => (
        <div 
          key={i.id} 
          className="flex items-center justify-between border-b py-3"
        >
          <span className="text-gray-700 font-medium">
            Vehicle ID: {i.vehicleId}
          </span>

          <button
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded"
            onClick={() => api.removeBookmark(i.id).then(load)}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
