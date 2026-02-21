import React, { useState } from "react";
import scss from "./Create.module.scss";
import { useContent } from "../../context/MainContext";
import { IoMdClose } from "react-icons/io";

const Create = () => {
  const { addContent, piece, setPiece } = useContent();
  // const [title, setTitle] = useState("");
  const [img, setImg] = useState("");
  const handleClick = () => {
    const newContent = {
      // title: title,
      img: img,
      id: Date.now(),
    };
    addContent(newContent);
    // setTitle("");
    setImg("");
  };
  function iks() {
    const content = document.querySelector("#create_content");
    content.style.display = "none";
  }
  return (
    <div>
      {" "}
      <div className="create">
        <div id="create_content" className={scss.create_content}>
          <div className={scss.create_header}>
            <h2>Создание публикации</h2>
            <button onClick={iks} className={scss.iks}>
              <IoMdClose size={30} color="white" />
            </button>
          </div>
          <div className={scss.create}>
            {/* <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="Photo tittle"
            /> */}

            <input
              value={img}
              onChange={(e) => setImg(e.target.value)}
              type="text"
              placeholder="URL image"
            />
            <button
              onClick={() => {
                // addProfil({ ...addContent });
                handleClick();
                setPiece(piece + 1);
              }}
            >
              создать
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Create;
