import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Header from "./components/header/Header";
import Sidebar from "./components/sidebar/Sidebar";
import "./App.css"

function App() {
  return (
    <>
    <Header/>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path={"/"} element={<Home />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default App;
