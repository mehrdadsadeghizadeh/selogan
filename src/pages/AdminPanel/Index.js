import React, { useRef, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../../components/AdminPanel/Sidebar/Sidebar";
import Topbar from "../../components/AdminPanel/Topbar/Topbar";

import "./index.css";

export default function Index() {
  const [sendRef, setSendRef] = useState();

  const handleChildData = (data) => {
    setSendRef(data)
  };
  return (
    <>
      <Topbar getRef={sendRef} />
      <Sidebar  onDataSend={handleChildData}/>
      <Outlet />
    </>
  );
}
