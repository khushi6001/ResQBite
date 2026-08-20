import { Route, Router } from "react-router-dom";
import { Routes } from "react-router-dom";
import { Home } from "./assets/Component/Screen/Home";
import { Header } from "./assets/Component/Screen/Header";
import { FindFood } from "./assets/Component/Screen/FindFood";
import { DonateFood } from "./assets/Component/Screen/DonateFood";
import { About_us } from "./assets/Component/Screen/About_us";
import { Conatct_us } from "./assets/Component/Screen/Contact_us";
import { Notfound } from "./assets/Component/Screen/Errpage";
import { NGOs } from "./assets/Component/Screen/NGO";
function App()
{
  return(
    <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/FindFood" element={<FindFood/>}/>
      <Route path="/DonateFood" element={<DonateFood/>}/>
      <Route path="/About_us" element={<About_us/>}/>
      <Route path="/NGOs" element={< NGOs/>}/>
      <Route path="/Contact_us" element={<Conatct_us/>}/>
      <Route path="*" element={<Notfound/>} />
    </Routes>
    </>
  )
}
export default App;








