import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Logistics from "./pages/Logistics.jsx";
import Packhouse from "./pages/Packhouse.jsx";
import Canteen from "./pages/Canteen.jsx";
import Clinic from "./pages/Clinic.jsx";
import Quality from "./pages/Quality.jsx";
import Production from "./pages/Production.jsx";
import Admin from "./pages/Admin.jsx";
import IT from "./pages/IT.jsx";
import Estate from "./pages/Estate.jsx";
import RND from "./pages/Rnd.jsx";
import OrderHistory from "./pages/OrderHistory.jsx"; // ✅ fixed import

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/logistics" element={<Logistics />} />
        <Route path="/packhouse" element={<Packhouse />} />
        <Route path="/canteen" element={<Canteen />} />
        <Route path="/clinic" element={<Clinic />} />
        <Route path="/quality" element={<Quality />} />
        <Route path="/production" element={<Production />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/it" element={<IT />} />
        <Route path="/estate" element={<Estate />} />
        <Route path="/rnd" element={<RND />} />
        <Route path="/order-history" element={<OrderHistory />} />
      </Routes>
    </>
  );
}
