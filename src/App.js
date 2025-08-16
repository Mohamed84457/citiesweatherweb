import "./App.css";
// components
import Container from "./Container";
// providers
import Backgroundprovider from "./reducers/backgroundimagecontext";
import RenderCityImageProvider from "./reducers/rendercitydayornight";
import Isdayornightprovider from "./reducers/isdayornightcontext";
function App() {
  return (
    <Isdayornightprovider>
        <RenderCityImageProvider>
          <Backgroundprovider>
            <div className="App">
              <Container />
            </div>
          </Backgroundprovider>
        </RenderCityImageProvider>
    </Isdayornightprovider>
  );
}

export default App;
