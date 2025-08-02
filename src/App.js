import "./App.css";
import { useRoutes } from "react-router-dom";
import routes from "./routes/routes";
import ShowNavbar from "./components/ShowNavbar/ShowNavbar";
import ShowFooter from "./components/ShowFooter/ShowFooter";
function App() {
  const router = useRoutes(routes);

  return (
    <>
       <ShowNavbar />
        {router}
       <ShowFooter />
    </>
  );
}

export default App;
