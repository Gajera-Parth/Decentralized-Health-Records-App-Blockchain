import "./App.css";
import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import BookingPage from "./Pages/BookingPage/BookingPage";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
        <Route path="/booking" element={<BookingPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
