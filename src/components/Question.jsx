import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { IoSad } from 'react-icons/io5';


export const Question = ({id,title,info,setIndex,index}) => {
    const [isOpen,setIsOpen] = useState(false)
    const handle = (id)=>{
        setIndex(id)
        setIsOpen(!isOpen)
        
    }
   useEffect(()=>{
        if(index != id){
            setIsOpen(false)
        }
   },[index])
    return (
        <div  onClick={()=>handle(id)} className='border border-gray-200 rounded-xl p-3 shadow-sm  hover:bg-indigo-100 duration-200'>
            <div className='flex cursor-pointer justify-between p-4 items-center'>
                <span>{title}</span>
                <span style={{cursor:'pointer'}}>{(!isOpen)  ? <FaChevronDown/>:<FaChevronUp/>}</span>
            </div>
            {(isOpen && index == id) && <div className='p-4 border-t border-gray-200'>{info}</div>}
        </div>
  )
}


