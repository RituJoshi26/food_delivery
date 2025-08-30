import React from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { DecrementQty, IncrementQty, RemoveItem } from "../redux/CartSlice";
export const OrderCart=({name,id,price,image,qty})=>{
    let dispatch = useDispatch();
    return(
        <div className="w-full h-[120px] shadow-lg flex justify-between gap-3">
            <div className="w-[60%] h-full flex gap-5 m-3">
                <div className="w-[50%] h-full overflow-hidden rounded-lg">
                    <img src={image} className="object-cover"/>
                </div>
                <div className="w-[40%] h-full flex flex-col gap-5">
                <div className="text-lg font-semibold text-gray-600">
                    {name}
                </div>
                <div className="w-[100px] h-[50px] flex font-semibold shadow-lg 
                rounded-lg text-xl border-2 border-green-400">
                    <button onClick={()=>{qty>1?dispatch(DecrementQty(id)):1}} className="w-[30%] h-full flex bg-slate-300  justify-center items-center cursor-pointer">-</button>
                    <span className="w-[40%] h-full flex bg-green-200 rounded-md justify-center items-center">{qty}</span>
                    <button onClick={()=>dispatch(IncrementQty(id))} className="w-[30%] h-full flex bg-slate-300 justify-center items-center cursor-pointer">+</button>

                </div>
                </div>
            </div>
            <div className="flex flex-col gap-5">
                <span className="text-xl font-semibold text-green-500">Rs.{price}/-</span>
                <RiDeleteBin6Line onClick={()=>dispatch(RemoveItem(id))} className="w-[30px] h-[30px] text-red-500 cursor-pointer"/>
            </div>
        </div>
    )
}