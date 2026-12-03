import { useState } from "react";
import Photo from "../Photo.jsx";
import Appear from "../Appear.jsx";
import ActivityCard from "./ActivityCard.jsx";
import { activityCards } from "../../content/siteData.js";

export default function BookingIntro() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="section welcome-two">
      <div className="container">
        <div className="row gy-4">
          <Appear dir="left" className="col-lg-7">
            <div className="row gx-3 align-items-start">
              <div className="col-md-5">
                <div className="mini-img">
                  <Photo name="welcome-two" />
                </div>
                <button className="play-mini" onClick={() => setPlaying(!playing)} aria-label="Play">
                  <span className="ring" />
                  <span className="play-core">{playing ? "Stop" : "Play"}</span>
                </button>
              </div>
              <div className="col-md-7">
                <div className="byline">
                  Who We Are <span />
                </div>
                <h2 className="mini-title">Welcome to Sailing! Best Water Sports Agency in Thailand.</h2>
              </div>
            </div>
            <p className="initial-cap dim">
              <span>E</span>Yachts are places of entertainment, discovery and relaxation. Yacht rentals here adventure
              of a lifetime awaits you on control tomorrow with Floaty stabilished in 1999 power choiceand when nothing
              prevents being able nkinG.
            </p>
            <a href="#" className="read-more" onClick={(e) => e.preventDefault()}>
              More About Us <i className="fa-solid fa-arrow-right" />
            </a>
          </Appear>

          <Appear dir="right" className="col-lg-5">
            <ActivityCard />
          </Appear>
        </div>

        <div className="row gy-4 mt-3">
          {activityCards.map((n, i) => (
            <Appear key={n} delay={i * 120} className="col-md-4">
              <ActivityCard />
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
