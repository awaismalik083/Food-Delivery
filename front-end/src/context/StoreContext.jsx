import React, { createContext, useEffect, useState } from "react";
import axios from 'axios';
import { food_list } from "../assets/assets";
export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
    const [cartItems, setCartItems] = useState({});
    const url = "http://localhost:4000";
    const [token, settoken] = useState("");
    const [food_list, setFoodList] = useState([]);


    const addtocart = async (itemId) => {
        if (!cartItems[itemId]) {
            setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
        } else {
            setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
        }
        if (token) {
            await axios.post( url+"/api/cart/add",{itemId},{headers:{token}})
        }
    };

    const removefromcart = async (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
        if(token)
        {
await axios.post(url+"/api/cart/cart",{itemId},{headers:{token}})
        }
    };

    const getTotalCartAmount = () => {
        let totalamount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let iteminfo = food_list.find((product) => product._id === item);
                if (iteminfo) {
                    totalamount += iteminfo.price * cartItems[item];
                }
            }
        }
        return totalamount;
    };

    const fetchFoodList = async () => {
        const response = await axios.get(url + "/api/food/list")
        setFoodList(response.data.data);
    };

const loadCartData = async(token)=>{
const response = await axios.post(url+"/api/cart/get",{},{headers:{token}});
setCartItems(response.data.cartData)
}

    useEffect(() => {
        async function loadData() {
            await fetchFoodList();
            if (localStorage.getItem("token")) {
                settoken(localStorage.getItem("token"));
                await loadCartData(localStorage.getItem("token"))
            }
        }
        loadData();
    }, []);

    const contextvalue = {
        food_list,
        cartItems,
        removefromcart,
        addtocart,
        setCartItems,
        getTotalCartAmount,
        url,
        token,
        settoken,

    };

    return (
        <StoreContext.Provider value={contextvalue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;
