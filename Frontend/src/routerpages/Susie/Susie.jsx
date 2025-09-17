import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "../../components/Susie-components/ProtectedRoute.jsx";
import Login from "../../pages/LogIn.jsx";
import '../Susie/Susie.css'
import Home from "../../pages/Home.jsx";
import SignUp from "../../pages/SignUp.jsx";
import CreateHoroscopeProfile from '../../pages/CreateHoroscopeProfile.jsx';
import LogOut from "../../pages/LogOut.jsx";
import EditProfile from "../../pages/EditProfile.jsx";
import CarouselOnePage from '../../pages/CarouselOnePage.jsx';
import CarouselTwoPage from "../../pages/CarouselTwoPage.jsx";
import ParticleBackground from "../../components/ParticleBackground.jsx";


function Susie() {
  return (
    <>
      <ParticleBackground />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Home" element={<Home />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/create-horoscope-profile" element={<CreateHoroscopeProfile />} /> {/* 注册这个路径 */}
            <Route path="/login" element={<Login />} />
            <Route path="/logout" element={<LogOut />} />
            <Route path="/carousel-one" element={<CarouselOnePage />} />
            <Route path="/carousel-two" element={<CarouselTwoPage />} />
            <Route element={<ProtectedRoute />}>
            <Route path="/edit-profile" element={<EditProfile />} />
            </Route>
          </Routes>
      </div>
    </>
    
  );
}

export default Susie;