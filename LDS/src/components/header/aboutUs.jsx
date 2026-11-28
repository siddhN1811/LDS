
import React from "react";
import "./aboutUs.css";

const AboutUs = () => {

    const content = {
        title: "A little story about us ",

        sections: [
            "It started with conversations. On a dating app of all things.",
			"Long, thoughtful replies on random topics. The occasional conversation that made us think, \"Wait, you too?\"",
            "Then came WhatsApp, voice notes, and slowly becoming a part of each other's everyday lives.",
            "Somewhere between all those conversations, we stopped being two people who happened to talk and became two people who genuinely wanted to know everything about each other.",
            "And then there was Mumbai.",
            "Meeting in person brought a whole new dimension to something that had mostly existed through screens. It made some things clearer, some things more confusing, but one thing remained, we wanted to see where this could go.",
            "And here we are.",
            "Two people, a little distance between them, a whole lot of conversations, and a story that's still being written."
        ],

        highlight: "The best part? We're nowhere near the last chapter.",
        signature: "With love,",
        signOff: "Your Somesea ;) "
    };

    return (
        <section className="about-us">

            <div className="about-container">

                <h1>{content.title}<span className="rotate-flower">🌸</span></h1>

                <div className="story-content">
                    {content.sections.map((text, i) => (
                        <p key={i}>{text}</p>
                    ))}
                </div>

                <p className="story-highlight">
                    {content.highlight}
                </p>

                <div className="story-signature">
                    <p>{content.signature}</p>
                    <p>{content.signOff}<span className="enlarge-heart">❤️</span></p>
                </div>

            </div>

        </section>
    );
};

export default AboutUs;
