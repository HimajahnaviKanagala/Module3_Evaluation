import { useState } from "react";
import { getData, setData } from "../utils/localStorage";

const AddRestaurantForm = ({ setRestaurants }) => {
  const [form, setForm] = useState({
    restaurantName: "",
    address: "",
    type: "Rajasthani",
    parkingLot: true,
    image:
      "https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg",
  });

  const handleAdd = () => {
    if (!form.restaurantName || !form.address) return alert("Empty Form");

    const data = getData();
    const newRes = {
      ...form,
      restaurantID: Date.now(),
    };

    const updated = [...data, newRes];
    setData(updated);
    setRestaurants(updated);
  };

  return (
    <div className="form-card">
      <h3>Add Restaurant</h3>
      <input
        placeholder="Name"
        onChange={(e) => setForm({ ...form, restaurantName: e.target.value })}
      ></input>
      <input
        placeholder="Address"
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      ></input>
      <select onChange={(e) => setForm({ ...form, type: e.target.value })}>
        <option>Rajasthani</option>
        <option>Gujarati</option>
        <option>Mughlai</option>
        <option>Jain</option>
        <option>Thai</option>
        <option>North Indian</option>
        <option>South Indian</option>
      </select>
      <select
        onChange={(e) =>
          setForm({ ...form, parkingLot: e.target.value === "true" })
        }
      >
        <option value="true">Parking</option>
        <option value="false">No Parking</option>
      </select>
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};
export default AddRestaurantForm;
