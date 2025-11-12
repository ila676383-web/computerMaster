import React from "react";
import s from "./sectionHero.module.css";

const SectionHero = () => {
  return (
    <section className={s.hero}>
      <div className={s.container}>
        <h2>Выезд на дом и офис</h2>
        <p>Ремонт, настройка, диагностика, установка Windows и программ.</p>
        <a href="tel:+79991234567" className={s.btn}>
          Позвонить мастеру
        </a>
      </div>
    </section>
  );
};

export default SectionHero;
