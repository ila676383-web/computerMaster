import React from "react";
import s from './sectionAbout.module.css'

const SectionAbout = () => {
  return (
    <section className={s.about}>
      <div className={s.container}>
        <h2>О мастере</h2>
        <p>
          Работаю с 2014 года. Быстро, аккуратно, с гарантией. Выезд по всему
          Екатеринбургу. Консультации бесплатно.
        </p>
      </div>
    </section>
  );
};

export default SectionAbout;
