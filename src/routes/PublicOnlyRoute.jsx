import { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ROLE_HOME_ROUTES } from "../constants/roles";

// Keeps already logged-in users away from Login / Sign Up.
// Authentication is checked once on entry so the pages' own post-login /
// post-registration navigation is not interrupted when `login()` updates the user.
export function PublicOnlyRoute() {
  const { user, isAuthenticated } = useAuth();
  const [wasAuthenticated] = useState(isAuthenticated);

  if (wasAuthenticated) {
    return <Navigate to={ROLE_HOME_ROUTES[user?.role] ?? "/"} replace />;
  }

  return <Outlet />;
}
