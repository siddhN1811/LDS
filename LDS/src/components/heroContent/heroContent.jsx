import React, { useState, useEffect } from "react";
import "./heroContent.css";
import dayjs from 'dayjs';

import { Link } from "react-router";
import Header from "../header/header";
import delhiBiennaleImage from "../../assets/public/delhi_biennale.jpeg";
import ourStoryImg from "../../assets/public/our_story_image_2.jpeg";   

const HeroContent = () => {
    const initialDuration = [{ days: '000' }, { hours: '00' }, { mins: '00' }, { sec: '00' }];
    const [duration, setDuration] = useState(initialDuration);


    let date = (new Date("Jun 07 2026")).getTime();


    useEffect(() => {
        let today = (new Date()).getTime();
        let msDay = 24 * 60 * 60 * 1000;
        let daysCalc = Math.floor((today - date) / msDay);
        const update = () => {
            const elapsed = dayjs.duration(dayjs().diff(dayjs('2026-06-07')));
            // console.log(daysCalc);
            setDuration(
                [{ days: daysCalc.toString() }, { hours: elapsed.hours() }, { mins: elapsed.minutes() }, { sec: elapsed.seconds() }]
            );
        };

        update();
        const id = setInterval(update, 1000);
        return () => clearInterval(id);
    }, []);

    return (
        <div>
            <div className="main-container">
                <div className="top-half-break">
                    <svg
                        width="100vw"
                        height="100vh"
                        viewBox="0 0 1440 800"
                        preserveAspectRatio="none"
                        style={{ display: "block", backgroundColor: "#F2EADD" }}
                        aria-hidden="true"
                    >
                        <defs>
                            <clipPath id="wave-clip">
                                <path
                                    fill="#1B314E "
                                    d="
                                M 0,0
                                L 0,665
                                C 60,645 120,635 200,635
                                C 330,635 450,695 580,695
                                C 730,695 870,630 1020,630
                                C 1140,630 1230,675 1350,675
                                C 1390,675 1420,670 1440,665
                                L 1440,0
                                Z
                            "/>
                            </clipPath>
                        </defs>

                        <image
                            // href="src\assets\public\our_story_image_2.jpeg"


                            href="https://randomimageurl.com/storage/images/originals/high-detail-textures-of-snow-drifts-and-crystalline-frost-in-winters-lzMI1Jku.webp"
                            x="0"
                            y="0"
                            width="1440"
                            height="800"
                            clipPath="url(#wave-clip)"
                            preserveAspectRatio="none"


                        />
                        <image
                            href={delhiBiennaleImage}
                            x="60"
                            y="70"
                            width="600"
                            height="550"
                            preserveAspectRatio="none"
                            clip-path="inset(0 round 40px)"
                            
                            

                        />
                    </svg>
                    <div className="short-middle-text">
                        Our lives are a story filled with chapters, and for every chapter that ends,
                        there is a new one out there waiting to be read. We are a part of each other's lifes' current chapter, and I hope
                        we stay a part of all of the chapters to come untill our last, after which the story finishes.

                    </div>

                    <svg
                        width="100%"
                        height="55vh"
                        viewBox="0 0 1440 800"
                        preserveAspectRatio="none"
                        style={{ display: "block", backgroundColor: "#1B314E " }}
                        aria-hidden="true"
                    >

                        <path
                            fill="#F2EADD"
                            d="
                                M 0,0
                                L 0,135
                                C 60,115 120,105 200,105
                                C 330,105 450,165 580,165
                                C 730,165 870,100 1020,100
                                C 1140,100 1230,145 1350,145
                                C 1390,145 1420,140 1440,135
                                L 1440,0
                                Z
                                "
                        />
                    </svg>
                    <div className="count-down-timer-container" >
                        <p className="counter-caption">Time since we met...</p>
                        <div className="count-down-timer-inner-container">

                            <div>

                                <p className="count-down-timer">{duration[0].days}</p>
                                <p className="count-down-timer-text">Days</p>
                            </div>

                            <div>
                                <p className="count-down-timer">{duration[1].hours}</p>
                                <p className="count-down-timer-text">Hours</p>
                            </div>
                            <div >
                                <p className="count-down-timer">{duration[2].mins}</p>
                                <p className="count-down-timer-text">Mins</p>
                            </div>
                            <div>
                                <p className="count-down-timer">{duration[3].sec}</p>
                                <p className="count-down-timer-text">Seconds</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="our-story-container">
                    <div className="our-story-text">
                        <p>Our Story</p>
                    </div>
                    <div className="our-story-image-container">
                        <img className="our-story-image" src={ourStoryImg} alt="Logo" />
                        {/* <img className="our-story-image" src="https://randomimageurl.com/storage/images/originals/high-detail-textures-of-snow-drifts-and-crystalline-frost-in-winters-lzMI1Jku.webp" alt="Logo" /> */}
                        <p className="our-story-image-caption">
                            It started off in a very unusual way. We met over a dating app. Had conversations, and found that we like those conversations.
                            Then after meeting in Mumbai it cemented that fact.


                            <Link to="/aboutUs"> For more</Link> </p>
                    </div>
                </div>
            </div>
        </div>
    );

}
export default HeroContent;