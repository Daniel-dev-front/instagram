import React from "react";
import scss from "./Header.module.scss";
import { NavLink } from "react-router-dom";
import logo from "../../image/instaLogo.png";
import { useContent } from "../../context/MainContext";
import { FaCamera } from "react-icons/fa";
import { MdGridOn } from "react-icons/md";
import Content from "../../pages/content/Content";

const Header = () => {
  const { piece } = useContent();
  return (
    <div>
      <div className={scss.nav_left}>
        <ul>
          <NavLink className={scss.nav} to="/">
            <li>Профиль</li>
          </NavLink>
          <NavLink className={scss.nav} to="/create">
            <li>Создать</li>
          </NavLink>
        </ul>
      </div>
      <div className="content">
        <div className={scss.menu_text}>
          <div className={scss.cam}>
            <FaCamera className={scss.camera} size={60} color="white" />
            <img src={logo} alt="" />
          </div>
          <div className={scss.profil_name}>
            <h4>d.duishenbekov</h4>
            <div className={scss.info}>
              <div className={scss.publ}>
                <h4>{piece}</h4>
                <p>публикаций</p>
              </div>
              <div className={scss.sebc}>
                <h4> 192</h4>
                <p> подписчиков</p>
              </div>
              <div className={scss.following}>
                <h4>558</h4>
                <p> подписок</p>
              </div>
            </div>
            <p>Даниел</p>
          </div>
        </div>
      </div>
      <div className="content">
        <button className={scss.pub}>
          <MdGridOn size={30} color="white" />
          <span className={scss.line}></span>
        </button>
        <div className={scss.line_hor}></div>
      </div>
    </div>
  );
};

export default Header;
