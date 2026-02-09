import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from "react-router";
import { io } from 'socket.io-client';
import useAuthUser from './hooks/useAuthUser';
import LoginPage from './pages/LoginPage';
import OnboardingPage from './pages/OnboardingPage';
import { Toaster } from "react-hot-toast";
import Loader from "./components/Loader.jsx";

const socket = io('https://pingme-server-tye0.onrender.com');

const App = () => {
  const { authUser, isLoading } = useAuthUser();
  const isAuthenticated = Boolean(authUser);
  const isOnboarded = authUser?.isOnboarded;

  // Socket Connection
  useEffect(() => {
    socket.on('connect', () => {
      console.log('Connected to server.');
      if (isAuthenticated) {
        socket.emit("userOnline", authUser?._id);
      }
    });
    return () => {
      socket.off('connect', () => {
        console.log('Disconneted from server!');
      });
    }
  }, [authUser?._id, isAuthenticated]);

  if (isLoading) return <Loader />;

  return (
    <div>
      {/* Routes Setup */}
      <Routes>
        <Route path='/' element={isAuthenticated ? (
          isOnboarded ? (
            <h1>HomePage</h1>
          ) : (
            <Navigate to="/onboarding" />
          )
        ) : (
          <Navigate to="/login" />
        )} />
        <Route path='/login' element={isAuthenticated ? (
          isOnboarded ? (
            <Navigate to="/" />
          ) : (
            <Navigate to="/onboarding" />
          )
        ) : (
          <LoginPage />
        )} />
        <Route path='/register' element={<h1>Register Page</h1>} />
        <Route path='/notifications' element={<h1>Notifications Page</h1>} />
        <Route path='/chat' element={<h1>Chat Page</h1>} />
        <Route path='/onboarding' element={isAuthenticated ? (
          isOnboarded ? (
            <Navigate to='/' />
          ) : (
            <OnboardingPage />
          )
        ) : (
          <Navigate to="/login" />
        )} />
      </Routes>
      {/* Toaster */}
      <Toaster
        position="top-center"
        reverseOrder={false} 
      />
    </div>
  )
}

export default App;