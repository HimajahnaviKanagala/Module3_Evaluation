import { useLocation, useNavigate } from "react-router-dom";
import { getData, setData } from "../utils/localStorage";
import { useState } from "react";

function UpdateRestaurant() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState(state);

  const handleUpdate = () => {
    const data = getData().map((el) =>
      el.restaurantID === form.restaurantID ? form : el
    );
    setData(data);
    navigate("/admin/dashboard");
  };

  return (
    <>
      <h2>Update Restaurant</h2>
      <input
        value={form.restaurantName}
        onChange={(e) => setForm({ ...form, restaurantName: e.target.value })}
      ></input>
      <button onClick={handleUpdate}>Update</button>
    </>
  );
}
export default UpdateRestaurant;
