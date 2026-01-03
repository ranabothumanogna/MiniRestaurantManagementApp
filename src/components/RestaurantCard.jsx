import { useNavigate } from "react-router-dom";

const RestaurantCard = ({ restaurant, isAdmin, onDelete }) => {
  const navigate = useNavigate();

  const handleUpdate = () => {
    // 👇 STORE SELECTED RESTAURANT
    localStorage.setItem(
      "editRestaurant",
      JSON.stringify(restaurant)
    );

    // 👇 GO TO UPDATE PAGE
    navigate("/admin/restaurants/update");
  };

  return (
    <div className="card">
      <img src={restaurant.image} alt="" width="200" />
      <h3>{restaurant.restaurantName}</h3>
      <p>{restaurant.address}</p>
      <p>{restaurant.type}</p>
      <p>Parking: {restaurant.parkingLot ? "Yes" : "No"}</p>

      {isAdmin && (
        <>
          <button onClick={handleUpdate}>Update</button>
          <button onClick={() => onDelete(restaurant.restaurantID)}>
            Delete
          </button>
        </>
      )}
    </div>
  );
};

export default RestaurantCard;
