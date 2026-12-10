import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import CarsPage from "./pages/CarsPage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ReservationsPage from "./pages/ReservationsPage";
import EditReservationsPage from "./pages/EditReservationsPage";
import LoginPage from "./pages/LoginPage";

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
        <Route path="/login" element={<LoginPage />} />
      </Routes>
      <Footer></Footer>
    </>
  );
}

export default App;
