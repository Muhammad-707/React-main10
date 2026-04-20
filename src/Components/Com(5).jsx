


import React from 'react'

export default function Com5(props) {
  return (
    <>
    <div className="lg:w-[500px] md:w-[350px] w-[400px]">
        <div className="flex justify-center items-center text-center h-[90px] rounded-t-[22px] backdrop-blur-sm bg-[#6141D4]/20">
            <h1 className="md:text-[42px] text-[24px] font-bold">{props.h1}</h1>
        </div>
        <div className="bg-[#00FFFF]/20 backdrop-blur-sm flex flex-col justify-center gap-5 rounded-b-[22px] lg:h-[260px] md:h-[310px] p-[20px]">
            <div className="flex gap-3 md:text-[24px]">
                <p>•</p>
                <p>{props.p}</p>
            </div>
            <div className="flex gap-3 md:text-[24px]">
                <p>•</p>
                <p>{props.p2}</p>
            </div>
            <div className="flex gap-3 tmd:ext-[24px]">
                <p>•</p>
                <p>{props.p3}</p>
            </div>
        </div>
    </div>
    </>
  )
}
