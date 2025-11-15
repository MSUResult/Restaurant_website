import React from "react";
import { VIDEO_URL } from "../utils/app.constants.js";

const HeroSection = () => {
  return (
    <div className="relative w-screen h-screen">
      <video src={VIDEO_URL} autoplay muted></video>
    </div>
  );
};

export default HeroSection;
