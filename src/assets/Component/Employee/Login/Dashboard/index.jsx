import { Link, Outlet } from "react-router-dom"
import './Dashboard.css'
import {FaHome,FaUsers,FaClipboardCheck,FaChartBar,FaCog,FaSignOutAlt } from "react-icons/fa"
export function Dashboard() {
    return (
        <>
                    <div className="dashboard">
                         <div className="sidebar">
                      <h2>EMS</h2>
                        <ul>
                             <li>
                                <Link to="Home"><FaHome/>  Dashboard</Link>
                            </li>
                            <li>
                                <Link to="Employee"><FaUsers/>  Employee</Link>
                            </li>
                            <li>
                                <Link to="Attendance"><FaClipboardCheck/>  Attendance</Link>
                            </li>
                            <li>
                                <Link to="Reports"><FaChartBar/>  Reports</Link>
                            </li>
                            <li>
                                <Link to="Settings"><FaCog/>  Settings</Link>
                            </li>
                            <li>
                                <Link to="Logout"><FaSignOutAlt/>  Logout</Link>
                            </li>
                        </ul>
                        </div>
                        <Outlet/>
                        </div>
        </>
    )
}