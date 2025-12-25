import React, { Suspense, useContext, useEffect } from "react";
import Layout from "./layout/Layout";
import Labs from "./page/Labs";
import Login from "./page/Login";
import { Route, Routes, Navigate } from "react-router-dom";
import { Context } from "./hooks/Context";
import LoadingScreen from "./utils/LoadingScreen";

function App() {
  const { token } = useContext(Context);

  useEffect(() => {
    if (!token) {
      localStorage.clear("token");
      localStorage.clear("user");
    }
  }, [token]);

  // if (!token) {
  //   return <Login />;
  // }
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        {token ? (
          <Route path="/*" element={<Layout />} />
        ) : (
          <>
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        )}
      </Routes>
    </Suspense>
  );
}

export default App;
