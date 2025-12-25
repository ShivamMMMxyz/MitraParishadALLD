import './Pages.css';

function About() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="content-box">
          <h1 className="page-title">About Mitra Parishad</h1>
          
          <div className="section-block">
            <h2 className="section-title">Our History</h2>
            <p className="section-text">
              Mitra Parishad was founded in 1974 in Prayagraj, Uttar Pradesh, with a vision to serve society through 
              education and social welfare. Over the past five decades, we have grown into a trusted organization 
              committed to empowering youth and promoting educational excellence across the region.
            </p>
          </div>

          <div className="section-block">
            <h2 className="section-title">Our Mission</h2>
            <p className="section-text">
              To create a positive impact in society by providing educational opportunities, promoting youth development, 
              and fostering a culture of learning and social responsibility. We strive to identify and nurture talent 
              among students and support their academic and personal growth.
            </p>
          </div>

          <div className="section-block">
            <h2 className="section-title">Our Values</h2>
            <ul className="section-list">
              <li>Commitment to educational excellence</li>
              <li>Non-political and inclusive approach</li>
              <li>Service to society without discrimination</li>
              <li>Youth empowerment and development</li>
              <li>Integrity and transparency in all activities</li>
            </ul>
          </div>

          <div className="section-block">
            <h2 className="section-title">Non-Political Social Organization</h2>
            <p className="section-text">
              Mitra Parishad operates as a completely non-political entity. Our focus is solely on social service, 
              education, and community development. We work with students, educational institutions, and communities 
              without any political affiliation or agenda, ensuring that our services are accessible to all.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
