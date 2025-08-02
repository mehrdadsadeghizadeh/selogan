import Footer from "../footer/Footer";
export default function ShowFooter() {
  return window.location.pathname !== "/login" &&
    window.location.pathname !== "/p-admin" &&
    window.location.pathname !== "/p-admin/capmaing" &&
    window.location.pathname !== "/p-admin/articles" &&
    window.location.pathname !== "/p-admin/users" &&
    window.location.pathname !== "/p-admin/tickets" ? (
    <Footer />
  ) : null;
}
