import './Pages.css';

function Contact() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="content-box">
          <h1 className="page-title">Contact Us</h1>
          
          <div className="contact-info">
            <div className="contact-item">
              <h3 className="contact-label">Organization</h3>
              <p className="contact-value">Mitra Parishad</p>
            </div>

            <div className="contact-item">
              <h3 className="contact-label">Location</h3>
              <p className="contact-value">Prayagraj, Uttar Pradesh, India</p>
            </div>

            <div className="contact-item">
              <h3 className="contact-label">Email</h3>
              <p className="contact-value">info@mitraparishad.org</p>
            </div>
          </div>

          <div className="section-block">
            <p className="section-text">
              For inquiries regarding our programs, activities, or to participate in our initiatives, 
              please reach out to us. We welcome students, parents, educational institutions, and 
              community members to connect with us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
