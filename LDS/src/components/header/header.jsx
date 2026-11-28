
import React from "react";
import "./header.css";

import AboutUs from "./aboutUs";
import ImpDates from "./impDates";
import OurPlaylist from "./ourPlaylist";
import Movies from "./movies";

const Header = ({ index }) => {
    const pages = [
        <AboutUs key="about" />,
        <ImpDates key="dates" />,
        <OurPlaylist key="songs"/>,
        <Movies key="movies"/>
    ];

    return (
        <div className="header-container">
            {pages[index] || <AboutUs />}
        </div>
    );
};

export default Header;
