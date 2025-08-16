import { createContext, useContext, useMemo, useState } from "react";

const isdayornightcontext = createContext();

export default function Isdayornightprovider({ children }) {
  const [isday, setisday] = useState(true);

  useMemo(() => {
    //    know day or night in different location depend on lat an log

    const now = new Date();
    const hours = now.getHours();

    // Calculate sunrise/sunset (simplified)
    // This is a very basic approximation - consider a library for accuracy
    const sunrise = 6 + 0.5 * Math.sin((now.getDay() / 365) * 2 * Math.PI);
    const sunset = 18 + 0.5 * Math.sin((now.getDay() / 365) * 2 * Math.PI);

    setisday(hours >= sunrise && hours < sunset);
  }, []);
  return (
    <isdayornightcontext.Provider value={{ isday, setisday }}>
      {children}
    </isdayornightcontext.Provider>
  );
}

export const useIsday = () => {
  return useContext(isdayornightcontext);
};
