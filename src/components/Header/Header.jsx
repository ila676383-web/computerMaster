import React from "react";
import s from "./header.module.css";
const Header = ({ setIsOpenModal }) => {
  return (
    <header className={s.header}>
      <div className={`${s.container} ${s.headerInner}`}>
        <h1 onClick={() => setIsOpenModal(true)} className={s.title}>
          Ремонт компьютеров в Екатеринбурге
        </h1>
        <a href="tel:+79991234567" className={s.phone}>
          +7 (999) 123-45-67
        </a>
      </div>
    </header>
  );
};

export default Header;
