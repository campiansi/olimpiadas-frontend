import React, { createContext, useContext, useState, useCallback } from "react";
import ModalGlobal from "../components/ui/ModalGlobal";

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [modalState, setModalState] = useState({
    isOpen: false,
    title: "",
    content: null,
    size: "md"
  });

  const openModal = ({ title, content, size = "md" }) => {
    setModalState({ isOpen: true, title, content, size });
  };

  const closeModal = () => {
    setModalState({ ...modalState, isOpen: false });
  };

  return (
    <ModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      {/* Renderizado seguro: pasamos propiedades individuales, NO el objeto completo */}
      <ModalGlobal
        isOpen={modalState.isOpen}
        title={modalState.title}
        size={modalState.size}
        onClose={closeModal}
      >
        {modalState.content}
      </ModalGlobal>
    </ModalContext.Provider>
  );
};

export const useModal = () => useContext(ModalContext);