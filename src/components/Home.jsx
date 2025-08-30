import React, { useContext, useState } from "react";
import { NavBar } from "./NavBar";
import { Categories } from "./Categories";
import { Cards } from "./Cards";
import { food_items } from "../food";
import { dataContext } from "../context/UserContext";
import { RxCross2 } from "react-icons/rx";
import { OrderCart } from "./OrderCart";
import { useSelector } from "react-redux";
import empty_cart from "../assets/empty_cart.jpg";
import { ToastContainer, toast } from 'react-toastify';
export const Home = () => {
  const{input,catg,setCatg,showCart,setShowCart}=useContext(dataContext);
  let items = useSelector(state=>state.cart)
  let subtotal = items.reduce((total,item)=>total+item.qty*item.price,0)
 let deliveryFee = 20;
 let tax = subtotal*0.5/100;
 let total = Math.floor(subtotal+deliveryFee+tax);
  const filterCategory=(category)=>{
    debugger
    if(category=="All"){
      setCatg(food_items);
    }else{
      const newlist = food_items.filter((item)=>item.food_category===category.toLowerCase());
      setCatg(newlist);
    }
  }

  return (
    <div className="bg-slate-200 w-full min-h-screen">
      <NavBar />
      {!input && <div className=' flex flex-wrap justify-center items-center rounded-md
         text-gray-600 gap-4 w-[100%]'>
        {Categories.map((item, index) => {
          return (
              <div key={index} className="w-[130px] h-[120px] justify-center items-center shadow-xl flex
              flex-col cursor-pointer hover:bg-green-200" onClick={()=>filterCategory(item.name)}>
                {item.icon}
                {item.name}
              </div>
          );
        })}
      </div>}
        {catg.length>0?<div className="w-full flex flex-wrap justify-center items-center">
        {catg.map((item)=>(
          <Cards key={item.id} name={item.food_name} price={item.price} image={item.food_image} id={item.id}
          type={item.food_type} />
        ))}
      </div>:<div className="flex justify-center items-center text-green-500 text-2xl font-semibold">No Results Found !!!</div>}

      <div
  className={`w-[40vw] h-screen overflow-y-auto flex flex-col items-center fixed top-0 right-0 bg-white shadow-xl transition-transform duration-500 z-50
  ${showCart ? "translate-x-0" : "translate-x-full"}`}
>
  <header className="w-full flex justify-between items-center text-lg font-semibold text-green-500 p-6">
    <span>Order Now</span>
    <RxCross2
      onClick={() => setShowCart(false)}
      className="w-[30px] h-[30px] cursor-pointer hover:text-green-700"
    />
  </header>
         {items.length>0?<>
          {items.map((item)=>(
      <div className="w-full flex flex-col mt-9 gap-8">
      <OrderCart id={item.id} name={item.name} price={item.price} image={item.image} qty={item.qty} />
      </div>
  ))}
      <div className="w-full border-t-2 border-b-2 border-gray-900 mt-7 flex flex-col gap-2 p-5 ">
        <div className=" w-full flex justify-between items-center mr-9">
        <span className="text-lg font-semibold text-gray-700">Subtotal</span>
        <span className="text-lg font-semibold text-green-500">Rs. {subtotal}/-</span>
        </div>
        <div className=" w-full flex justify-between items-center mr-9">
        <span className="text-lg font-semibold text-gray-700">Delivery Charge</span>
        <span className="text-lg font-semibold text-green-500">Rs. {deliveryFee}/-</span>
        </div>
        <div className=" w-full flex justify-between items-center mr-9">
        <span className="text-lg font-semibold text-gray-700">Tax</span>
        <span className="text-lg font-semibold text-green-500">Rs. {tax}/-</span>
        </div>
  </div>
  <div className=" w-full flex justify-between items-center mt-3 gap-2 p-3">
        <span className="text-xl font-semibold text-gray-700">Total</span>
        <span className="text-xl font-semibold text-green-500">Rs. {total}/-</span>
        </div>
        <button onClick={()=>toast.success("Order Placed!!")} className="w-[90%] bg-green-300 text-gray-700 cursor-pointer
            text-lg font-medium hover:bg-green-400 p-3 rounded-lg mt-3">Place Order</button>
          </>:<div className="flex flex-col justify-center items-center text-2xl gap-3 text-green-500 font-semibold">Empty Cart
          <img className="w-[80%] h-[60%]" src={empty_cart}/>
          </div>} 

</div>


    </div>
  );
};
