import "./HowItWorks.css";
import { BsCalendarDay } from "react-icons/bs";
import Button from "../Button/Button";

export default function HowItWorks({ data }) {
  return (
    <section className="section">
      <div className="inner">
        <h2 className="title">{data.title}</h2>

        <div className="grid">
          {data.steps.map((step, i) => (
            <div key={i} className="step">
              <span className="stepNumber">0{i + 1}</span>
              <div className="stepDetails">
                {step.icon && (
                  // <BsCalendarDay color="black" size={48} />
                  <img
                    src={step.icon}
                    alt=""
                    className="icon"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                )}
                <h3 className="stepTitle">{step.title}</h3>
                <p className="stepDesc">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="cta">
          <Button title={data.ctaLabel} />
          {/* <a href={data.ctaUrl} className="btn">{data.ctaLabel}</a> */}
        </div>
      </div>
    </section>
  );
}