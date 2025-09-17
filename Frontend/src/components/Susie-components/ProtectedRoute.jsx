import React, { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

const ProtectedRoute = () => {
  const { user } = useAuth(); // 从 AuthContext 中拿到用户信息
  const location = useLocation();
  const [showAlert, setShowAlert] = useState(false);
  const [redirect, setRedirect] = useState(false);

  useEffect(() => {
    if (!user) {
      setShowAlert(true);
      setTimeout(() => {
        setShowAlert(false);
        setRedirect(true);
      }, 2000);
    }
  }, [user]);

  if (!user) {
    if (redirect) {
      return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return (
      <div>
        {showAlert && <div className="alert">⚠️ You are not logged in. Please log in first！</div>}
      </div>
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;
