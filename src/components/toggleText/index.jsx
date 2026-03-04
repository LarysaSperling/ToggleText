import { useRef, useState } from "react";
import styles from "./styles.module.css";

export default function ToggleText() {
  const textRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);
  const [durationMs, setDurationMs] = useState(500); 

  const toggleText = () => {
    const el = textRef.current;
    if (!el) return;

    el.style.transitionDuration = `${durationMs}ms`;

    if (isOpen) {
     
      el.style.maxHeight = "0px";
      setIsOpen(false);
    } else {
      
      el.style.maxHeight = el.scrollHeight + "px";
      setIsOpen(true);
    }
  };

  const handleDurationChange = (e) => {
    const value = Number(e.target.value);

    const safe = Number.isFinite(value) && value >= 0 ? value : 0;
    setDurationMs(safe);

    if (textRef.current) {
      textRef.current.style.transitionDuration = `${safe}ms`;
    }
  };

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Скрытие и отображение текста с анимацией
      </h2>

      <div className={styles.controls}>
        <button className={styles.btn} onClick={toggleText}>
          {isOpen ? "Скрыть текст" : "Показать текст"}
        </button>

        <label className={styles.label}>
          Длительность (мс):
          <input
            className={styles.input}
            type="number"
            value={durationMs}
            min="0"
            onChange={handleDurationChange}
          />
        </label>
      </div>

      <div ref={textRef} className={styles.textBox}>
        <p>
          Это текст, который будет плавно скрываться и показываться. Можно менять
          длительность анимации в миллисекундах и смотреть, как меняется скорость.
        </p>
         <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quo incidunt dolorum 
          placeat dicta aut a magni, quas dignissimos accusamus praesentium voluptatibus 
          alias nostrum nesciunt maxime temporibus unde hic omnis itaque.
        </p>
         <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quo incidunt dolorum 
          placeat dicta aut a magni, quas dignissimos accusamus praesentium voluptatibus 
          alias nostrum nesciunt maxime temporibus unde hic omnis itaque.
        </p>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quo incidunt dolorum 
          placeat dicta aut a magni, quas dignissimos accusamus praesentium voluptatibus 
          alias nostrum nesciunt maxime temporibus unde hic omnis itaque.
        </p>
      </div>
    </div>
  );
}