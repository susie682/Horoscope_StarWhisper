import React, { use, useContext, useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import  { useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
    console.log("🔍 ProtectedRoute 组件被渲染了！");
  const { token } = useAuth(); // 从 AuthContext 中获取 token
  const location = useLocation();
  const [showAlert, setShowAlert] = useState(false);
  const [redirect, setRedirect] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      setShowAlert(true);
      setTimeout(() => {
        setShowAlert(false);
        setRedirect(true); // 🔹 2 秒后触发跳转
      }, 2000);
    }
  }, [localStorage.getItem('token')]);
  if (!localStorage.getItem('token')) {
    console.log("🔍 ProtectedRoute 里的 token:",   localStorage.getItem('token'));

    if (redirect) {
      return <Navigate to="/logIn" state={{ from: location }} replace />;
    }

    return (
      <div>
        {showAlert && (
          <div className="alert">
            {/* 警告图标 */}
            <svg
              className="alert-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M1 21h22L12 2 1 21zm12-2h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
            </svg>
            {/* 文本 */}
            <span className="alert-text">Please log in first!</span>
          </div>
        )}
      </div>
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;