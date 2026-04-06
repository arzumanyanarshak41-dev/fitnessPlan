import styles from './App.module.css';
import { useSelector } from 'react-redux';
import { dataSelector } from '../store/dataSlice/dataSlice';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { dataAPI } from '../store/dataSlice/dataAPI';
import { Header } from '../Components/Header/Header';
import { useState } from 'react';
import { setPurchased } from '../store/purchasedSlice/purchasedSlice';
import { CastomAlert } from "../Components/CastomAlert/CastomAlert";
import img from "../../public/img.png";
import { purchasedSelector } from '../store/purchasedSlice/purchasedSlice';

function App() {
  const purchased = useSelector(purchasedSelector);
  const data = useSelector(dataSelector);
  const dispatch = useDispatch();
  const [active, setActive] = useState(null);
  const [checked, setChecked] = useState(false);
  const [openAlert, setOpenAlert] = useState(false);
  const alertMessage = !checked
    ? "Пожалуйста, согласитесь с офертой и политикой конфиденциальности, чтобы продолжить покупку."
    : `Вы купили тариф ${active?.period} за ${active?.price} ₽. ${active?.text}`;
  useEffect(() => {
    dispatch(dataAPI());
  }, [dispatch]);
  console.log(data);
  const bestTarif = data?.find(item => item.is_best);
  function discount(a, b) {
    return Math.ceil((a - b) / a * 100);
  }
  useEffect(() => {
    if (bestTarif && active === null) {
      setActive(bestTarif);
    }
  }, [bestTarif, active]);
  function buy() {
    setOpenAlert(true);
    if (checked) {
      dispatch(setPurchased(true));
    }
  }
  if (!data || data.length === 0 || !bestTarif) {
    return <div>Loading...</div>;
  }
  return (
    <div className={styles.app}>
      {openAlert && (
        <CastomAlert
          message={alertMessage}
          onClose={() => setOpenAlert(false)}
        />
      )}
      <Header />
      <h1>Выбери подходящий для себя <span>тариф</span></h1>
      <section className={styles.wrapper}>
        <img src={img} alt="fitness" />
        <div className={styles.tarifInfo}>
          <div
            onClick={() => setActive(bestTarif)}
            className={`${styles.best} ${active?.id === bestTarif?.id && active?.period === bestTarif?.period ? styles.active : ''}`}
          >
            <span className={styles.badge}>{discount(bestTarif.full_price, bestTarif.price)}%</span>
            <span className={styles.hit}>хит!</span>

            <div className={styles.left}>
              <p className={styles.label}>{bestTarif.period}</p>
              <div className={styles.priceBox}>
                <h2 className={styles.price}>{bestTarif.price} ₽ </h2>
                <h4 className={styles.oldPrice}>{bestTarif.full_price} ₽</h4>
              </div>
            </div>
            <div className={styles.right}>
              <p>{bestTarif.text}</p>
            </div>
          </div>
          <div className={styles.tarifs}>
            {data.filter(el => el.period != bestTarif.period).map((item, ind) => {
              return (
                <div
                  key={item.id}
                  onClick={() => setActive(item)}
                  className={`${styles.plan} ${active?.id === item.id && active?.period === item?.period ? styles.active : ''}`}
                >
                  <span className={styles.badge}>{discount(item.full_price, item.price)}%</span>
                  <div className={styles.left}>
                    <p className={styles.label}>{item.period}</p>
                    <div className={styles.priceBox}>
                      <h2 className={styles.price}>{item.price} ₽ </h2>
                      <h4 className={styles.oldPrice}>{item.full_price} ₽</h4>
                    </div>
                  </div>
                  <div className={styles.right}>
                    <p>{item.text}</p>
                  </div>
                </div>
              );

            })}
          </div>
          <h4 className={styles.attention}>
            <svg width="30" height="34" viewBox="0 0 24 26" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10.8775 16.6437C10.8869 17.2578 11.3885 17.75 12.0025 17.75C12.6166 17.75 13.1181 17.2531 13.1275 16.6437L13.5025 6.5375C13.526 6.15313 13.3853 5.77813 13.1135 5.4875C12.8228 5.17813 12.4197 5 12.0025 5C11.5853 5 11.1822 5.17813 10.8916 5.4875C10.6197 5.77813 10.4791 6.15313 10.5025 6.5375L10.8775 16.6437Z" fill="#FDB056" />
              <path d="M12 23C12.8284 23 13.5 22.3284 13.5 21.5C13.5 20.6716 12.8284 20 12 20C11.1716 20 10.5 20.6716 10.5 21.5C10.5 22.3284 11.1716 23 12 23Z" fill="#FDB056" />
            </svg> Следуя плану на 3 месяца и более, люди получают в 2 раза лучший результат, чем за 1 месяц
          </h4>
          <div className={styles.checker} >
            <input type="checkbox" name="agree" id="agree" onChange={(e) => setChecked(e.target.checked)} />

            <label htmlFor="agree">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                {!checked ?
                  <>
                    <path d="M29.0909 0H2.90911C1.30541 0 0 1.30466 0 2.90911V29.0909C0 30.6953 1.30541 32.0001 2.90911 32.0001H29.0909C30.6946 32.0001 32.0001 30.6954 32.0001 29.0909V2.90911C32 1.30466 30.6946 0 29.0909 0ZM30.5455 29.0909C30.5455 29.8928 29.8934 30.5455 29.0909 30.5455H2.90911C2.10655 30.5455 1.45459 29.8928 1.45459 29.0909V2.90911C1.45459 2.1073 2.10661 1.45459 2.90911 1.45459H29.0909C29.8935 1.45459 30.5455 2.1073 30.5455 2.90911V29.0909Z" fill="#606566" />
                  </>
                  :
                  <>
                    <path d="M29.0909 0H2.90911C1.30541 0 0 1.30466 0 2.90911V29.0909C0 30.6953 1.30541 32.0001 2.90911 32.0001H29.0909C30.6946 32.0001 32.0001 30.6954 32.0001 29.0909V2.90911C32 1.30466 30.6946 0 29.0909 0ZM30.5455 29.0909C30.5455 29.8928 29.8934 30.5455 29.0909 30.5455H2.90911C2.10655 30.5455 1.45459 29.8928 1.45459 29.0909V2.90911C1.45459 2.1073 2.10661 1.45459 2.90911 1.45459H29.0909C29.8935 1.45459 30.5455 2.1073 30.5455 2.90911V29.0909Z" fill="#606566" />
                    <path d="M25.2852 9.29688C25.3589 9.21835 25.4799 9.20441 25.5693 9.25977L25.6055 9.28809C25.6959 9.37367 25.7004 9.51782 25.6143 9.60938L13.251 22.7002C13.2071 22.7466 13.148 22.7724 13.0859 22.7725H13.084C13.0351 22.7718 12.9891 22.7552 12.9512 22.7275L12.916 22.6963L6.37109 15.4238C6.2873 15.3307 6.29484 15.1871 6.3877 15.1035C6.4802 15.0203 6.62371 15.0253 6.71094 15.1211L12.7266 21.8057L13.0898 22.209L13.4619 21.8145L25.2842 9.29785L25.2852 9.29688Z" fill="#424748" stroke="#FDB056" />
                  </>
                }

              </svg>
              <p> Я согласен с офертой рекуррентных платежей и Политикой конфиденциальности</p> </label>
          </div>
          <button onClick={buy}>Купить</button>
          <p className={styles.saleInfo}>Нажимая кнопку «Купить», Пользователь соглашается на разовое списание денежных средств для получения пожизненного доступа к приложению. Пользователь соглашается, что данные кредитной/дебетовой карты будут сохранены для осуществления покупок дополнительных услуг сервиса в случае желания пользователя.</p>
        </div>
      </section >
      <footer>
        <h3>гарантия возврата 30 дней</h3>
        <p>Мы уверены, что наш план сработает для тебя и ты увидишь видимые результаты уже через 4 недели! Мы даже готовы полностью вернуть твои деньги в течение 30 дней с момента покупки, если ты не получишь видимых результатов.</p>
      </footer>
    </div >
  )
}

export default App
