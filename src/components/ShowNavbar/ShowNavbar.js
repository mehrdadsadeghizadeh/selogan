import Navbar from "../navbar/Navbar";

export default function ShowNavbar() {
  return window.location.pathname !== "/login" &&
    window.location.pathname !== "/p-admin" &&
    window.location.pathname !== "/p-admin/capmaing" &&
    window.location.pathname !== "/p-admin/articles" &&
    window.location.pathname !== "/p-admin/users" &&
    window.location.pathname !== "/p-admin/tickets" ? (
    <Navbar />
  ) : null;
}
