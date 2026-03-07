import React from 'react'
import logo from "../public/7.svg";
import logo1 from "../public/ozon1-min 1.png";
import logo2 from "../public/capabilities-1 1.png";
import logo3 from "../public/835d5061eb5f8c9aae795557283e1e3dd8604ae1.png";
import './App.css'

const App = () => {
  return (
   
    <div style={{ padding:"20px 80px"}}>

    
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        
        <img src={logo} width={"160px"} />

        <div style={{display:"flex", gap:"40px"}}>
          <p>О нас</p>
          <p>Возможности</p>
          <p>Тарифы</p>
        </div>

        <div style={{display:"flex", gap:"20px", alignItems:"center"}}>
          <p>Вход</p>
          <button style={{
            background:"#22a6b3",
            color:"white",
            border:"none",
            padding:"10px 20px",
            borderRadius:"20px"
          }}>
            Зарегистрироваться
          </button>
        </div>

      </div>


   

      <div style={{
        display:"flex",
        alignItems:"center",
        justifyContent:"space-between",
        marginTop:"80px"
      }}>

        <div style={{width:"500px"}}>

          <h1 style={{fontSize:"48px", lineHeight:"60px"}}>
            <span style={{color:"#1abc9c"}}>Внутренняя аналитика</span> <br/>
            и <span style={{color:"#2d7ef7"}}>финансовый учёт</span> для бизнеса <br/>
            на маркетплейсах
          </h1>

          <p style={{color:"#6b7280", marginTop:"20px"}}>
            Увеличивай прибыль, автоматизируй рутину и экономь время
            на сборе и анализе отчётов
          </p>


          

          <div style={{
            marginTop:"30px",
            background:"linear-gradient(90deg,#1abc9c,#3498db)",
            padding:"25px",
            borderRadius:"15px",
            width:"420px"
          }}>

            <p style={{color:"white"}}>
              Начните свой 3-дневный пробный период
            </p>

            <div style={{display:"flex", marginTop:"10px"}}>

              <input
                type="text"
                placeholder="Введите ваш email"
                style={{
                  flex:1,
                  padding:"10px",
                  borderRadius:"20px",
                  border:"none"
                }}
              />

              <button style={{
                marginLeft:"10px",
                background:"white",
                border:"none",
                padding:"10px 20px",
                borderRadius:"20px"
              }}>
                Попробовать
              </button>

            </div>

          </div>

        </div>


    

        <div>
          <img src={logo1} width={"400px"} />
        </div>
      </div>






    <div className="featuresSection">

      <div className="statsBox">

        <div className="statItem">
          <h1>777</h1>
          <p>
            Увеличивай прибыль, автоматизируй
            рутину и экономь время на сборе
            и анализе отчётов
          </p>
        </div>

        <div className="statItem">
          <h1>5</h1>
          <p>
            Увеличивай прибыль, автоматизируй
            рутину и экономь время на сборе
            и анализе отчётов
          </p>
        </div>

        <div className="statItem">
          <h1>100 000</h1>
          <p>
            Увеличивай прибыль, автоматизируй
            рутину и экономь время на сборе
            и анализе отчётов
          </p>
        </div>

      </div>


      <h2 className="title">Возможности сервиса</h2>


      {/* Tabs */}
      <div className="tabs">

        <button className="tab active">Финансовая аналитика</button>
        <button className="tab">Товарная аналитика</button>
        <button className="tab">Аналитика внутренней рекламы</button>
        <button className="tab">Статистика</button>
        <button className="tab">Инструменты</button>

      </div>



      <div className="content">

        <div className="leftContent">

          <h3>Инструменты для финансовой аналитики</h3>

          <ul>
            <li>Отчёт о прибылях и убытках (P&L)</li>
            <li>Отчёт о движении денежных средств (ДДС)</li>
            <li>Журнал операций</li>
            <li>Сводка продаж</li>
            <li>Учёт самовыкупов</li>
          </ul>

          <button className="tryBtn">
            Попробовать бесплатно
          </button>

        </div>


        <div className="rightContent">
          <img src={logo2} alt="table"/>
        </div>

      </div>

    </div>




<div style={{padding:"80px 80px", background:"#f1f5f9"}}>

<h2 style={{
  fontSize:"36px",
  marginBottom:"20px"
}}>
Собираем единые отчёты по всем <br/>
вашим магазинам
</h2>

<p style={{color:"#6b7280", marginBottom:"40px"}}>
С Mpassistant вы сможете:
</p>


<div style={{
  display:"flex",
  justifyContent:"space-between",
  alignItems:"center"
}}>

<div style={{display:"flex", flexDirection:"column", gap:"20px"}}>

<div style={{
  background:"#e2e8f0",
  padding:"20px",
  borderRadius:"12px",
  width:"420px"
}}>
✔ Сможете видеть прибыль по всем магазинам
и маркетплейсам в одном месте
</div>


<div style={{
  background:"#e2e8f0",
  padding:"20px",
  borderRadius:"12px",
  width:"420px"
}}>
✔ Не потратите время на сбор данных
из нескольких кабинетов или маркетплейсов
</div>


<div style={{
  background:"#e2e8f0",
  padding:"20px",
  borderRadius:"12px",
  width:"420px"
}}>
✔ Добавите любое количество магазинов
</div>

</div>


<div style={{
  position:"relative",
  width:"400px",
  height:"300px"
}}>

<div style={{
  position:"absolute",
  top:"120px",
  left:"150px",
  background:"white",
  padding:"10px 20px",
  borderRadius:"12px",
  boxShadow:"0 5px 20px rgba(0,0,0,0.1)"
}}>
<img src={logo} width="120px"/>
</div>


<div style={{
  position:"absolute",
  top:"0",
  left:"170px",
  background:"#22c1c3",
  padding:"20px",
  borderRadius:"12px",
  color:"white"
}}>
WB
</div>



<div style={{
  position:"absolute",
  top:"130px",
  left:"0",
  background:"#22c1c3",
  padding:"20px",
  borderRadius:"12px",
  color:"white"
}}>
OZON
</div>



<div style={{
  position:"absolute",
  top:"130px",
  right:"0",
  background:"#22c1c3",
  padding:"20px",
  borderRadius:"12px",
  color:"white"
}}>
OZON
</div>


<div style={{
  position:"absolute",
  bottom:"0",
  left:"170px",
  background:"#22c1c3",
  padding:"20px",
  borderRadius:"12px",
  color:"white"
}}> 
WB
</div>

</div>

</div>

</div>









<div className="whySection">

  <h2 className="whyTitle">Почему выбирают Mpassistant</h2>

  <div className="whyGrid">

    <div className="whyCard">
      <h3>Точность данных</h3>
      <p>
        Данные в отчётах сервиса полностью совпадает с данными ваших магазинов
        на маркетплейсах.
      </p>
    </div>

    <div className="whyCard">
      <h3>Большой функционал</h3>
      <p>
        Полный набор инструментов для внутренней аналитики
        для Wildberries и Ozon. Более 10 полезных отчётов.
      </p>
    </div>

    <div className="whyCard">
      <h3>Лёгкость освоения</h3>
      <p>
        Наши отчёты просты и удобны. Все отчёты имеют подробные
        инструкции и видео.
      </p>
    </div>

    <div className="whyCard">
      <h3>Подходит всем</h3>
      <p>
        Mpassistant создан селлерами для селлеров.
        Подойдёт как для новичков так и для опытных.
      </p>
    </div>

    <div className="whyCard">
      <h3>Конфиденциальность</h3>
      <p>
        Ваша конфиденциальность для нас самый главный приоритет.
        Все данные надёжно сохранены.
      </p>
    </div>

    <div className="whyCard">
      <h3>Служба заботы</h3>
      <p>
        Наша служба поддержки готова решить
        практически любые вопросы 24/7.
      </p>
    </div>

  </div>


  <div className="trialBox">

    <div className="trialLeft">
      <h2>Попробуйте бесплатно</h2>

      <p>
        3-дневный пробный период с неограниченным доступом
        ко всем возможностям
      </p>

      <div className="trialInput">
        <input type="email" placeholder="Введите ваш email"/>
        <button>Попробовать</button>
      </div>
    </div>

    <img src={logo3} className="trialImg"/>

  </div>

</div>










<div className="pricingSection">

<h2 className="pricingTitle">Выберите тариф</h2>

<div className="pricingTabs">
<button className="active">1 месяц</button>
<button>3 месяца</button>
<button>6 месяцев</button>
<button>12 месяцев</button>
</div>


<div className="pricingCards">

<div className="priceCard">
<h3>Стартовый</h3>
<h2>4 990 ₽</h2>

<button className="btnMain">Попробовать</button>
<button className="btnBorder">Подробнее</button>
</div>


<div className="priceCard highlight">
<span className="discount">−10%</span>

<h3>Стартовый +</h3>
<p className="oldPrice">4 491 ₽ / мес</p>
<h2>13 473 ₽</h2>

<button className="btnMain">Попробовать</button>
<button className="btnBorder">Подробнее</button>
</div>


<div className="priceCard highlight2">
<span className="discount">−15%</span>

<h3>Профи</h3>
<p className="oldPrice">4 241 ₽ / мес</p>
<h2>25 446 ₽</h2>

<button className="btnMain">Попробовать</button>
<button className="btnBorder">Подробнее</button>
</div>

</div>


{/* Banner */}

<div className="beginnerBanner">

<div>
<h3>Начинающим селлерам с выручкой</h3>
<p>до 200 000 ₽ / мес</p>

<h2 className="free">Бесплатно</h2>

<button className="btnMain">Попробовать</button>
<button className="btnBorder">Подробнее</button>
</div>

</div>


{/* Reviews */}

<h2 className="reviewTitle">Отзывы</h2>

<div className="reviews">

<div className="reviewCard">
<p>
Изначально нашёл сервис в поиске Яндекса, когда искал
калькулятор юнит-экономики товара. Калькулятор полностью
устроил и решил пользоваться самим сайтом.
</p>

<span className="reviewAuthor">— Алексей</span>
</div>


<div className="reviewCard">
<p>
Функционал сервиса полностью устраивает. Хочется ещё
автобиддер по ставкам в рекламных компаниях и цены
вам не будет!
</p>

<span className="reviewAuthor">— Владислав</span>
</div>

</div>

</div>  



    </div>
  )
}

export default App
