import "./WhyLoveUs.css";
import { LuShoppingCart } from "react-icons/lu";
import Button from "../Button/Button";

export default function WhyLoveUs({ data }) {
  return (
    <section className="whyLoveUs_section">
      <div className="whyLoveUs_inner">
        <div className="whyLoveUs_content">
          <h2 className="whyLoveUs_title">{data.title}</h2>
          <ul className="whyLoveUs_list">
            {data.benefits.map((benefit, i) => (
              <li key={i} className="whyLoveUs_item">
                {benefit.icon && (
                  // <LuShoppingCart size={24} color="#d50369" />
                  <img
                    src={benefit.icon}
                    alt=""
                    className="icon"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                )}
                <div>
                  <strong className="itemTitle">{benefit.title}</strong>
                  <p className="itemDesc">{benefit.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <Button title={data.ctaLabel} />
        </div>

        <div className="media">
          {data.image ? (
            // <img src={heroImg} alt={data.title} className="image" />
            <img src={data.image} alt={data.title} className="image" />
          ) : (
            <div className="imagePlaceholder" />
          )}
        </div>
      </div>
    </section>
  );
}
