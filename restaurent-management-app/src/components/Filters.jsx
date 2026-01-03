import { useRef, useEffect } from "react";
const Filters = ({ data, setRestaurants }) => {
  const searchRef = useRef();

  useEffect(() => {
    searchRef.current.focus();
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setRestaurants(
      data.filter(
        (el) =>
          el.restaurantName.toLowerCase().includes(value) ||
          el.address.toLowerCase().includes(value)
      )
    );
  };
  return (
    <div>
      <input ref={searchRef} placeholder="Search" onChange={handleSearch} />
    </div>
  );
};
export default Filters;
