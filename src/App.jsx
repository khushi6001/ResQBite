import { Routes,Route } from "react-router-dom"
import { Home } from "./assets/Component/portfolio/Home"
import { Skills } from "./assets/Component/portfolio/Skills"
import { Education } from "./assets/Component/portfolio/Education"
import { Projects } from "./assets/Component/portfolio/Projects"
import { Conatct } from "./assets/Component/portfolio/Contact"
import { About } from "./assets/Component/portfolio/About"
import { Header } from "./assets/Component/portfolio/Header"
import { errpage } from "./assets/Component/portfolio/errpage"
function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/Home" element={<Home />}>
        <Route index element={<Home/>}/>
          <Route path="About" element={<About />} />
          <Route path="Skills" element={<Skills />} />
          <Route path="Education" element={<Education />} />
          <Route path="Contact" element={<Conatct />} />
          <Route path="*" element={<errpage />} />
        </Route>

      </Routes>
    </>
  )
}
export default App;






































// import { Route, Router } from "react-router-dom";
// import { Routes } from "react-router-dom";
// import { Home } from "./assets/Component/Screen/Home";
// import { Header } from "./assets/Component/Screen/Header";
// import { FindFood } from "./assets/Component/Screen/FindFood";
// import { DonateFood } from "./assets/Component/Screen/DonateFood";
// import { About_us } from "./assets/Component/Screen/About_us";
// import { Conatct_us } from "./assets/Component/Screen/Contact_us";
// import { Notfound } from "./assets/Component/Screen/Errpage";
// import { NGOs } from "./assets/Component/Screen/NGO";
// function App()
// {
//   return(
//     <>
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/FindFood" element={<FindFood/>}/>
//       <Route path="/DonateFood" element={<DonateFood/>}/>
//       <Route path="/About_us" element={<About_us/>}/>
//       <Route path="/NGOs" element={< NGOs/>}/>
//       <Route path="/Contact_us" element={<Conatct_us/>}/>
//       <Route path="*" element={<Notfound/>} />
//     </Routes>
//     </>
//   )
// }
// export default App;






















































//  import { Route, Router, Routes } from "react-router-dom";
// import { Attendance } from "./assets/Component/Employee/Login/Attendance";
// import { Settings } from "./assets/Component/Employee/Login/Settings";
// import { Employee } from "./assets/Component/Employee/Login/Employee";
// import { Logout } from "./assets/Component/Employee/Login/Logout";
// import { Reports } from "./assets/Component/Employee/Login/Reports";
// import { Dashboard } from "./assets/Component/Employee/Login/Dashboard";
// import { Errpage } from "./assets/Component/Employee/Login/Errpage";
// import { Home } from "./assets/Component/Employee/Login/Home";
// function App()
// {
//   return(
//     <>
//     <Routes>
//       <Route path="/" element={<Dashboard/>}>
//       <Route index element={<Home/>} />
//         <Route path="Home" element={<Home/>} />
//       <Route path="Employee" element={<Employee/>} />
//        <Route path="Attendance" element={<Attendance/>} />
//         <Route path="Reports" element={<Reports/>} />
//          <Route path="Settings" element={<Settings/>} />
//          <Route path="Logout" element={<Logout/>} />
//            <Route path="*" element={<Errpage/>} />
//            </Route>
//     </Routes>
//     </>
//   )
// }
// export default App;



























































