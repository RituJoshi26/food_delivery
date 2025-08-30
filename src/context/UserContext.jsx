import React from "react";
import { createContext, useState } from "react";
import { food_items } from "../food";
export const dataContext = createContext();

export const UserContext=({children})=>{
    const[catg,setCatg]=useState(food_items);
    const [input,setInput]=useState("");
    const[showCart,setShowCart]=useState(false);
    const data={
        input,
        setInput,
        catg,
        setCatg,
        showCart,
        setShowCart
    }

    return(
        <div>
            <dataContext.Provider value={data}>
                {children}
            </dataContext.Provider>
        </div>
    )
}