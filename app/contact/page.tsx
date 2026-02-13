import type { Metadata } from "next";
import { ContactForm } from "../components/contact-form";
import { PageTitle } from "../components/page-title";

export const metadata: Metadata = {
  title: "Liên hệ | Nguyễn Hùng SG Construction",
  description: "Liên hệ với Nguyễn Hùng SG Construction",
};

export default function ContactPage() {
  return (
    <main className="main">
      <PageTitle title="Contact" current="Contact" />

      <section id="contact" className="contact section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">
            <div className="col-lg-6">
              <div className="info-item d-flex flex-column justify-content-center align-items-center" data-aos="fade-up" data-aos-delay="200">
                <i className="bi bi-geo-alt" />
                <h3>Address</h3>
                <p>1C/6/3A Đường 22, Phường Phước Long B, Quận 9, TP.HCM</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="info-item d-flex flex-column justify-content-center align-items-center" data-aos="fade-up" data-aos-delay="300">
                <i className="bi bi-telephone" />
                <h3>Call Us</h3>
                <p>+84 96958158</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="info-item d-flex flex-column justify-content-center align-items-center" data-aos="fade-up" data-aos-delay="400">
                <i className="bi bi-envelope" />
                <h3>Email Us</h3>
                <p>phihung589@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="row gy-4 mt-1">
            <div className="col-lg-6" data-aos="fade-up" data-aos-delay="300">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1385.4890549374281!2d106.77655702642726!3d10.830065422705925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317527018a654db7%3A0xfb11c1497dc6334d!2zMWMgxJDGsOG7nW5nIFPhu5EgMjIsIFBoxrDhu5tjIExvbmcgQiwgUXXhuq1uIDksIEjhu5MgQ2jDrSBNaW5oLCBWaeG7h3QgTmFt!5e0!3m2!1svi!2s!4v1727160281831!5m2!1svi!2s"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office location"
              />
            </div>

            <div className="col-lg-6" data-aos="fade-up" data-aos-delay="400">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
