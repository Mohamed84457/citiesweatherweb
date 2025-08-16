// mui
import Typography from "@mui/material/Typography";
// components
import CityNavHeader from "./cityNavHeader";
import CityWeather from "./cityWeather";
// context
import { useBackground } from "./reducers/backgroundimagecontext";
// redux
import { useSelector } from "react-redux";
export default function Container() {
  // connect reducer to this component
  const cityname=useSelector((state)=>{
    return state.Weatherrequest.details;
  })
  // background image
  const { backgroundimage, setbackgroundimage } = useBackground();
  return (
    <div
      style={{
        height: "100vh",
        backgroundImage: `url(${backgroundimage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <CityNavHeader />
      <Typography
        variant="h4"
        style={{
          textAlign: "center",
          color: "white",

          fontWeight: "bold",
          textShadow: `
    1px 1px 1px #919191,
    1px 2px 1px #919191,
    1px 3px 1px #919191,
    1px 4px 1px #919191,
    1px 5px 1px #919191,
    1px 6px 1px #919191,
    1px 7px 1px #919191,
    1px 8px 1px #919191,
    1px 9px 1px #919191,
    1px 10px 1px #919191,
    1px 18px 6px rgba(0,0,0,0.4),
    1px 22px 10px rgba(0,0,0,0.2),
    1px 25px 35px rgba(0,0,0,0.2),
    1px 30px 60px rgba(0,0,0,0.4)
  `,
          textTransform: "uppercase",
          letterSpacing: "3px",
        }}
      >
        {cityname}
      </Typography>
      <CityWeather />
    </div>
  );
}
