import { useState } from "react";
import PageHeader from "../../components/shared/PageHeader.jsx";
import ToastNotice from "../../components/shared/ToastNotice.jsx";
import ContactForm from "../../components/forms/ContactForm.jsx";
import Appear from "../../components/Appear.jsx";
import HeadingBlock from "../../components/HeadingBlock.jsx";
import { pageBanners, contactChannels } from "../../content/pageData.js";

export default function ContactPage() {
  const [toastState, setToastState] = useState({ message: "", variant: "success" });

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Tell us about your trip and we will reply within one business day."
        bannerPicture={pageBanners.contact}
        breadcrumbTrail={[{ label: "Contact" }]}
      />

      <section className="section">
        <div className="container">
          <Appear>
            <HeadingBlock script="Get In Touch" title="We'd Love To Hear From You" />
          </Appear>

          <div className="row gy-4 mb-5">
            {contactChannels.map((channel, index) => (
              <Appear key={channel.label} delay={index * 100} className="col-lg-3 col-sm-6">
                <div className="channel-card">
                  <span className="merit-icon"><i className={`fa-solid ${channel.icon}`} /></span>
                  <div>
                    <small>{channel.label}</small>
                    <strong>{channel.value}</strong>
                  </div>
                </div>
              </Appear>
            ))}
          </div>

          <div className="row gy-4">
            <Appear dir="left" className="col-lg-7">
              <div className="contact-panel">
                <h4>Send us a message</h4>
                <ContactForm onSubmitted={(message, variant) => setToastState({ message, variant })} />
              </div>
            </Appear>
            <Appear dir="right" className="col-lg-5">
              <div className="contact-map">
                <iframe
                  src="https://maps.google.com/maps?q=Las%20Vegas%20Marina&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  title="Las Vegas Marina map"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </Appear>
          </div>
        </div>
      </section>

      <ToastNotice
        message={toastState.message}
        variant={toastState.variant}
        onClose={() => setToastState((current) => ({ ...current, message: "" }))}
      />
    </>
  );
}
