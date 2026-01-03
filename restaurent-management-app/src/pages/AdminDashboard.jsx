import { useState, useEffect } from 'react';
import {getData, setData} from "../utils/localStorage";
import RestaurantCard from "../components/RestaurantCard";
import AddRestaurantForm from "../components/AddRestaurantForm";
import Filters from "../components/Filters";

function AdminDashboard() {
  const [data, setRestaurants] = useState(getData());

  useEffect(() => {
    setRestaurants(getData());
  }, []);

  const handleDelete = (id) => {
    const updated = data.filter((el) => el.restaurantID !== id);
    setData(updated);
    setRestaurants(updated);
  };

  return (
    <div className='dashboard'>
      <AddRestaurantForm setRestaurants={setRestaurants} />
      <Filters data={data} setRestaurants={setRestaurants} />
      {data.map((el) => (
        <RestaurantCard
          key={el.restaurantID}
          data={el}
          isAdmin
          handleDelete={handleDelete}
        />
      ))}
    </div>
  );
}
export default AdminDashboard;
