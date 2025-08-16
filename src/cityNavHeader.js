import { Stack, IconButton, Paper, Box } from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { useRef } from "react";

// context
import { useRendercitybackground } from "./reducers/rendercitydayornight";

import "./cityCard.css";
// components
import CityCard from "./cityCard";
export default function CityNavHeader() {
  // render city images
  const { rendercityimages, setrendercityimages } = useRendercitybackground();
  // day or night

  const items = [
    {
      name: "cairo",
      description: "egypt capital",
      image: rendercityimages.cairo,
      lat: "30.03",
      log: "31.23",
    },
    {
      name: "dubai",
      description: "UAE capital",
      image: rendercityimages.dubai,
      lat: "25.06",
      log: "55.17",
    },
    {
      name: "riyadh",
      description: "saudi capital",
      image: rendercityimages.riyadh,
      lat: "22.75",
      log: "46.20",
    },
    {
      name: "london",
      description: "UK capital",
      image: rendercityimages.london,
      lat: "51.50",
      log: "-0.12",
    },
    {
      name: "paris",
      description: "france capital",
      image: rendercityimages.paris,
      lat: "48.85",
      log: "2.35",
    },
    {
      name: "madrid",
      description: "spanish capital",
      image: rendercityimages.madrid,
      lat: "40.41",
      log: "-3.70",
    },
    {
      name: "new york",
      description: "city in US",
      image: rendercityimages.newyork,
      lat: "40.71",
      log: "-74.00",
    },
    {
      name: "moscow",
      description: "rusia capital",
      image: rendercityimages.moscow,
      lat: "55.75",
      log: "37.617",
    },
    {
      name: "ankara",
      description: "turkey capital",
      image: rendercityimages.ankara,
      lat: "39.92",
      log: "32.86",
    },
    {
      name: "tokyo",
      description: "japan capital",
      image: rendercityimages.tokyo,
      lat: "35.65",
      log: "139.83",
    },
    {
      name: "rome",
      description: "italy capital",
      image: rendercityimages.roma,
      lat: "41.90",
      log: "12.49",
    },
    {
      name: "berlin",
      description: "germany capital",
      image: rendercityimages.berlin,
      lat: "52.52",
      log: "13.41",
    },
    {
      name: "Beijing",
      description: "china capital",
      image: rendercityimages.Beijing,
      lat: "39.90",
      log: "116.39",
    },
    {
      name: "kiev",
      description: "ukraine capital",
      image: rendercityimages.kiev,
      lat: "50.45",
      log: "30.52",
    },
    {
      name: "tehran",
      description: "iran capital",
      image: rendercityimages.tehran,
      lat: "35.72",
      log: "51.38",
    },
    {
      name: "sydney",
      description: "Australia capital",
      image: rendercityimages.sydney,
      lat: "-33.86",
      log: "151.20",
    },
    {
      name: "amsterdam",
      description: "Netherlands capital",
      image: rendercityimages.amsterdam,
      lat: "52.37",
      log: "4.88",
    },
     { name: "mexico city",
      description: "mexico capital",
      image: rendercityimages.mexicocity,
      lat: "19.43",
      log: "-99.13",
    },
     { name: "delhi",
      description: "india capital",
      image: rendercityimages.delhi,
      lat: "28.7",
      log: "77.10",
    },
     { name: "kualalumpur",
      description: "malaysia capital",
      image: rendercityimages.kualalumpur,
      lat: "3.13",
      log: "101.68",
    },
     { name: "rio de janeiro",
      description: "city in brazil",
      image: rendercityimages.riodejaneiro,
      lat: "-22.90",
      log: "-43.17",
    },
     { name: "cape town",
      description: "south africa second capital ",
      image: rendercityimages.capetown,
      lat: "-33.91",
      log: "18.42",
    },
     { name: "rabat",
      description: "morroco capital ",
      image: rendercityimages.rabat,
      lat: "33.96",
      log: "-6.92",
    },
     { name: "doha",
      description: "qatar capital ",
      image: rendercityimages.doha,
      lat: "25.28",
      log: "51.53",
    },
  ];
  const containerRef = useRef(null);

  const scroll = (scrollOffset) => {
    containerRef.current.scrollLeft += scrollOffset;
  };

  return (
    <Box sx={{ position: "relative" }}>
      {/* Left scroll button (hidden when at start) */}
      <IconButton
        sx={{
          position: "absolute",
          left: -20,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 1,
          bgcolor: "background.paper",
          boxShadow: 1,
        }}
        onClick={() => scroll(-200)}
      >
        <ChevronLeft />
      </IconButton>

      {/* Scrollable items */}
      <Stack
        direction="row"
        spacing={2}
        ref={containerRef}
        sx={{
          overflowX: "auto",
          scrollBehavior: "smooth",
          py: 2,
          px: 1,
          "&::-webkit-scrollbar": { display: "none" }, // Hide scrollbar
        }}
      >
        {items.map((item, index) => (
          <Paper key={index} id="cardcitypaper">
            <CityCard
              title={item.name}
              description={item.description}
              image={item.image}
              lat={item.lat}
              log={item.log}
            />
          </Paper>
        ))}
      </Stack>

      {/* Right scroll button (hidden when at end) */}
      <IconButton
        sx={{
          position: "absolute",
          right: -20,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 1,
          bgcolor: "background.paper",
          boxShadow: 1,
        }}
        onClick={() => scroll(200)}
      >
        <ChevronRight />
      </IconButton>
    </Box>
  );
}
