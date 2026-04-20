import i1 from '../assets/normal1.png'
import i2 from '../assets/normal.png'
import React from 'react'

export default function Footer() {
  return (
    <footer className="max-w-[1300px] mx-auto py-5 mt-20 md:mt-40 px-5">
      <div className="flex flex-col lg:flex-row justify-between items-center gap-10 lg:gap-0">
                <div className="flex flex-col gap-5 items-center lg:items-start text-center lg:text-left">
          <div className="flex gap-3 text-[32px] md:text-[44px] font-bold">
            <h1>ПОГРУЖЕНИЕ</h1>
            <h1 className="text-[#00FFFF]">1.0</h1>
          </div>
          <p className="text-sm md:text-base opacity-70">
            Политика конфиденциальности <br className="hidden md:block" /> 
            © 2014 - 2022. Все права защищены
          </p>
        </div>
        <div className="flex flex-col gap-8 lg:gap-5 w-full lg:w-auto">
                    <div className="flex flex-wrap justify-center lg:justify-end gap-6 md:gap-10 text-[#00FFFF] text-[16px] md:text-[18px] font-normal">
            <div className="flex items-center gap-2">
              <img src={i1} alt="" className="w-5 h-5 md:w-auto md:h-auto" />
              <h1>Traffic Diver</h1>
            </div>
            <div className="flex items-center gap-2">
              <img src={i2} alt="" className="w-5 h-5 md:w-auto md:h-auto" />
              <h1>Жёлтый Веб</h1>
            </div>
            <div className="flex items-center gap-2">
              <img src={i2} alt="" className="w-5 h-5 md:w-auto md:h-auto" />
              <h1>Crazy Profits Agency</h1>
            </div>
          </div>
          <div className="flex flex-wrap justify-center lg:justify-end gap-5 md:gap-10 text-sm md:text-base uppercase lg:normal-case">
            <p className="text-[#00FFFF] cursor-pointer">о нас</p>
            <p className="cursor-pointer">связаться с нами</p>
            <p className="cursor-pointer">зарегистрироваться</p>
            <p className="cursor-pointer">рекламодателям</p>
          </div>
          
        </div>
      </div>
    </footer>
  )
}