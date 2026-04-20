


import React from 'react'

export default function Com1(props) {
    return (
        <>
            <div className="md:w-[540px] w-[400px] rounded-[22px]">
                <div className="border-b border-b-[#03FFFF] rounded-t-[22px] bg-cover bg-center flex justify-center items-center text-center h-[250px]" style={{ backgroundImage: `url(${props.img})` }}>
                    <h1 className="text-[52px] font-bold text-[#03FFFF]">{props.name}</h1>
                </div>
                <div className="bg-[#D9D9D91C] flex flex-col gap-5 p-[30px] rounded-b-[22px]">
                    <div className="flex justify-center items-center gap-5">
                        <h2 className="text-[28px] font-bold text-center">16 блоков обучения</h2>
                        <p className="w-[40px] h-[40px] pb-1 bg-white shadow shadow-[0_0_10px_white] text-[#03FFFF] flex justify-center items-center text-center rounded-[50%] text-[30px] font-black"> » </p>
                    </div>
                    <div className="flex gap-3">
                        <h1 className="bg-[#03FFFF] w-[30px] h-[30px] rounded-[50%] text-black shadow shadow-[0_0_10px_white] p-3 flex text-center justify-center items-center">1</h1>
                        <h2>Подборка самых полезных статей за последние 4 года что бы все ваши пазлы в голове сложились полностью</h2>
                    </div>
                    <div className="flex gap-3">
                        <h1 className="bg-[#03FFFF] w-[30px] h-[30px] rounded-[50%] text-black shadow shadow-[0_0_10px_white] p-3 flex text-center justify-center items-center">2</h1>
                        <h2>Табличка с ценами рекламодателей в разных гео</h2>
                    </div>
                    <div className="flex gap-3">
                        <h1 className="bg-[#03FFFF] w-[30px] h-[30px] rounded-[50%] text-black shadow shadow-[0_0_10px_white] p-3 flex text-center justify-center items-center">3</h1>
                        <h2>Ускорение лендингов и их работы</h2>
                    </div>
                    <div className="flex gap-3">
                        <h1 className="bg-[#03FFFF] w-[30px] h-[30px] rounded-[50%] text-black shadow shadow-[0_0_10px_white] p-3 flex text-center justify-center items-center">4</h1>
                        <h2>Создание большого количества социальных аккаунтов в соц сетях</h2>
                    </div>
                    <div className="flex flex-col justify-center items-center text-center">
                        <h2 className="text-[#00FFFF] text-[24px] font-normal">Нет лимита</h2>
                        <h2 className="text-[40px] font-semibold line-through">{props.h2}</h2>
                        <h1 className="text-[70px] font-bold">{props.h1}</h1>
                    </div>
                    <div className="flex flex-col gap-5">
                        <button className="text-black text-[32px] font-bold bg-gradient-to-t from-[#03FFFF] to-white md:w-[500px] h-[120px] flex justify-center items-center rounded-[22px]">Оплатить</button>
                        <button className="text-[32px] border border-white font-bold bg-[#00FFFF]/10 backdrop-blur-sm md:w-[500px] h-[120px] flex justify-center items-center rounded-[22px]">Расрочку</button>
                    </div>
                </div>
            </div>
        </>
    )
}
