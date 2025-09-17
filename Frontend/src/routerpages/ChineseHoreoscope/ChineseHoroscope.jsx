import { Routes, Route } from "react-router-dom";
import Zhouyi from "../../pages/Zhouyi"; // ✅ 确保 Zhouyi 正确导入
// import ParticleBackground from "./components/ParticleBackground";
import ProtectedRoute from "../../components/ProtectedRoute";
import { AuthProvider } from "../../context/AuthContext";

function ChineseHoroscope() {
  return (
    // <AuthProvider>

  <div style={{ position: "relative", zIndex: 1 }}>
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route path="/Zhouyi" element={<Zhouyi />} />
        </Route>
    </Routes>
  </div>
      // </AuthProvider>
      
  );
}

export default ChineseHoroscope;