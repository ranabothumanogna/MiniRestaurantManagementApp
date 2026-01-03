import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import RestaurantCard from "../components/RestaurantCard";
import { getRestaurants } from "../utils/localStorage";

const CustomerDashboard = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [parking, setParking] = useState("");

  useEffect(() => {
    setData(getRestaurants());
  }, []);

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
      <Navbar
        onSearch={setSearch}
        onTypeFilter={setType}
        onParkingFilter={setParking}
      />

      <div style={{ padding: "10px" }}>
        {filteredData.length === 0 ? (
          <h3>No restaurants available</h3>
        ) : (
          filteredData.map((r) => (
            <RestaurantCard key={r.restaurantID} restaurant={r} />
          ))
        )}
      </div>
    </>
  );
};

export default CustomerDashboard;
