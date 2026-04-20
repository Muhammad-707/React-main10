

import i1 from "../assets/M_Sign_+.png"

import React from 'react'

export default function Com3(props) {
  return (
    <>
    <div className="flex gap-3 items-start">
        <img src={i1} alt="" />
        <div>
            <p className="text-[24px] font-bold text-[#00FFFF]">{props.children}</p>
        </div>
    </div>
    </>
  )
}
