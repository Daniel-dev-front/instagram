import React, { createContext, useContext, useEffect, useState } from "react";

const contentContext = createContext();
export const useContent = () => useContext(contentContext);
const MainContext = ({ children }) => {
  const [content, setContent] = useState([]);
  // const [profil, setProfil] = useState([]);
  // const [piece, setPiece] = useState(0);
  const [piece, setPiece] = useState(() => {
    const saved = localStorage.getItem("piece");
    return saved ? JSON.parse(saved) : 0;
  });
  useEffect(() => {
    localStorage.setItem("piece", JSON.stringify(piece));
  }, [piece]);

  function addContent(newContent) {
    let data = JSON.parse(localStorage.getItem("content")) || [];
    data.push(newContent);
    localStorage.setItem("content", JSON.stringify(data));
    readContent();
  }
  function readContent() {
    let data = JSON.parse(localStorage.getItem("content")) || [];
    setContent(data);
  }
  function deleteContent(id) {
    let data = JSON.parse(localStorage.getItem("content")) || [];
    data = data.filter((item) => item.id !== id);
    localStorage.setItem("content", JSON.stringify(data));
    readContent();
  }
  // function addProfil(newProfil) {
  //   let data = JSON.parse(localStorage.getItem("profil")) || [];
  //   data.push(newProfil);
  //   localStorage.setItem("profil", JSON.stringify(data));
  //   readProfil();
  // }
  // function readProfil() {
  //   let data = JSON.parse(localStorage.getItem("profil")) || [];
  //   setProfil(data);
  // }
  // function deleteProfil(id) {
  //   let data = JSON.parse(localStorage.getItem("profil")) || [];
  //   data = profil.filter((item) => item.id !== id);
  //   localStorage.setItem("profil", JSON.stringify(data));
  //   readProfil();
  // }
  const values = {
    addContent,
    readContent,
    deleteContent,
    content,
    piece,
    setPiece,
    // addProfil,
    // readProfil,
    // deleteProfil,
    // profil,
  };
  return (
    <contentContext.Provider value={values}>{children}</contentContext.Provider>
  );
};

export default MainContext;
