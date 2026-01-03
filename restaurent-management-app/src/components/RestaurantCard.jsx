import {useNavigate} from 'react-router-dom';
const RestaurantCard=({data, isAdmin, handleDelete})=>{
    const navigate=useNavigate();

    return (
        <div className='card'> 
            <img src={data.image} width="200"/>
            <h4>{data.restaurantName}</h4>
            <p>{data.address}</p>
            <p>{data.type}</p>
            <p>{data.parkingLot ? "Parking Available" : "No Parking"}</p>

            {isAdmin && (
                <div className='card-buttons'>
                <button onClick={()=>
                    navigate("/admin/restaurants/update",{state:data})
                }
                >
                    Update
                </button>
                <button onClick={()=>handleDelete(data.restaurantID)}>Delete</button>
                </div>
            )}
        </div>
    );
};
export default RestaurantCard;