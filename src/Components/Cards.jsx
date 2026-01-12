import React from 'react'
import doctorsData from './data'

console.log(doctorsData);
const Cards = () => {
  return (
      <div className="card">

                <div id="profile">
                    <div className="img">
                        <img
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtXNhHrDzvJzJ8JjlZQxW48Xi9zXscCN6M0Q&s"
                            alt=""
                        />
                    </div>
                    <div className="names">
                        <h2>Dr. Ayesha Sultan</h2>
                        <span>Clinical Psychologist</span>
                    </div>
                </div>

                <div id="location">
                    <div className="rating">
                        <span>5.0</span>
                    </div>
                    <div className="address">
                        <div className="adr">span New York, USA</div>
                        <div className="exp">
                           <div> 10+ year of exp</div>
                                <div>1000+ Consultation</div>
                        </div>
                    </div>
                </div>

                <div id="expertise">
                    <span>Abuse</span>
                    <span>Depression</span>
                    <span>PTSD</span>
                    <span>+3</span>
                </div>

                <div id="booking">
                    <div className="hr">
                        <p>$80/h</p>
                        <span>Online</span>
                    </div>
                    <div className="consult">
                        <button>Book Consultation</button>
                    </div>
                </div>
            </div>
  )
}

export default Cards