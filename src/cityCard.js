import { CssVarsProvider } from "@mui/joy/styles";
import "./cityCard.css";
import AspectRatio from "@mui/joy/AspectRatio";
import Card from "@mui/joy/Card";
import Typography from "@mui/joy/Typography";
// context
import { useBackground } from "./reducers/backgroundimagecontext";
// redux
import { useDispatch } from "react-redux";
import { changecitydetails, changecityname } from "./weatherapislice";
import { thungweatherrequest } from "./weatherapislice";
export default function CityCard({ title, description, image, lat, log }) {
 
  // connect city name to change it
  const dispatch = useDispatch();

  //background
  const { setbackgroundimage } = useBackground();
  // handel background
  function handelcardclick() {
    setbackgroundimage(image);
    dispatch(changecitydetails({ description }));
    dispatch(changecityname({ title }));
    dispatch(thungweatherrequest({lat,log}))
  }
  return (
    <CssVarsProvider>
      <Card
        id="card"
        variant="outlined"
        onClick={() => {
          handelcardclick();
        }}
      >
        <AspectRatio>
          <div>
            {/* <ImageIcon sx={{ fontSize: "3rem", opacity: 0.2 }} /> */}
            <img src={image} loading="lazy" />
          </div>
        </AspectRatio>
        <div>
          <Typography level="title-md" style={{ textTransform: "uppercase" }}>
            {title}
          </Typography>
        </div>
      </Card>
    </CssVarsProvider>
  );
}
