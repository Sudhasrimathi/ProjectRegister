import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./components/Register.jsx";

function App() {
  

  return (
   <Router>
    <Routes>
      <Route  path="/" element={<Register/>}>

      </Route>
    </Routes>
   </Router>
  )
}

export default App
