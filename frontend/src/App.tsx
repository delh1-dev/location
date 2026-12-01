import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import CarsPage from "./pages/CarsPage";
import Header from "./components/Header";
import CreateCarPage from "./pages/CreateCarPage";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/voitures/:id" element={<CarsPage />} />
        <Route path="/createCar" element={<CreateCarPage />} />
      </Routes>
      <footer></footer>
    </>
  );
}

export default App;
