import "./navbarButtons.css";
import { useState } from 'react';
import Header from "../header/header";
const NavbarButtons = ({text,isActive, onClick })=>{

    return(
        <button onClick={onClick} className={isActive ? "click" : "default"}>
            <p>{text}</p>
        </button>

        
       
    );

} 
export default NavbarButtons;