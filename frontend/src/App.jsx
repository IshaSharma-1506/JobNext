import { BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./components/pages/Home";
import Login from "./components/pages/Login";
import Signup from "./components/pages/Signup";
import {Toaster} from "react-hot-toast";
import Jobs from "./components/pages/Jobs";
import Browse from "./components/Browse";
import ViewProfile from "./components/ViewProfile";
import JobDescription from "./components/jobDescription";
function App() {
  return (
    <BrowserRouter>
    <Toaster position="bottom-right" reverseOrder={false}/>
     <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/Login" element={<Login />}/>
      <Route path="/Signup" element={<Signup />}/>
      <Route path="/jobs" element={<Jobs />}/>
      <Route path="/description/:id" element={<JobDescription />}/>
      <Route path="/browse" element={<Browse />}/>
      <Route path="/viewprofile" element={<ViewProfile />}/>
     </Routes>
    </BrowserRouter>
  );
}

export default App;
