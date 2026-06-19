
import { NavLink } from "react-router-dom";
import { IoAccessibility } from "react-icons/io5";
import { GrLanguage } from "react-icons/gr";

export const Header = () => {
    return (<>
        <div className="subheader container-fluid">
            <ul>
                <li>Government of Maharashtra</li>
                <li><a href="#">Screen Reader Access</a></li>
                <li><a href="#">Sitemap</a></li>
            </ul>
            <ul>
                <li><a href="#"><IoAccessibility /> Accesibility</a></li>
                <li><a href="#"><GrLanguage /> मराठी</a></li>
            </ul>
        </div>
        <header className="header container">
            <div className="brand">
                <h1>IGR Maharashtra</h1>
            </div>
            <div className="menu">
                <ul>
                    <li><NavLink to="/" className="active">Home</NavLink></li>
                    <li><NavLink to="/organisation">Organisation</NavLink></li>
                    <li><NavLink to="/publications">Publications</NavLink></li>
                    <li><NavLink to="/citizens">Citizens Area</NavLink></li>
                    <li><NavLink to="/activities">Activities</NavLink></li>
                    <li><NavLink to="/downloads">Downloads</NavLink></li>
                    <li><NavLink to="/gallery">Gallery</NavLink></li>
                    <li><NavLink to="/contact">Contact</NavLink></li>
                </ul>
            </div>
            <button className="btn-primary btn-sm">Search Portal</button>
        </header>
    </>)
}