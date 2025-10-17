import React from "react";
import { Link } from "react-router-dom";
import arrowLeft from "@/assets/arrow-left.svg";

export default function BackToHome() {
  return (
    <div className="back-to-home flex justify-around items-center">
        <img src={arrowLeft} alt="" />
      <Link to={`/`}>Back to Posts</Link>
    </div>
  );
}
