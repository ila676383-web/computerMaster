import React from "react";
import s from './sectionContacts.module.css'
const SectionContacts = () => {
  return (
    <section className={s.contact}>
      <div className={s.container}>
        <h2>Контакты</h2>
        <p>
          Телефон: <a href="tel:+79991234567">+7 (999) 123-45-67</a>
          <br />
          Telegram:{" "}
          <a href="https://t.me/yourtelegram" target="_blank">
            @yourtelegram
          </a>
          <br />
          Email: <a href="mailto:pcmaster@example.com">pcmaster@example.com</a>
        </p>
      </div>
    </section>
  );
};

export default SectionContacts;
