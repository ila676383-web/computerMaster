import React from "react";
import s from './footer.module.css'

const Footer = () => {
  return (
    <footer className={s.footer}>
      <div className={s.container}>
        <p>© 2025 Мастер по ремонту компьютеров, Екатеринбург</p>
      </div>
    </footer>
  );
};

export default Footer;
