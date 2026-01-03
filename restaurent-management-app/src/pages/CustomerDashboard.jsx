import { getData } from "../utils/localStorage";
import RestaurantCard from "../components/RestaurantCard";
import Filters from "../components/Filters";
import { useState, useEffect } from "react";

function CustomerDashboard() {
  const [data, setDataState] = useState([]);

  useEffect(() => {
    setDataState(getData());
  }, []);

  return (
    <>
      <Filters data={data} setRestaurants={setDataState} />
      {data.map((el) => (
        <RestaurantCard key={el.restaurantID} data={el} />
      ))}
    </>
  );
}
export default CustomerDashboard;
