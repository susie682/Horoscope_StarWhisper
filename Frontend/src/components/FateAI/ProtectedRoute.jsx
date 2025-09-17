import React, { useContext, useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import AuthContext from "../../context/AuthContext";

const ProtectedRoute = () => {
  const { token } = useContext(AuthContext);
  const location = useLocation();
  const [showAlert, setShowAlert] = useState(false);
  const [redirect, setRedirect] = useState(false);

  useEffect(() => {
    if (!token) {
      setShowAlert(true);
      setTimeout(() => {
        setShowAlert(false);
        setRedirect(true); 
      }, 2000);
    }
  }, [token]);

  if (!token) {
    console.log("🔍 ProtectedRoute 里的 token:", token);

    if (redirect) {
      return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return (
      <div>
        {showAlert && <div className="alert">⚠️ You haven't login yet, please login</div>}
      </div>
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;