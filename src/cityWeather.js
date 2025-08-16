// mui
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";

// icons
import CloudIcon from "@mui/icons-material/Cloud";
import AirIcon from "@mui/icons-material/Air";
import WaterIcon from "@mui/icons-material/Water";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";

import { useState, useEffect } from "react";
import "./cityWeather.css";
// context
import { useIsday } from "./reducers/isdayornightcontext";
// redux
import { useSelector, useDispatch } from "react-redux";
import { thungweatherrequest } from "./weatherapislice";
export default function CityWeather() {
  // dispatch
  const dispatch = useDispatch();

  // connect redux to this component (city name)
  const namecity = useSelector((state) => {
    return state.Weatherrequest.nameofcity;
  });
  // connect redux to this component (is load)
  const isprogress = useSelector((state) => {
    return state.Weatherrequest.isload;
  });
  // connect redux to this component (weather data)
  const weatherresponse = useSelector((state) => {
    return state.Weatherrequest.weather;
  });

  useEffect(() => {
    dispatch(thungweatherrequest({ lat: "30.03", log: "31.23" }));
  }, []);

  //    know day or night in different location depend on lat an log
  const { isday } = useIsday();
  //current date
  const [currentdate, setcurrentdate] = useState("");
  //    avilable width
  const [screenwidth, setscreenwidth] = useState(window.innerWidth);
  function handleResize() {
    setscreenwidth(window.innerWidth);
  }
  window.addEventListener("resize", handleResize);
  // handel get time
  useEffect(() => {
    const date = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    });
    setcurrentdate(date);
  }, []);
  console.log(weatherresponse);
  return (
    <div>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",

          flexWrap: "wrap",
          "& > :not(style)": {
            m: 1,
            width: screenwidth > 750 ? 600 : 450,
            height: 430,
          },
        }}
      >
        <Container
          maxWidth="lg"
          style={{
            background: "transparent",
            boxShadow: isday ? "0px 0px 15px #000" : "0px 0px 15px  #fff",

            borderRadius: "10px",
          }}
        >
          {/* city name and date */}
          <div id="name_time">
            <Typography
              variant="h5"
              style={{ color: "#fff", textShadow: "2px 2px  #000" }}
            >
              {currentdate}
            </Typography>
            <Typography
              variant="h4"
              style={{
                textTransform: "uppercase",
                color: "#fff",
                textShadow: `
  1px 1px 1px #8e44ad,
  1px 2px 1px #8e44ad,
  1px 3px 1px #8e44ad,
  1px 4px 1px #8e44ad,
  1px 5px 1px #8e44ad,
  1px 6px 1px #8e44ad,
  1px 7px 1px #8e44ad,
  1px 8px 1px #8e44ad,
  1px 9px 1px #8e44ad,
  1px 10px 1px #8e44ad,
  1px 18px 6px rgba(0,0,0,0.4),
  1px 22px 10px rgba(0,0,0,0.2),
  1px 25px 35px rgba(0,0,0,0.2),
  1px 30px 60px rgba(0,0,0,0.4)
`,
                fontWeight: "bold",
                letterSpacing: "3px",
              }}
            >
              {namecity}
            </Typography>
          </div>

          {/* tem and icons */}
          <div
            id="temp_icons"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              height: "80%",
            }}
          >
            <div id="cloudIcon" style={{ width: "50%", height: "100%" }}>
              <CloudIcon style={{ color: "fff", fontSize: "200px" }} />
            </div>
            <div
              id="weathertem_icon"
              style={{
                height: "100%",
                width: "50%",
                padding: "5px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-evenly",
                gap: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                }}
              >
                {/* todo icon from api */}

                <img
                  src={`https://openweathermap.org/img/wn/${weatherresponse.iconid}@2x.png`}
                />

                {!isprogress ? (
                  <Typography
                    variant="h1"
                    style={{
                      color: "#fff",
                      textShadow: `
  1px 1px 1px #2980b9,
  1px 2px 1px #2980b9,
  1px 3px 1px #2980b9,
  1px 4px 1px #2980b9, 
  1px 5px 1px #2980b9,
  1px 6px 1px #2980b9,
  1px 7px 1px #2980b9,
  1px 8px 1px #2980b9,
  1px 9px 1px #2980b9,
  1px 10px 1px #2980b9,
  1px 18px 6px rgba(0,0,0,0.4),
  1px 22px 10px rgba(0,0,0,0.2),
  1px 25px 35px rgba(0,0,0,0.2),
  1px 30px 60px rgba(0,0,0,0.4)
`,

                      fontWeight: "bold",
                      letterSpacing: "3px",
                    }}
                  >
                    {weatherresponse.temp}
                  </Typography>
                ) : (
                  <CircularProgress />
                )}
              </div>
              {/* min and max */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  gap: "20px",
                  position: "relative",
                  bottom: "25px",
                }}
              >
                <Typography
                  style={{
                    textTransform: "uppercase",
                    color: "#fff",
                    fontWeight: "bold",
                    letterSpacing: "2px",
                    textShadow: `
  1px 1px 1px #8e44ad,
  1px 2px 1px #8e44ad,
  1px 3px 1px #8e44ad,
  1px 4px 1px #8e44ad,
  1px 5px 1px #8e44ad,
  1px 6px 1px #8e44ad,  
  1px 18px 6px rgba(0,0,0,0.4),
  1px 22px 10px rgba(0,0,0,0.2),
  1px 25px 35px rgba(0,0,0,0.2),
  1px 30px 60px rgba(0,0,0,0.4)
`,
                  }}
                  variant="h5"
                >
                  max:{weatherresponse.max_temp}
                </Typography>
                <Typography
                  style={{
                    textTransform: "uppercase",
                    color: "#fff",
                    fontWeight: "bold",
                    letterSpacing: "2px",
                    textShadow: `
  1px 1px 1px #8e44ad,
  1px 2px 1px #8e44ad,
  1px 3px 1px #8e44ad,
  1px 4px 1px #8e44ad,
  1px 5px 1px #8e44ad,
  1px 6px 1px #8e44ad,  
  1px 18px 6px rgba(0,0,0,0.4),
  1px 22px 10px rgba(0,0,0,0.2),
  1px 25px 35px rgba(0,0,0,0.2),
  1px 30px 60px rgba(0,0,0,0.4)
`,
                  }}
                  variant="h5"
                >
                  min:{weatherresponse.min_temp}
                </Typography>
              </div>

              {/* weather description*/}
              <div
                id="max_min"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  margin: "0px",
                  position: "relative",
                  bottom: "30px",
                }}
              >
                <Typography
                  style={{
                    alignSelf: "flex-end",
                    color: "#fff",
                    textTransform: "uppercase",
                    textShadow: "3px 2px 1px #000",
                  }}
                  variant="h4"
                >
                  {weatherresponse.weatherdescription}
                </Typography>
              </div>
              {/* visability and humidity and wind speed */}
              <div
                id="visability_humidity"
                style={{
                  height: "25%",
                  width: "165%",
                  position: "relative",
                  right: "120px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {/* wind speed  */}
                <div
                  style={{
                    width: "40%",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="h5"
                    style={{
                      color: "#fff",
                      fontWeight: "bold",
                      letterSpacing: "2px",
                      textShadow: `
  1px 1px 1px #8e44ad,
  1px 2px 1px #8e44ad,
  1px 3px 1px #8e44ad,
  1px 4px 1px #8e44ad,
  1px 5px 1px #8e44ad,
  1px 6px 1px #8e44ad,  
  1px 18px 6px rgba(0,0,0,0.4),
  1px 22px 10px rgba(0,0,0,0.2),
  1px 25px 35px rgba(0,0,0,0.2),
  1px 30px 60px rgba(0,0,0,0.4)
`,
                    }}
                  >
                    {weatherresponse.windSpeed} km/h
                  </Typography>
                  <AirIcon style={{ color: "#fff", fontSize: "28px" }} />
                </div>
                {/* visability and humidity */}
                <div style={{ width: "60%" }}>
                  <Typography
                    variant="h6"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      fontWeight: "bold",
                      color: "#07ae4fff",
                      letterSpacing: "2px",
                      margin: "5px",
                      textShadow: "2px 2px #000",
                    }}
                  >
                    humidity{" "}
                    <span style={{ color: "#fff" }}>
                      {weatherresponse.humidity}{" "}
                    </span>
                    % <WaterIcon style={{ color: "#fff" }} />
                  </Typography>
                  <Typography
                    variant="h6"
                    style={{
                      gap: "5px",
                      fontWeight: "bold",
                      color: "#07ae4fff",
                      textShadow: "2px 2px #000",
                      letterSpacing: "2px",
                      padding: "5px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "5px",
                      }}
                    >
                      visibility{" "}
                      <span style={{ color: "#fff" }}>
                        {weatherresponse.visibility}
                      </span>{" "}
                      m
                      <RemoveRedEyeIcon style={{ color: "#fff" }} />
                    </div>
                    {weatherresponse.visibility <= 1000
                      ? " (poor) fog"
                      : weatherresponse.visibility > 1000 &&
                        weatherresponse.visibility <= 5000
                      ? " (moderate) light mist"
                      : weatherresponse.visibility > 5000 &&
                        weatherresponse.visibility <= 10000
                      ? " (good) mild pollution"
                      : " (vray clear)dry air"}
                  </Typography>
                </div>
              </div>
              {/* ===visability and humidity and wind speed=== */}
            </div>
          </div>
        </Container>
      </Box>
    </div>
  );
}
