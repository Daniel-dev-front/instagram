import React from "react";
import Header from "./components/header/Header";
import MainRoutes from "./routes/MainRoutes";
import Content from "./pages/content/Content";
const App = () => {
  return (
    <div>
      <Header />
      <MainRoutes />
    </div>
  );
};

export default App;
