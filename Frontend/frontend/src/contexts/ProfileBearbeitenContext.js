import { createContext } from "react";

const ProfileBearbeitenContext = createContext();

export default ProfileBearbeitenContext;

export const ProfileBearbeitenContextProvider = ({ children }) => {
  return (
    <ProfileBearbeitenContext.Provider>
      {children}
    </ProfileBearbeitenContext.Provider>
  );
};
