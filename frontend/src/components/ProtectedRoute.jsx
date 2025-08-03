import React from 'react';
import { Navigate } from 'react-router-dom';
import { getCurrentUser } from '../data/mockData';

const ProtectedRoute = ({ children, allowedTypes = null }) => {
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedTypes && !allowedTypes.includes(user.tipo)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;