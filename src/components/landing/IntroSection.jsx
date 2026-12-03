import Photo from "../Photo.jsx";
import Appear from "../Appear.jsx";

// Foto keluarga + kotak biru "Welcome!" (efek parallax lewat background-attachment)
export default function IntroSection() {
  return (
    <section className="intro">
      <Photo name="intro" className="intro-bg" />
      <div className="container intro-inner">
        <div className="row">
          <div className="col-lg-5 offset-lg-6">
            <Appear dir="zoom">
              <div className="intro-box">
                <h3>Welcome!</h3>
                <p>
                  We charter professionally crewed, luxury yachts throughout the Caribbean from the British Virgin
                  Islands (BVI) to the Grenadines!
                </p>
                <a href="#" className="btn-primary-sea" onClick={(e) => e.preventDefault()}>
                  View Special Offers
                </a>
              </div>
            </Appear>
          </div>
        </div>
      </div>
    </section>
  );
}
