import { createContext } from "react";
import { useState } from "react";

export const Usercontext=createContext()
export const UserProvider = ({ children }) => {
  const [isuserdetails, setuserdetails] = useState({Name:""});

  return (
    <Usercontext.Provider value={{ isuserdetails, setuserdetails }}>
      {children}
    </Usercontext.Provider>
  );
};

