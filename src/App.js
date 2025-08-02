import "./App.css";
import { useRoutes } from "react-router-dom";
import routes from "./routes/routes";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";

function App() {
  const router = useRoutes(routes);

  return (
    <>
        {window.location.pathname !== "/login" &&
        window.location.pathname !== "/p-admin" &&
        window.location.pathname !== "/p-admin/capmaing" &&
        window.location.pathname !== "/p-admin/articles" &&
        window.location.pathname !== "/p-admin/users" &&
        window.location.pathname !== "/p-admin/tickets" ? (
          <Navbar />
        ) : null}
        {router}
        {window.location.pathname !== "/login" &&
        window.location.pathname !== "/p-admin" &&
        window.location.pathname !== "/p-admin/capmaing" &&
        window.location.pathname !== "/p-admin/articles" &&
        window.location.pathname !== "/p-admin/users" &&
        window.location.pathname !== "/p-admin/tickets" ? (
          <Footer />
        ) : null}
    </>
  );
}

export default App;
