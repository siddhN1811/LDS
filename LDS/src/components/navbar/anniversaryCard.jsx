import "./anniversaryCard.css";
import React from "react";


const AnniversaryCard = ({ number }) => {

    return (
        <div>
            <div className="anniversary-card-tape">

            </div>
            <div className="anniversary-card-container">
                <div className="anniversary-card-text">Happy {number}th Anniversary!!!! </div>
            </div>
        </div>

    );

}

export default AnniversaryCard;