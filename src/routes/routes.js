import Home from "../pages/home/Home";
import Capmaing from "../pages/capmaing/Capmaing";
import CapmaingDetail from "../pages/capmaingDetail/CapmaingDetail";
import Contact from "../pages/contactUs/Contact";
import About from "../pages/aboutUs/About";
import Blog from "../pages/Blog/Blog";
import BlogPost from "../pages/blogpost/BlogPost";
import JoinTheCampaign from "../pages/JoinTheCampaign/JoinTheCampaign";
import Login from "../pages/login/Login";
import MyAccount from "../pages/myaccount/MyAccount";

import AdminPanel from "../pages/AdminPanel/Index";
import PAdminIndex from "../pages/AdminPanel/Index/Index";
import CapmaingAdminPanel from "../pages/AdminPanel/capmaing/Capmaing";
import ArticlesAdminPanel from "../pages/AdminPanel/article/Articles";
import UsersAdminPanel from "../pages/AdminPanel/users/Users";
import TicketsAdminPanel from "../pages/AdminPanel/tickets/Tickets";

const routes = [
  { path: "/", element: <Home /> },
  { path: "/capmaing", element: <Capmaing /> },
  { path: "/capmaing/detail", element: <CapmaingDetail /> },
  { path: "/contact", element: <Contact /> },
  { path: "/about", element: <About /> },
  { path: "/blog", element: <Blog /> },
  { path: "/blogpost", element: <BlogPost /> },
  { path: "/capmaing/joining", element: <JoinTheCampaign /> },
  { path: "/login", element: <Login /> },
  { path: "/myaccount", element: <MyAccount /> },
  {
    path: "/p-admin/*",
    element: (
      // <PAdminPrivate>
      <AdminPanel />
      // </PAdminPrivate>
    ),
    children: [
      { path: "", element: <PAdminIndex /> },
      { path: "capmaing", element: <CapmaingAdminPanel /> },
      { path: "articles", element: <ArticlesAdminPanel /> },
      { path: "users", element: <UsersAdminPanel /> },
      { path: "tickets", element: <TicketsAdminPanel /> },
    ],
  },
];

export default routes;
