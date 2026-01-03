import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRestaurants, saveRestaurants } from "../utils/localStorage";

const UpdateRestaurant = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    restaurantID: "",
    restaurantName: "",
    address: "",
    type: "",
    parkingLot: false,
    image: ""
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("editRestaurant"));
    if (!data) {
      navigate("/admin/dashboard");
    } else {
      setForm(data);
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]:
        name === "parkingLot" ? value === "true" : value
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!window.confirm("Are you sure you want to update?")) return;

    const restaurants = getRestaurants();
    const updated = restaurants.map((r) =>
      r.restaurantID === form.restaurantID ? form : r
    );

    saveRestaurants(updated);
    localStorage.removeItem("editRestaurant");

    alert("Restaurant updated successfully");
    navigate("/admin/dashboard");
  };

  return (
    <div style={styles.container}>
      <h2>Update Restaurant</h2>

      <form onSubmit={handleUpdate} style={styles.form}>
        <input
          name="restaurantName"
          value={form.restaurantName}
          onChange={handleChange}
          placeholder="Restaurant Name"
        />

        <input
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Address"
        />

        <select name="type" value={form.type} onChange={handleChange}>
          <option value="">Select Type</option>
          <option value="Rajasthani">Rajasthani</option>
          <option value="Gujarati">Gujarati</option>
          <option value="Mughlai">Mughlai</option>
          <option value="Jain">Jain</option>
          <option value="Thai">Thai</option>
          <option value="North Indian">North Indian</option>
          <option value="South Indian">South Indian</option>
        </select>

        <select
          name="parkingLot"
          value={String(form.parkingLot)}
          onChange={handleChange}
        >
          <option value="true">Parking Available</option>
          <option value="false">No Parking</option>
        </select>

        <input
          name="image"
          value={form.image}
          onChange={handleChange}
          placeholder="Image URL"
        />

        <button type="submit">Update</button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    width: "300px",
    margin: "auto"
  }
};

export default UpdateRestaurant;
