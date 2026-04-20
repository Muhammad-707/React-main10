

import i1 from "../assets/BTN_video.png"

import React from 'react'

export default function Com4(props) {
  return (
    <>
    <div className="md:w-[370px] w-[184px] md:h-[370px] h-[300px] m-auto rounded-[22px]">
        <div className="bg-cover bg-center md:h-[270px] h-[250px] rounded-t-[22px] flex justify-center items-center" style={{ backgroundImage: `url(${props.img})` }}>
            <img src={i1} alt="" />
        </div>
        <div className="bg-[#217272] text-white md:text-[32px] text-[20px] font-bold flex justify-center items-center text-center md:h-[90px] h-[50px] rounded-b-[22px]">
            <h1>{props.h1}</h1>
        </div>
    </div>
    </>
  )
}
