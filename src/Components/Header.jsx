import React from 'react'

export default function Header() {
  return (
    <header className="px-4"> {/* Добавлен padding, чтобы контент не лип к краям на мобилках */}
      <div className="flex flex-col items-center justify-center max-w-[1170px] mx-auto relative">
        
        {/* Блок с датой: на мобильных уменьшил шрифт и высоту для баланса */}
        <div className="w-[180px] md:w-[232px] flex justify-center items-center h-[50px] md:h-[64px] rounded-b-[20px] md:rounded-b-[30px] bg-white text-black text-[16px] md:text-[20px] font-bold shadow-sm">
          Старт 20 января
        </div>

        {/* Блок кнопки: убрал фиксированный ml-300 на мобильных, добавил его только для десктопа (lg) */}
        <div className="mt-4 lg:mt-0 lg:absolute lg:right-0 lg:top-[15px]">
          <button className="bg-[#00FFFF26] border border-[#00FFFF] w-[142px] h-[33px] flex justify-center items-center rounded-[4px] text-white transition-hover hover:bg-[#00FFFF40]">
            Поддержка
          </button>
        </div>
        
      </div>
    </header>
  )
}