import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Diplomas from "./pages/Diplomas";
import DiplomaDetail from "./pages/DiplomaDetail";
import ModuleDetail from "./pages/ModuleDetail";
import Register from "./pages/Register";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/diplomas" element={<Diplomas />} />
                <Route path="/diplomas/:diplomaId" element={<DiplomaDetail />} />
                <Route path="/diplomas/:diplomaId/:moduleId" element={<ModuleDetail />} />
                <Route path="/register" element={<Register />} />
            </Routes>

            <Footer />
        </BrowserRouter>
    );
}

export default App;
