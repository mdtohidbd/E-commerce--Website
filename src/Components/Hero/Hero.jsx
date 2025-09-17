import React, { useEffect } from 'react';
import "./Hero.css";
import hand_icon from "../../assets/hand_icon.png";
import arrow_icon from "../../assets/arrow_icon.png";
import men from "../../assets/p8.webp";

const Hero = () => {

  useEffect(() => {
    const hero = document.querySelector(".hero");
    const numParticles = 200; // particles সংখ্যা বাড়ানো হয়েছে

    for(let i=0; i<numParticles; i++){
      const p = document.createElement("div");
      p.className = "particle";

      // random position
      p.style.top = Math.random()*100 + "vh";
      p.style.left = Math.random()*100 + "vw";

      // random size
      const size = 2 + Math.random()*6; // 2px - 8px, ছোট-বড় mix
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;

      // random float distance
      const dx = (Math.random()-0.5)*40 + "px"; // ±20px
      const dy = (Math.random()-0.5)*40 + "px"; // ±20px
      p.style.setProperty('--dx', dx);
      p.style.setProperty('--dy', dy);

      // random animation duration
      const duration = 4 + Math.random()*8; // 4-12s
      p.style.animationDuration = `${duration}s`;

      hero.appendChild(p);
    }
  }, []);

  return (
    <div className='hero'>
      <div className="hero-left">
        <h2>Best Deals ! Best Prices !</h2>
        <div className="hero-hand-icon">
          <p>new</p>
          <img src={hand_icon} alt="" height="60px" />
        </div>
        <p>collections</p>
        <p>for everyone</p>
        <div className="hero-latest-btn">
          <div>Latest Collection</div>
          <img src={arrow_icon} alt="" height="30px"/>
        </div>
      </div>

      <div className="hero-right">
        <img src={men} alt="" height="400px" />
      </div>

      <div className="fog-layer"></div>
    </div>
  )
}

export default Hero;
