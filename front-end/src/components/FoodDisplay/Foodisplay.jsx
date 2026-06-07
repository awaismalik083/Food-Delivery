import React, { useContext } from 'react';
import './Foodisplay.css';

import Fooditem from '../Fooditem/Fooditem';
import { StoreContext } from '../../context/StoreContext.jsx';

const Foodisplay = ({ category }) => {
    const { token,food_list } = useContext(StoreContext);

    return (
        <>
          
                <>
                     
                    <div className="food-display" id="food-display">
                        <h2>Top Dishes Near You</h2>
                        <div className="food-display-list">
                            {food_list.map((item, index) => {
                                if (category === "All" || category === item.category) {
                                    return <Fooditem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image} />
                                }
                                return null;
                            })}
                        </div>
                    </div>
                    <hr />
                </>
           
        </>
    );
};

export default Foodisplay;
