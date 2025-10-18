import {  Routes, Route } from "react-router-dom";
import { HomePage } from "./Pages/HomePage"
import { AddTask } from "./Pages/Task/AddTask";
import './App.css'

function App() {
  

  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/add' element={<AddTask/>} />
      </Routes>
    </>
  )
}

export default App
