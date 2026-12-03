import Appear from "../Appear.jsx";

export default function ContactCta() {
  return (
    <section className="section contact-cta">
      <div className="container text-center">
        <Appear>
          <h2>
            Interested in Chartering
            <br />
            Your Yacht?
          </h2>
          <p className="dim">
            If you're already an Oyster yacht owner and considering offering for please, contact making the most of this
            valuable opportunity.
          </p>
          <a href="#" className="btn-outline-sea" onClick={(e) => e.preventDefault()}>
            Contact Manager
          </a>
        </Appear>
      </div>
    </section>
  );
}
