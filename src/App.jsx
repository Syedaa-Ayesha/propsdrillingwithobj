import React from "react";
import "./App.css";
import Cards from "./Components/Cards";
import doctorsData from './Components/data'
console.log(doctorsData);
const App = () => {
    return ( <>
       <h1>ProprDrilling, Remix Icons and Array of Objects </h1>   
        <div className="card-body"> 
       
        {doctorsData.map(function(ele, idx){
          return <div key={idx}>
          <Cards  img = {ele.image} username={ele.username} profession={ele.profession} rating={ele.rating} address= {ele.address} experience={ele.experience} consultation ={ele.consultations} expertise={ele.expertise} charges = {ele.chargesPerHour} tag = {ele.tag} /></div>
        })}
         </div>   
    </>
    );
};

export default App;
