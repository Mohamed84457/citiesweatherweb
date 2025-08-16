import { createContext, useContext, useState } from "react";
import { useRendercitybackground } from "./rendercitydayornight";

const backgroundcontext = createContext();

export default function Backgroundprovider({ children }) {
  const {rendercityimages}=useRendercitybackground();
  const [backgroundimage, setbackgroundimage] = useState(rendercityimages.cairo);
  return (
    <backgroundcontext.Provider value={{ backgroundimage, setbackgroundimage }}>
      {children}
    </backgroundcontext.Provider>
  );
}

export const useBackground = () => {
  return useContext(backgroundcontext);
};
