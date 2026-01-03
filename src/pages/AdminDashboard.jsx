import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import RestaurantCard from "../components/RestaurantCard";
import { getRestaurants, saveRestaurants } from "../utils/localStorage";

const AdminDashboard = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [parking, setParking] = useState("");

  useEffect(() => {
    setData(getRestaurants());
  }, []);

  const deleteRestaurant = (id) => {
    if (!window.confirm("Are you sure?")) return;
    const updated = data.filter(r => r.restaurantID !== id);
    saveRestaurants(updated);
    setData(updated);
  };

  const filteredData = data.filter((r) => {
    return (
      (search === "" ||
        r.restaurantName.toLowerCase().includes(search.toLowerCase()) ||
        r.address.toLowerCase().includes(search.toLowerCase())) &&
      (type === "" || r.type === type) &&
      (parking === "" || String(r.parkingLot) === parking)
    );
  });

  return (
    <>
      {/* ✅ NAVBAR MUST BE HERE */}
      <Navbar
        onSearch={setSearch}
        onTypeFilter={setType}
        onParkingFilter={setParking}
      />

      {/* ✅ CONTENT */}
      <div style={{ padding: "10px" }}>
        {filteredData.length === 0 ? (
          <h3>No restaurants found</h3>
        ) : (
          filteredData.map((r) => (
            <RestaurantCard
              key={r.restaurantID}
              restaurant={r}
              isAdmin
              onDelete={deleteRestaurant}
            />
          ))
        )}
      </div>
    </>
  );
};

export default AdminDashboard;
