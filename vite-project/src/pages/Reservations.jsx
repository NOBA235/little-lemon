import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ReservationForm from "../components/ReservationForm";

const Reservations = () => {
  return (
    <div className="reservations-page">
      <Header />
      <main className="reservation-main">
        <ReservationForm />
      </main>
      <Footer />
    </div>
  );
};

export default Reservations;
