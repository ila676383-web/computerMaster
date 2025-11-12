import React, { useEffect, useState } from "react";
import Header from "./components/Header/Header";
import SectionHero from "./components/SectionHero/SectionHero";
import SectionService from "./components/SectionService/SectionService";
import SectionAbout from "./components/SectionAbout/SectionAbout";
import SectionContacts from "./components/SectionContacts/SectionContacts";
import Footer from "./components/Footer/Footer";
import Modal from "./components/Modal/Modal";
import ButtonMove from "./components/ButtonMove/ButtonMove";

const App = () => {
  const [isOpenModal, setIsOpenModal] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsOpenModal(true);
    }, 10000);
  }, []);

  return (
    <>
      <Header setIsOpenModal={setIsOpenModal} />
      <main>
        <SectionHero />
        <SectionService />
        <SectionAbout />
        <SectionContacts />
      </main>
      {isOpenModal && <Modal setIsOpenModal={setIsOpenModal} />}

      <Footer />
      <ButtonMove setIsOpenModal={setIsOpenModal} />
    </>
  );
};

export default App;
