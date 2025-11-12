import s from "./buttonMove.module.css";
import arrow from "./arrow.svg";
import cart from "./cart.svg";

const ButtonMove = ({ setIsOpenModal }) => {
  const isUpper = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={s.btnMove}>
      <button onClick={isUpper}>
        <img className={`${s.image} ${s.arrowUp}`} src={arrow} />
      </button>
      <button
        onClick={() => {
          setIsOpenModal(true);
        }}
      >
        <img className={s.image} src={cart} />
      </button>
    </div>
  );
};

export default ButtonMove;
