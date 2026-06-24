import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllRegistrations } from "../axios/apiCall";

function DogList() {
  const navigate = useNavigate();
  const [dogs, setDogs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchDogs();
  }, []);

  const fetchDogs = async () => {
    try {
      const response = await getAllRegistrations();
      setDogs(response.data?.registrations || response.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredDogs = dogs.filter((dog) =>
    dog.DogName?.toLowerCase().includes(search.toLowerCase()) ||
    dog.DogBreed?.toLowerCase().includes(search.toLowerCase()) ||
    dog.ownerName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Dog Dashboard
        </h1>
        <button
          onClick={() => navigate("/")}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded"
        >
          Register New Dog
        </button>
      </div>

      <input
        type="text"
        placeholder="Search Dog Name, Breed, or Owner..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-3 rounded w-full mb-6"
      />

      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="w-full">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="p-3">Dog Name</th>
              <th className="p-3">Breed</th>
              <th className="p-3">Gender</th>
              <th className="p-3">Owner</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Address</th>
            </tr>
          </thead>
          <tbody>
            {filteredDogs.length > 0 ? (
              filteredDogs.map((dog) => (
                <tr key={dog._id} className="border-b text-center">
                  <td className="p-3">{dog.DogName}</td>
                  <td className="p-3">{dog.DogBreed}</td>
                  <td className="p-3">{dog.DogGender}</td>
                  <td className="p-3">{dog.ownerName}</td>
                  <td className="p-3">{dog.phone}</td>
                  <td className="p-3">{dog.address}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  No dog details found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DogList;