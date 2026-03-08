import React from "react";
import "./Hero.css";
import Button from "../Button/Button";

const Hero = ({ data }) => {
  return (
    <section className="hero">
      <div className="hero_inner">
        {/* Text side */}
        <div className="content">
          <h1 className="heading">{data.heading}</h1>
          {data.subheading && <p className="subheading">{data.subheading}</p>}
          <Button title={data.ctaLabel} />
          {data.trustLine && <p className="trustLine">{data.trustLine}</p>}
        </div>

        {/* Image side */}
        <div className="media">
          {data.image ? (
            <img
              // src={hero_img}
              src={data.image}
              alt={data.heading}
              className="image"
            />
          ) : (
            <div className="imagePlaceholder" />
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
