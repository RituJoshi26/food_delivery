import React, { useContext, useEffect } from "react";

import { MdFastfood } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";
import { LuShoppingBag } from "react-icons/lu";
import { UserContext, dataContext } from "../context/UserContext";
import { food_items } from "../food";
import { useSelector } from "react-redux";
export const NavBar=()=>{

  const{input,setInput,catg,setCatg,showCart,setShowCart}=useContext(dataContext);
  useEffect(()=>{
    const newlist = food_items.filter((item)=>item.food_name.includes(input)||item.food_name.toLowerCase().includes(input));
    setCatg(newlist);
  },[input])
  let items = useSelector(state=>state.cart)

    return(
        <>
        <div className='w-full h-[100px] flex justify-between items-center px-8'>
          <div className='w-[60px] h-[60px] flex justify-center items-center rounded-md
         text-green-500 shadow-xl'>
          <MdFastfood className='w-[30px] h-[30px] cursor-pointer'/>
          </div>
          <form action="" onSubmit={(e)=>e.preventDefault()} className='w-[60%] h-[60px] bg-white flex
          items-center px-5 gap-5 shadow-xl rounded-md'>
          <IoIosSearch className='text-green-500 w-[25px] h-[25px] cursor-pointer' />
          <input className='w-[100%] outline-none text-[20px]'
          onChange={(f)=>setInput(f.target.value)} value={input} type='text' placeholder='Search items...'></input>
          </form>
          <div className='w-[60px] h-[60px] flex justify-center items-center rounded-md
          text-green-500 shadow-xl relative cursor-pointer' onClick={()=>setShowCart(true)}>
            <span className='absolute top-1 right-2 font-bold'>{items.length}</span>
          <LuShoppingBag className='w-[30px] h-[30px]' />
          </div>
        </div>
    </>
    )
}