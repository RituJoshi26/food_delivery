import React from "react";
import image1 from '../assets/image1.avif'
import { FaLeaf } from "react-icons/fa";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from "react-redux";
import { AddItem } from "../redux/CartSlice";
import { ToastContainer, toast } from 'react-toastify';
export const Cards=({name,image,price,id,type})=>{
    let dispatch=useDispatch();
    return(
        <div className="w-[280px] h-[400px] bg-white p-3 m-10 rounded-lg flex flex-col gap-3 shadow-2xl
        hover:border-2 border-green-200">
            <div className="w-[100%] h-[60%] overflow-hidden">
                <img src={image} className="object-cover rounded-lg"/>
            </div>
            <div className=" text-2xl font-semibold">
                {name}
            </div>
            <div className="w-full flex justify-between items-center">
                <div className="font-semibold text-lg text-green-500"> Rs.{price}/-</div>
                <div className="flex gap-2 justify-center items-center text-green-500 font-semibold">
                    {type=="veg"?<FaLeaf/>:<GiChickenOven/>}<span>{type}</span></div> 
            </div>
            <button
  type="button"
  className="w-full bg-green-300 text-gray-700 cursor-pointer
    text-lg font-medium hover:bg-green-200 p-3 rounded-lg"
  onClick={() => {
    dispatch(AddItem({ id, name, price, image, qty: 1 }));
    toast.success("Item Added!!");
  }}
>
  Add to Cart
</button>

        </div>
    )
}