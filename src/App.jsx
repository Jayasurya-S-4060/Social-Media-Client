import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Messages from "./pages/Messages";
import ChatBox from "./pages/ChatBox";
import Connections from "./pages/Connections";
import Feed from "./pages/Feed";
import Profile from "./pages/profile";
import Discover from "./pages/Discover";
import CreatePost from "./pages/CreatePost";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />}>
          <Route path="feed" element={<Feed />} />
          <Route path="massages" element={<Messages />} />
          <Route path="massages/:userId" element={<ChatBox />} />
          <Route path="connections" element={<Connections />} />
          <Route path="profile" element={<Profile />} />
          <Route path="discover" element={<Discover />} />
          <Route path="create-post" element={<CreatePost />} />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
