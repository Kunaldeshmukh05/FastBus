import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import RegisterUser from "./components/login/registerUser"; 

// 1. Create a distinct Home component for the landing content
function Home() {
  const navigate = useNavigate();
  
  return (
    <>
      <div>welcome to the FASTBUS</div>
      <button onClick={() => navigate('/registerUser')}>Register</button>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* The landing page content will only show at the root "/" path */}
        <Route path="/" element={<Home />} />
        
        {/* The registration content will only show at "/registerUser" */}
        <Route path="/registerUser" element={<RegisterUser />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
