import { Link, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import CarsPage from "./pages/CarsPage";
import Header from "./components/Header";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/voitures/:id" element={<CarsPage />} />
      </Routes>
      <footer></footer>
    </>
  );
}

export default App;
