// // cities photos
import cairo from "../citiesPhotos/cairo.jpg";
import darkcairo from "../citiesPhotos/cairodark.jpg";
import dubai from "../citiesPhotos/dubia.jpg";
import darkdubai from "../citiesPhotos/dubiadark.jpg";
import riyadh from "../citiesPhotos/riyadh.jpg";
import darkriyadh from "../citiesPhotos/riyadhdark.jpg";
import london from "../citiesPhotos/london.jpg";
import darklondon from "../citiesPhotos/londondark.jpg";
import paris from "../citiesPhotos/paris.jpg";
import darkparis from "../citiesPhotos/parisdark.jpg";
import newyork from "../citiesPhotos/newyork.jpg";
import darknewyork from "../citiesPhotos/newyorkdark.jpg";
import moscow from "../citiesPhotos/moscow.jpg";
import darkmoscow from "../citiesPhotos/moscowdark.jpg";
import madrid from "../citiesPhotos/madrid.jpg";
import darkmadrid from "../citiesPhotos/madriddark.jpg";
import tokyo from "../citiesPhotos/tokyo.jpg";
import darktokyo from "../citiesPhotos/darktokyo.jpg";
import Beijing from "../citiesPhotos/Beijing.jpg";
import darkBeijing from "../citiesPhotos/darkBeijing.jpg";
import berlin from "../citiesPhotos/berlin.jpg";
import darkberlin from "../citiesPhotos/darkberlin.jpg";
import kiev from "../citiesPhotos/kiev.jpg";
import darkkiev from "../citiesPhotos/darkkiev.jpg";
import ankara from "../citiesPhotos/ankara.jpg";
import darkankara from "../citiesPhotos/darkankara.jpg";
import tehran from "../citiesPhotos/tehran.jpg";
import darktehran from "../citiesPhotos/darktehran.jpg";
import roma from "../citiesPhotos/roma.jpg";
import darkroma from "../citiesPhotos/darkroma.jpg";
import sydney from "../citiesPhotos/Sydney.jpg";
import darksydney from "../citiesPhotos/darkSydney.jpg";
import amsterdam from "../citiesPhotos/Amsterdam.jpg";
import darkamsterdam from "../citiesPhotos/darkAmsterdam.jpg";
import mexicocity from "../citiesPhotos/MexicoCity.jpg";
import darkmexicocity from "../citiesPhotos/darkMexicoCity.jpg";
import delhi from "../citiesPhotos/Delhi.jpg";
import darkdelhi from "../citiesPhotos/darkDelhi.jpg";
import kualalumpur from "../citiesPhotos/KualaLumpur.jpg";
import darkkualalumpur from "../citiesPhotos/darkKualaLumpur.jpg";
import riodejaneiro from "../citiesPhotos/riodejaneiro.jpg";
import darkriodejaneiro from "../citiesPhotos/darkriodejaneiro.jpg";
import capetown from "../citiesPhotos/capetown.jpg";
import darkcapetown from "../citiesPhotos/darkcapetown.jpg";
import rabat from "../citiesPhotos/rabat.jpg";
import darkrabat from "../citiesPhotos/darkrabat.jpg";
import doha from "../citiesPhotos/doha.jpg";
import darkdoha from "../citiesPhotos/darkdoha.jpg";

import { createContext, useContext, useState } from "react";
import { useIsday } from "./isdayornightcontext";

const rendercityimage = createContext();

export default function RenderCityImageProvider({ children }) {
  // know if day or not
  const { isday } = useIsday();

  //   render city image by time
  const [rendercityimages, setrendercityimages] = useState({
    cairo: isday ? cairo : darkcairo,
    dubai: isday ? dubai : darkdubai,
    riyadh: isday ? riyadh : darkriyadh,
    london: isday ? london : darklondon,
    paris: isday ? paris : darkparis,
    newyork: isday ? newyork : darknewyork,
    moscow: isday ? moscow : darkmoscow,
    madrid: isday ? madrid : darkmadrid,
    tokyo: isday ? tokyo : darktokyo,
    Beijing: isday ? Beijing : darkBeijing,
    berlin: isday ? berlin : darkberlin,
    kiev: isday ? kiev : darkkiev,
    ankara: isday ? ankara : darkankara,
    tehran: isday ? tehran : darktehran,
    roma: isday ? roma : darkroma,
    sydney: isday ? sydney : darksydney,
    amsterdam: isday ? amsterdam : darkamsterdam,
    mexicocity: isday ? mexicocity : darkmexicocity,
    delhi: isday ? delhi : darkdelhi,
    kualalumpur: isday ? kualalumpur : darkkualalumpur,
    riodejaneiro: isday ? riodejaneiro : darkriodejaneiro,
    capetown: isday ? capetown : darkcapetown,
    rabat: isday ? rabat : darkrabat,
    doha: isday ? doha : darkdoha,
  });
  return (
    <rendercityimage.Provider value={{ rendercityimages, setrendercityimages }}>
      {children}
    </rendercityimage.Provider>
  );
}

export const useRendercitybackground = () => {
  return useContext(rendercityimage);
};
