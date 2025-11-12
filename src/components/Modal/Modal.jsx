import React, { useEffect, useState, useRef } from "react";
import s from "./modal.module.css";
import { IMaskInput } from "react-imask";

const Modal = ({ setIsOpenModal }) => {
  const ref = useRef(null);
  const inputRef = useRef(null);
  const [nameValue, setNameValue] = useState("");
  const [phoneValue, setPhoneValue] = useState("");
  const [btnSend, setBtnSend] = useState(true);

  useEffect(() => {
    const nameLength = nameValue.trim().length;

    if (nameLength > 0 && nameLength < 20 && phoneValue > 10) {
      setBtnSend(false); // активна
    } else {
      setBtnSend(true); // заблокирована
    }
  }, [nameValue, phoneValue]);

  return (
    <div
      className={s.modal}
      onClick={() => {
        setIsOpenModal(false);
      }}
    >
      <div
        className={s.modalWindow}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <h1>Оставьте заявку</h1>
        {/* ФОРМА  */}
        <form
          className={s.form}
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <input
            id="nameInput"
            type="text"
            placeholder="Ваше имя"
            onChange={(e) => {
              setNameValue(e.target.value);
            }}
          />
          <IMaskInput
            mask="+{7} (000) 000-00-00"
            unmask={true} // true|false|'typed'
            ref={ref}
            inputRef={inputRef}
            onAccept={(value) => setPhoneValue(value)}
            placeholder="+7 (900) 000-00-00"
          />

          <button disabled={btnSend}>Отправить</button>
        </form>
        <button className={s.btnClose} onClick={() => setIsOpenModal(false)}>
          X
        </button>
      </div>
    </div>
  );
};

export default Modal;
