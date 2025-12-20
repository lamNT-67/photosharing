import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserList from "./components/UserList";
import UserDetail from "./components/UserDetail";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginRegister";
import AddPhoto from "./components/AddPhoto";

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  return (
    <Router>
      <TopBar currentUser={currentUser} setCurrentUser={setCurrentUser} />

      {!currentUser ? (
        <LoginRegister onLogin={setCurrentUser} />
      ) : (
        <div style={{ display: "flex" }}>
          <UserList />
          <Routes>
            <Route path="/users/:userId" element={<UserDetail />} />
            <Route path="/photos/:userId" element={<UserPhotos />} />
            <Route path="*" element={<Navigate to={`/users/${currentUser._id}`} />} />
            <Route path="/add-photo" element={<AddPhoto />} />
          </Routes>
        </div>
      )}
    </Router>
  );
}

export default App;
