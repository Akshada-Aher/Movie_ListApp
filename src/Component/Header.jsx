import React from 'react'
import fire from "../assets/fire.png";
import star from "../assets/star.png";
import party from "../assets/partying-face.png";
const Header = ({getCategory}) => {
  return (
   <header className="header">
           <div>
             <span onClick={() => getCategory("popular")}>Popular</span>{" "}
             <img src={fire}></img>
           </div>
           <div>
             <span onClick={() => getCategory("top_rated")}>Top Rated</span>{" "}
             <img src={star}></img>
           </div>
           <div>
             <span onClick={() => getCategory("upcoming")}>Upcoming</span>{" "}
             <img src={party}></img>
           </div>
         </header>
  )
}

export default Header