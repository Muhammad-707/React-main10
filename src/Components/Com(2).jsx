


import React from 'react'

export default function Com2(props) {
  return (
    <>
    <div className="md:w-[350px] w-[186px] m-auto md:h-[290px] h-[220px] flex flex-col text-center gap-3 bg-[#D9D9D91C]/100 backdrop-blur-sm border border-gray-300 rounded-[22px] justify-center items-center">
        <img className="md:w-fit w-[80px]" src={props.img} alt="" />
        <h2 className="md:text-[24px] font-bold px-4">{props.h2}</h2>
    </div>
    </>
  )
}
