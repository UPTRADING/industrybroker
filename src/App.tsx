import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Landing } from "./pages/Landing";
import { Intake } from "./pages/Intake";
import { Results } from "./pages/Results";
import { Compare } from "./pages/Compare";
import { PlatformDetail } from "./pages/PlatformDetail";
import { Premium } from "./pages/Premium";
import { Dashboard } from "./pages/Dashboard";

export const App = () => (
  <BrowserRouter>
    <div className="app-shell">
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/intake" element={<Intake />} />
        <Route path="/results" element={<Results />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/platform/:id" element={<PlatformDetail />} />
        <Route path="/premium" element={<Premium />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      <Footer />
    </div>
  </BrowserRouter>
);
