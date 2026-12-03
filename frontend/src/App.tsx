import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import CarsPage from "./pages/CarsPage";
import Header from "./components/Header";
import ReservationsPage from "./pages/ReservationsPage";
import EditReservationsPage from "./pages/EditReservationsPage";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/voitures/:id" element={<CarsPage />} />
        <Route path="/reservation/:id" element={<ReservationsPage />} />
        <Route
          path="/reservationPage/:id/edit"
          element={<EditReservationsPage />}
        />
      </Routes>
      <footer></footer>
    </>
  );
}

export default App;
