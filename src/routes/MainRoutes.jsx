import React from "react";
import Create from "../pages/create/Create";
import Content from "../pages/content/Content";
import { Route, Routes } from "react-router-dom";
const mainRoutes = () => {
  const routes = [
    {
      link: "/create",
      element: <Create />,
    },
    {
      link: "/",
      element: <Content />,
    },
  ];
  return (
    <div>
      <Routes>
        {routes.map((item) => (
          <Route path={item.link} element={item.element} />
        ))}
      </Routes>
    </div>
  );
};

export default mainRoutes;
