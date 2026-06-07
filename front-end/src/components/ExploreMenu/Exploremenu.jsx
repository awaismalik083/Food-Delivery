import React, { useState } from 'react';
import './Exploremenu.css';
import { menu_list } from '../../assets/assets';
import Foodisplay from '../FoodDisplay/Foodisplay';

const Exploremenu = () => {
    const [category, setCategory] = useState("All");

    return (
        <div className="explore-menu" id='explore-menu'>
            <h1>Explore Our Menu</h1>
            <p >Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients to satisfy your cravings and elevate your dining experience, one delicious meal at a time</p>
            <div className="explore-menu-list">
                {menu_list.map((item, index) => {
                    return (
                        <div key={index} onClick={() => setCategory(prev => prev === item.menu_name ? "All" : item.menu_name)} className={`explore-menu-list-item ${category === item.menu_name ? 'selected' : ''}`}>
                            <img className={category === item.menu_name ? "border" : ""} src={item.menu_image} alt="" />
                            <p>{item.menu_name}</p>
                        </div>
                    )
                })}
            </div>
            <hr />
            <Foodisplay category={category} /> {/* Pass the category prop here */}
        </div>
    )
}

export default Exploremenu;
