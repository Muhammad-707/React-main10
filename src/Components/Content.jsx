import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography
} from "@mui/material";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import i1 from "../assets/PHOTOS.png"
import i2 from "../assets/Rectangle 1125.png"
import i3 from "../assets/Frame 3.png"
import i4 from "../assets/normal4.png"
import i5 from "../assets/ICO (1).png"
import i6 from "../assets/Frame 48096549.png"
import i7 from "../assets/Rectangle 34624946.png"
import i8 from "../assets/Rectangle 346249461.png"
import i9 from "../assets/Rectangle 346249462.png"
import i10 from "../assets/02.png"
import i11 from "../assets/01.png"
import i12 from "../assets/Mask group1.png"
import i13 from "../assets/Mask group2.png"
import i14 from "../assets/Mask group3.png"
import i15 from "../assets/Mask group4.png"
import i16 from "../assets/Mask group5.png"
import i17 from "../assets/Mask group6.png"
import i18 from "../assets/Layer 1 1.png"
import i19 from "../assets/Layer 1 1 (1).png"

import React from 'react'
import Com1 from "./Com(1)"
import Com2 from "./Com(2)"
import Com3 from "./Com(3)"
import Com4 from "./Com(4)"
import Com5 from "./Com(5)"
import UserList from "./UserList";

export default function Content() {

  const accordionStyle = {
    backgroundColor: 'transparent',
    color: 'white',
    boxShadow: 'none',
    borderBottom: '1px solid rgba(34, 211, 238, 0.2)',
    '&:before': { display: 'none' },
    paddingY: '10px'
  };

  const CustomExpandIcon = () => (
    <div className="bg-white rounded-full p-1 flex items-center justify-center shadow shadow-[0_0_10px_white]">
      <KeyboardArrowDownIcon className="text-black" />
    </div>
  );

  return (
    <div className="overflow-x-hidden">
      <div className="main1 max-w-[1170px] mx-auto px-4 relative">
        <div className="text-[45px] md:text-[80px] lg:text-[130px] font-bold gap-4 flex justify-center items-center text-center">
          <h1>ПОГРУЖЕНИЕ</h1>
          <h1 className="text-[#03FFFF]"> 1.0</h1>
        </div>
        <img className="flex justify-center items-center mx-auto w-full lg:ml-[-50px]" src={i1} alt="" />
        <div className="flex flex-col lg:flex-row justify-between p-[20px] lg:p-[0_20px] m-auto items-center bg-[#FFFFFF]/10 backdrop-blur-sm w-full lg:w-[963px] lg:h-[187px] rounded-[22px] lg:absolute lg:top-150 lg:left-20 mt-10 lg:mt-0">
          <div className="flex flex-col gap-2 text-center lg:text-start">
            <h1 className="text-[28px] md:text-[40px] font-bold lg:p-[0_100px_0_0]">Как зарабатывать от 2000 $ в месяц</h1>
            <p className="text-[14px] md:text-base">на арбитраже трафика в соц сетях из любой точки мира. </p>
          </div>
          <button className="text-[20px] md:text-[32px] font-bold bg-gradient-to-t from-[#03FFFF] to-white text-black w-full lg:w-[562px] h-[80px] lg:h-[124px] flex justify-center items-center rounded-[22px] mt-5 lg:mt-0">Принять участие</button>
        </div>
      </div>

      <div className="main2 max-w-[1200px] mx-auto mt-20 lg:mt-40 px-4">
        <h1 className="text-[40px] md:text-[80px] font-bold text-center leading-tight">Это для тебя, <br /> если ты:</h1>
        <div className="flex flex-col lg:flex-row justify-between items-center gap-5">
          <img src={i3} alt="" className="hidden lg:block" />
          <div className="flex flex-col md:flex-row bg-[#D9D9D91C]/50 backdrop-blur-sm w-full lg:w-[990px] rounded-[22px] justify-between mt-10 overflow-hidden">
            <div className="p-8">
              <h2 className="text-[40px] md:text-[56px] font-light text-[#03FFFF]">01.</h2>
              <div className="flex flex-col gap-3 lg:p-[20px_100px]">
                <h1 className="text-[50px] md:text-[80px] font-bold">Настя</h1>
                <h2 className="text-[#03FFFF] text-[30px] md:text-[40px] font-bold">До курса</h2>
                <p className="text-[16px] md:text-lg">работала мастером <br /> по маникюру</p>
              </div>
            </div>
            <div className="bg-cover bg-center w-full md:w-[485px] h-[400px] md:h-[483px]" style={{ backgroundImage: `url(${i2})` }}>
              <div className="p-[200px_40px] md:p-[270px_70px] flex flex-col gap-2">
                <h2 className="text-[#03FFFF] text-[30px] md:text-[40px] font-bold">После</h2>
                <p className="text-[16px] md:text-lg">обучения в первый <br /> месяц заработала </p>
                <h1 className="text-[32px] md:text-[42px] font-semibold">40.000 рублей</h1>
              </div>
            </div>
          </div>
          <img src={i4} alt="" className="hidden lg:block" />
        </div>
      </div>

      <div className="main3 max-w-[1100px] mx-auto mt-20 px-4">
        <h1 className="text-[40px] md:text-[80px] font-bold text-center lg:p-[0_200px_0_200px]">По итогу курса ты научишься:</h1>
        <div className="flex flex-wrap gap-10 justify-center mt-10">
          <UserList/>
        </div>
        <button className="bg-gradient-to-t from-[#03FFFF] to-white m-auto text-black text-[24px] md:text-[32px] font-bold w-full max-w-[656px] h-[80px] md:h-[100px] rounded-[22px] flex items-center justify-center mt-10">ПРИНЯТЬ УЧАСТИЕ</button>
      </div>

      <div className="main4 max-w-[1200px] mx-auto mt-20 px-4">
        <h1 className="text-[40px] md:text-[80px] font-bold text-center uppercase md:normal-case">Программа курса:</h1>
        <div className="mt-10 overflow-hidden">
          <div className="flex flex-col lg:flex-row justify-between">
            <div className="bg-[#FFFFFF]/10 backdrop-blur-sm flex flex-col gap-3 p-[20px_30px] rounded-t-[22px] w-full lg:w-[656px]">
              <div className="flex gap-3 text-[#03FFFF] text-[30px] md:text-[40px]">
                <h2 className="font-light">01.</h2>
                <h2 className="font-bold">Что такое арбитраж трафика?</h2>
              </div>
              <h2 className="text-[#B2FF51] text-[24px] md:text-[28px] font-extrabold lg:ml-20">В этом уроке вы узнаете:</h2>
            </div>
            <div className="bg-gradient-to-b from-[#00FFFF] to-[#6141D4] lg:rounded-t-[22px] w-full lg:w-[656px] flex flex-col gap-3 p-[20px_30px]">
              <h2 className="text-[32px] md:text-[40px] font-bold">Результат</h2>
              <p className="text-[14px] md:text-base">Узнаешь что такое арбитраж трафика и сможешь выбрать страны, с которыми будешь работать исходя из своего бюджета.</p>
            </div>
          </div>
          <hr className="border border-cyan-200" />
          <div className="bg-[#FFFFFF]/10 backdrop-blur-sm flex flex-col gap-2 p-6 lg:pl-70 lg:py-10 rounded-b-[22px]">
            <div className="text-[18px] md:text-[20px] font-semibold flex gap-3 pb-5">
              <p className="text-[#B2FF51]">Продолжительность:</p>
              <p>40 мин</p>
            </div>
            <p>● Что такое арбитраж трафика в социальных сетях;</p>
            <p>● Механика работы простыми словам;</p>
            <p>● Участники рынка;</p>
            <div className="flex flex-wrap gap-1">
              <p>● Модели продаж</p>
              <p className="text-[#B2FF51]">(CPL, CPA, CPS, Revshare);</p>
            </div>
            <p>● Навыки и принципы мышления нужные для получения результата;</p>
            <p>● Актуальный бюджет для рекламы в разных странах.</p>
          </div>
        </div>
        <button className="bg-[#00FFFF]/20 backdrop-blur-sm border border-white m-auto text-[20px] md:text-[32px] font-bold w-full max-w-[656px] h-[80px] md:h-[100px] rounded-[22px] flex items-center justify-center mt-10">Открыть всю программу курса</button>

        <div className="flex flex-col lg:flex-row justify-between mt-15 gap-0">
          <div className="bg-[#ffffff24] flex flex-col gap-5 p-[30px] md:p-[40px_30px] rounded-t-[22px] lg:rounded-bl-[22px] w-full lg:w-[656px]">
            <div className="flex gap-4 text-[#03FFFF] text-[24px] md:text-[40px]">
              <img className="w-[40px] h-[40px] md:w-[50px] md:h-[50px]" src={i6} alt="" />
              <h2 className="text-[#BAA6FF] font-bold">Что такое арбитраж трафика?</h2>
            </div>
            <h2 className="text-[#B2FF51] text-[24px] md:text-[28px] font-extrabold lg:ml-20">Уроки</h2>
          </div>
          <div className="bg-gradient-to-b from-[#00FFFF] to-[#6141D4] lg:rounded-t-[22px] rounded-br-[22px] lg:rounded-br-[22px] w-full lg:w-[656px] flex flex-col gap-5 p-[30px] md:p-[40px_30px]">
            <h2 className="text-[32px] md:text-[40px] font-bold">Результат</h2>
            <p className="text-[14px] md:text-base">Узнаешь что такое арбитраж трафика и сможешь выбрать страны, с которыми будешь работать исходя из своего бюджета.</p>
          </div>
        </div>
        <button className="bg-[#00FFFF]/20 backdrop-blur-sm border border-white m-auto text-[20px] md:text-[32px] font-bold w-full max-w-[656px] h-[80px] md:h-[100px] rounded-[22px] flex items-center justify-center mt-15 uppercase md:normal-case">подробнее о бонусном блоке</button>
      </div>

      <div className="main5 max-w-[1200px] mx-auto mt-20 px-4">
        <h1 className="text-[40px] md:text-[80px] font-bold text-center">ТАРИфЫ:</h1>
        <div className="text-[50px] md:text-[80px] border border-[#00FFFF] mt-10 mb-10 font-bold flex m-auto bg-gradient-to-b from-[#00ffff65] to-[#0a383b57] w-full max-w-[433px] h-[100px] md:h-[143px] justify-center rounded-[22px] items-baseline">
          <p>00</p>
          <p className="text-[#00FFFF]">:</p>
          <p>00</p>
          <p className="text-[#00FFFF]">:</p>
          <div className="flex">2 <p className="text-[70px] md:text-[100px]">5</p></div>
        </div>
        <div className="flex overflow-x-auto md:gap-10 mt-20 pb-10">
          <div className="min-w-[540px]"><Com1 h1="19.000" h2="35.000" name="Батискаф для погружения" img={i7} /></div>
          <div className="min-w-[540px]"><Com1 h1="49.000" h2="75.000" name="База" img={i8} /></div>
          <div className="min-w-[540px]"><Com1 h1="89.000" h2="150.000" name="Байкал на минималках" img={i9} /></div>
          <div className="min-w-[540px]"><Com1 h1="19.000" h2="35.000" name="Батискаф для погружения" img={i7} /></div>
          <div className="min-w-[540px]"><Com1 h1="49.000" h2="75.000" name="База" img={i8} /></div>
          <div className="min-w-[540px]"><Com1 h1="89.000" h2="150.000" name="Байкал на минималках" img={i9} /></div>
        </div>

        <div className="mt-20 mb-20">
          <div className="text-[32px] md:text-[80px] font-bold text-center leading-tight">
            <h1 className="text-[#00FFFF]">Возникли проблемы</h1>
            <h1>с оплатой? напиши в чат поддержки погружения.</h1>
          </div>
          <button className="bg-gradient-to-t from-[#03FFFF] to-white m-auto text-black text-[24px] md:text-[32px] font-bold w-full max-w-[656px] h-[80px] md:h-[100px] rounded-[22px] flex items-center justify-center mt-10">Поддержка</button>
        </div>

        <div className="flex flex-col lg:flex-row mt-10 mb-10">
          <div className="bg-[#D9D9D91C] backdrop-blur-sm flex flex-col gap-5 p-[20px_30px] rounded-t-[22px] lg:rounded-bl-[22px] w-full lg:w-1/2">
            <h1 className="text-[40px] md:text-[80px] font-bold">Можно платить частями</h1>
            <button className="text-[20px] md:text-[32px] border border-white font-bold bg-[#ffffff41] w-full lg:w-[520px] h-[80px] md:h-[100px] flex justify-center items-center rounded-[22px]">Оформить рассрочку</button>
          </div>
          <div className="bg-[#00FFFF]/20 backdrop-blur-sm flex rounded-t-[22px] flex-col gap-6 md:gap-15 justify-center p-[20px_30px] rounded-b-[22px] lg:rounded-b-none lg:rounded-tr-[22px] lg:rounded-br-[22px] w-full lg:w-1/2">
            <div className="flex gap-3 items-start">
              <h1 className="bg-[#03FFFF] min-w-[30px] h-[30px] rounded-[50%] text-black shadow shadow-[0_0_10px_white] flex text-center justify-center items-center font-bold">1</h1>
              <h2 className="text-[18px] md:text-[24px] font-bold leading-tight">Без процентов на 3,6 и 12 месяцев</h2>
            </div>
            <div className="flex gap-3 items-start">
              <h1 className="bg-[#03FFFF] min-w-[30px] h-[30px] rounded-[50%] text-black shadow shadow-[0_0_10px_white] flex text-center justify-center items-center font-bold">2</h1>
              <h2 className="text-[18px] md:text-[24px] font-bold leading-tight">Первый взнос только через месяц сейчас не чего не платите</h2>
            </div>
            <div className="flex gap-3 items-start">
              <h1 className="bg-[#03FFFF] min-w-[30px] h-[30px] rounded-[50%] text-black shadow shadow-[0_0_10px_white] flex text-center justify-center items-center font-bold">3</h1>
              <h2 className="text-[18px] md:text-[24px] font-bold leading-tight">Возможно только для граждан России</h2>
            </div>
            <div className="flex gap-3 items-start">
              <h1 className="bg-[#03FFFF] min-w-[30px] h-[30px] rounded-[50%] text-black shadow shadow-[0_0_10px_white] flex text-center justify-center items-center font-bold">4</h1>
              <h2 className="text-[18px] md:text-[24px] font-bold leading-tight">По паспорту, 18+ с Снг и Крымом Банк не работает</h2>
            </div>
          </div>
        </div>

        <div className="mt-20 mb-20">
          <div className="text-[40px] md:text-[80px] font-bold text-center">
            <h1 className="text-[#00FFFF]">Как проходит</h1>
            <h1>обучение:</h1>
          </div>
          <div className="flex flex-wrap gap-5 md:gap-10 mt-10">
            <Com2 img={i10} h2="Получаете обучающие материалы" />
            <Com2 img={i11} h2="Регистрируетесь на нужных для работы ресурсах" />
            <Com2 img={i11} h2="Получаете все платные инструменты для" />
            <Com2 img={i11} h2="Начинаете тестировать свои первые офферы" />
            <Com2 img={i11} h2="Задаете вопросы нашим специалистам" />
            <Com2 img={i11} h2="Зарабатываете деньги" />
          </div>
        </div>

        <div className="mb-20">
          <div className="text-[40px] md:text-[80px] font-bold text-center leading-tight">
            <h1 className="text-[#00FFFF]">Какие плюсы быть</h1>
            <h1>на обученние:</h1>
          </div>
          <div className="flex flex-col text-start gap-10 mt-10 px-4 lg:p-[0_200px]">
            <Com3>Лучший на рынке обучающий материал по арбитражу от экспертов</Com3>
            <Com3>Доступ в нашу партнерскую программу где ставки на товары выше на 100%. Ставка если вы не были на обучение Италия-20$ Ставка если вы были на обучение и имеете куколд Италия-40$</Com3>
            <Com3>Доступ ко всем платным инстурментам на 1-2 месяца (Трекер, Автозалив, Антидетект браузер) (Стоимость 500$ в месяц) Стоимость для участников курса 0$ (1-2 месяца)</Com3>
            <Com3>Возможность попасть в нашу команду, так как по этому материалу мы обучаем своих сотрудников</Com3>
          </div>
          <button className="bg-gradient-to-t from-[#03FFFF] to-white m-auto text-black text-[24px] md:text-[32px] font-bold w-full max-w-[656px] h-[80px] md:h-[100px] rounded-[22px] flex items-center justify-center mt-20">Принять участие</button>
        </div>

        <div className="mt-20 mb-20">
          <div className="text-[40px] md:text-[80px] font-bold text-center leading-tight">
            <h1>Истории наших</h1>
            <h1 className="text-[#00FFFF]">учеников</h1>
          </div>
          <div className="flex flex-wrap gap-5 md:ml-0 ml-2 mt-10">
            <Com4 img={i12} h1="Семкив" />
            <Com4 img={i13} h1="Юсупов" />
            <Com4 img={i14} h1="Арсений" />
            <Com4 img={i15} h1="Лерка" />
            <Com4 img={i16} h1="Серега" />
            <Com4 img={i17} h1="Саня Тай" />
          </div>
        </div>

        <div className="px-4">
          <div className="text-[40px] md:text-[80px] font-bold flex flex-wrap gap-3 justify-center mb-10 text-center uppercase">
            <h1 className="text-[#00FFFF]">Спикеры</h1>
            <h1>курса:</h1>
          </div>
          <div className="flex flex-col md:ml-0 ml-10 md:flex-row md:gap-0 gap-70 lg:justify-between">
            <div>
              <img className="md:w-fit w-[500px] md:ml-0 ml-3" src={i18} alt="" />
              <div className="absolute lg:top-[11200px] md:top-[12800px] top-[12970px] lg:left-45 md:left-5 left-5">
                <Com5 h1="Евгений" p="В арбитраже с 2019 года, был тимлидом в 2-х крупных командах" p2="Cовладелец Crazy Profits Agency" p3="Создатель паблика «Жёлтый веб»" />
              </div>
            </div>
            <div>
              <img className="md:w-fit w-[500px] md:ml-0 ml-[-30px]" src={i19} alt=""/>
              <div className="absolute lg:top-[11200px] md:top-[12800px] top-[13570px] lg:left-210 md:left-116 left-5">
                <Com5 h1="Даниил" p="Разработчик с 15 годами стажа, в арбитражес 2019 года" p2="Cовладелец Crazy Profits Agency" p3="Создатель паблика «Жёлтый веб»" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-40 lg:mt-90 md:mt-[360px] mt-[270px] px-4">
          <div className="text-[40px] md:text-[80px] font-bold gap-3 justify-center text-center leading-tight">
            <h1 className="text-[#00FFFF]">Ответы</h1>
            <h1>на вопросы</h1>
          </div>
          <div className="w-full bg-[#020617] py-5 px-0 md:px-4">
            <div className="max-w-[800px] m-auto space-y-2">
              {[
                {
                  q: "Я никогда не занимался ни маркетингом, ни трафиком. У меня получится?",
                  a: "Конечно! Наша программа построена от простого к сложному, поэтому даже новичок сможет освоить профессию с нуля."
                },
                {
                  q: "Как проходит процесс обучения? Возможно ли совмещать с основной работой?",
                  a: "В процессе курса вы будете получать доступ к видеоурокам и сможете изучать их в удобное для вас время."
                },
                {
                  q: "Имеет ли смысл идти на живой тариф, или там не будет дополнительной информации?",
                  a: "На живом тарифе вы получите полную обратную связь от действующих специалистов нашей компании, и попадете в чат с единомышленниками которыми сможете делиться опытом, создавать команды и зарабатывать деньги вместе."
                },
                {
                  q: "У меня есть проблемы с оплатой",
                  a: "Напиши нашему менеджеру в Telegram, мы подберем удобный способ оплаты или рассрочку."
                }
              ].map((item, index) => (
                <Accordion key={index} sx={accordionStyle}>
                  <AccordionSummary
                    expandIcon={<CustomExpandIcon />}
                    sx={{
                      flexDirection: 'row-reverse',
                      '& .MuiAccordionSummary-expandIconWrapper': {
                        marginRight: { xs: '10px', md: '20px' },
                      },
                      '& .MuiAccordionSummary-content': {
                        marginLeft: '0px',
                      },
                    }}
                  >
                    <Typography className="text-cyan-400 text-[18px] md:text-[22px] font-bold leading-tight">
                      {item.q}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails className="pl-[40px] md:pl-[60px]">
                    <Typography className="text-gray-300 text-[14px] md:text-[16px] leading-relaxed">
                      {item.a}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </div>
          </div>
          <button className="bg-gradient-to-t from-[#03FFFF] to-white m-auto text-black text-[24px] md:text-[32px] font-bold w-full max-w-[656px] h-[80px] md:h-[100px] rounded-[22px] flex items-center justify-center mt-10">
            Принять участие
          </button>
        </div>
      </div>
    </div>
  )
}