import React, { useState, useEffect } from "react";
import "./navbar.css";
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import { Link } from "react-router";

dayjs.extend(duration);

import NavbarButtons from "./navbarButtons";
import Header from "../header/header";
import AnniversaryCard from "./anniversaryCard";

const Navbar = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [time, setTime] = useState(new Date());
    const [day, setDay] = useState(new Date().getDate());
    const [month, setMonth] = useState("")
    const buttons = [
        "About Us",
        "Our Dates",
        "Our Playlist",
        "Movie Shelf"
    ];

    const [duration, setDuration] = useState(0);


    // var timeSinceTogether = elapsed.years() + "y " + elapsed.months() + "m " + elapsed.days() + "d - " + elapsed.hours() + ":" + elapsed.minutes() + ":" + elapsed.seconds();



    useEffect(() => {
        const id = setInterval(() => {
            const today = new Date().getDate();
            setDay(prev => (today !== prev ? today : prev));
        }, 1000);

        return () => clearInterval(id);
    }, []);

    useEffect(() => {
        const update = () => {
            const elapsed = dayjs.duration(dayjs().diff(dayjs('2026-06-07')));
            setDuration(
                elapsed.years() + "y " +
                elapsed.months() + "m " +
                elapsed.days() + "d - " +
                elapsed.hours() + ":" +
                elapsed.minutes() + ":" +
                elapsed.seconds()
            );
            setMonth(elapsed.months());
        };

        update();
        const id = setInterval(update, 1000);
        return () => clearInterval(id);
    }, []);

    return (
        <div>

            <div className="website-container">

                <div className="navbar-container">

                    <div className="navbar-text">
                        <span><Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}
                        >Mahi & Siddhanth </Link></span>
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
                    <span className="timer-container"> <div className="timer"><div>{duration}</div></div></span>
                </div>

                <Header index={activeIndex} />


            </div>
            {day == 7 ? <AnniversaryCard number={month} /> : null}
        </div>
    );
};

export default Navbar;
