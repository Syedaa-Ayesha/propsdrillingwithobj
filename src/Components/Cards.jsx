import React from 'react'
import { RiMapPinFill, RiStarLine } from 'react-icons/ri'

const Cards = (props) => {
  return (
      <div className="card">

                <div id="profile">
                    <div className="img">
                        <img
                            src={props.img}
                            alt="not found"
                        />
                    </div>
                    <div className="names">
                        <h2>{props.username}</h2>
                        <span>{props.profession}</span>
                    </div>
                </div>

                <div id="location">
                    <div className="rating">
                        <span><RiStarLine/> {props.rating}</span>
                    </div>
                    <div className="address">
                        <div className="adr">
                            <RiMapPinFill /> {props.address}
                        </div>
                        <div className="exp">
                           <div> {props.experience} of exp</div>
                                <div>{props.consultation} Consultation</div>
                        </div>
                    </div>
                </div>

                <div id="expertise">
                    <span>{props.expertise[0]}</span>
                    <span>{props.expertise[1]}</span>
                    <span>{props.expertise[2]}</span>
                    <span>{props.expertise[3]}</span>
                </div>

                <div id="booking">
                    <div className="hr">
                        <p>{props.charges}/h</p>
                        <span>{props.tag}</span>
                    </div>
                    <div className="consult">
                        <button>Book Consultation</button>
                    </div>
                </div>
            </div>
  )
}

export default Cards