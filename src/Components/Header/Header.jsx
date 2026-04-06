import styles from "./Header.module.css";
import { useSelector } from "react-redux";
import { purchasedSelector } from "../../store/purchasedSlice/purchasedSlice";
import { useEffect, useState } from "react";
import { setPurchased } from "../../store/purchasedSlice/purchasedSlice";
import { useDispatch } from "react-redux";
export const Header = () => {
    const purchased = useSelector(purchasedSelector);
    const [time, setTime] = useState(120);
    const dispatch = useDispatch();
    useEffect(() => {
        if (!purchased) return;

        setTime(5);

        const timerId = setInterval(() => {
            setTime(prev => {
                if (prev <= 1) {
                    clearInterval(timerId);
                    dispatch(setPurchased(false));
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timerId);
    }, [purchased]);

    return (
        <header className={styles.header}>
            {
                !purchased ?
                    <p>Успейте открыть пробную неделю</p> :
                    <div>
                        <p>Тариф закончится через</p>
                        <h2
                            style={{
                                color: time === 0 ? "white" : time <= 30 ? "red" : "#FFBB00",
                            }}
                        >
                            {Math.floor(time / 60)}:{time % 60 < 10 ? "0" : ""}{time % 60}
                        </h2>
                    </div>
            }
        </header>
    );
};