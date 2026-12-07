
import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import EditTask from "./pages/EditTask";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/edit" element={<EditTask />} />
    </Routes>
  );
}

export default App;
