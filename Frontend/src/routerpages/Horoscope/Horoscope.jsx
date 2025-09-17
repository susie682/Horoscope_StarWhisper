import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../../components/ProtectedRoute";
import { useEffect } from "react";

import HoroscopeBox from "../../pages/HoroscopeBox";

function Horoscope() {
  useEffect(() => {
    console.log("✅ HoroscopePage loaded");
  }, []);
  return (
    <div style={{ position: "relative", zIndex: 1 }}>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/horoscope" element={<HoroscopeBox />} />
          </Route>
        </Routes>
      </div>
  );
}

export default Horoscope;


