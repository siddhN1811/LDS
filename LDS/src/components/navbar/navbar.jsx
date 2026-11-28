
import React, { useState } from "react";
import "./navbar.css";

import NavbarButtons from "./navbarButtons";
import Header from "../header/header";

const Navbar = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const buttons = [
        "About Us",
        "Our Dates",
        "Our Playlist",
        "Movie Shelf"
    ];

    return (
        <div className="website-container">

            <div className="navbar-container">

                <div className="navbar-text">
                    <span>Mahi & Siddhanth </span>
                    <span className="rotate-flower">✿</span>
                </div>

                <div className="navbar-child-buttons">
                    {buttons.map((text, i) => (
                        <NavbarButtons
                            key={i}
                            text={text}
                            isActive={activeIndex === i}
                            onClick={() => setActiveIndex(i)}
                        />
                    ))}
                </div>

            </div>

            <Header index={activeIndex} />

        </div>
    );
};

export default Navbar;
