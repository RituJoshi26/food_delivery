import React from "react";
import { TiThSmallOutline } from "react-icons/ti";
import { MdFreeBreakfast } from "react-icons/md";
import { MdFoodBank } from "react-icons/md";
import { TbSoupFilled } from "react-icons/tb";
import { GiFullPizza } from "react-icons/gi";
import { GiNoodles } from "react-icons/gi"
import { FaHamburger } from "react-icons/fa";


export const Categories=[
    {
        id:1,
        name:'All',
        icon:<TiThSmallOutline className="w-[60px] h-[60px] text-green-500"/>
    },
    {
        id:2,
        name:'Breakfast',
        icon:<MdFreeBreakfast className="w-[60px] h-[60px] text-green-500" />
    },
    {
        id:3,
        name:'soups',
        icon:<MdFoodBank className="w-[60px] h-[60px] text-green-500"/>
    },
    {
        id:4,
        name:'pizza',
        icon:<GiFullPizza className="w-[60px] h-[60px] text-green-500"/>
    },
    {
        id:5,
        name:'pasta',
        icon:<GiNoodles className="w-[60px] h-[60px] text-green-500"/>
    },
    {
        id:6,
        name:'burger',
        icon:<FaHamburger className="w-[60px] h-[60px] text-green-500"/>
    }
]