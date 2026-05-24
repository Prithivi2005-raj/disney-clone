import React from "react";
import "./Viewers.css";

import disney from "../assets/Plain text/viewers-disney.png";
import pixar from "../assets/Plain text/viewers-pixar.png";
import marvel from "../assets/Plain text/viewers-marvel.png";
import starwars from "../assets/Plain text/viewers-starwars.png";
import national from "../assets/Plain text/viewers-national.png";

const viewers = [
  { image: disney, name: "Disney" },
  { image: pixar, name: "Pixar" },
  { image: marvel, name: "Marvel" },
  { image: starwars, name: "Star Wars" },
  { image: national, name: "National Geographic" },
];

  function Viewers() {
  return (
    <div className="brands">
      <div>Disney</div>
      <div>Pixar</div>
      <div>Marvel</div>
      <div>Star Wars</div>
      <div>National Geographic</div>
    </div>
  );
}

export default Viewers;