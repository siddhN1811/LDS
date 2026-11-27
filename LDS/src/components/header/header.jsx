
import React from "react";
import "./header.css";

import AboutUs from "./aboutUs";
import ImpDates from "./impDates";

const Header = ({ index }) => {
    const pages = [
        <AboutUs key="about" />,
        <ImpDates key="dates" />,
        <div key="songs">Our Playlist</div>,
        <div key="movies"><a href ="https://siddhn1811.github.io/S-M-s-couch/" target="_blank" rel="noopener noreferrer">Our Movie shelf</a></div>
    ];

    return (
        <div className="header-container">
            {pages[index] || <AboutUs />}
        </div>
    );
};

export default Header;
