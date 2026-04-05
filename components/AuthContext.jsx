import React, { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // REGISTER
  const register = (email, phone, username, password) => {
    const newUser = {
      email,
      phone,
      username,
      password,
    };

    setUser(newUser);
    console.log("REGISTERED USER:", newUser);
  };

  // LOGIN
  const login = (username, password) => {
    const loggedUser = {
      username,
      password,
    };

    setUser(loggedUser);
    console.log("LOGGED IN:", loggedUser);
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// custom hook
export const useAuth = () => {
  return useContext(AuthContext);
};