import React, { useState } from "react";
import s from "./sectionService.module.css";

const SectionService = () => {
  const [listElement, setListElement] = useState([
    "Установка Windows и драйверов",
    "Удаление вирусов",
    "Настройка интернета и Wi-Fi",
    "Сборка и апгрейд ПК",
    "Ремонт ноутбуков",
    "Ремонт системных блоков",
  ]);

  return (
    <section className={s.services}>
      <div className={s.container}>
        <h2>Услуги</h2>
        <ul className={s.serviceList}>
          {listElement.map((list) => (
            <li key={list}>{list}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default SectionService;
