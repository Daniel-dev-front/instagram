import React, { useEffect } from "react";
import { useContent } from "../../context/MainContext";
import scss from "./Content.module.scss";
import { AiTwotoneDelete } from "react-icons/ai";

const Content = () => {
  const { content, readContent, deleteContent, setPiece, piece } = useContent();

  useEffect(() => {
    readContent();
  }, []);
  return (
    <div>
      <div className="content">
        <div className={scss.pubs}>
          {content.map((item, idx) => (
            <div className={scss.pub_card} key={idx}>
              <img src={item.img} alt="" />
              {/* <div className={scss.name_pub}>
              <h4> {item.title} </h4>
            </div> */}
              <button
                className={scss.delete}
                onClick={() => {
                  deleteContent(item.id);
                  setPiece(piece > 0 ? piece - 1 : 0);
                }}
              >
                <AiTwotoneDelete size={15} color="white" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Content;
