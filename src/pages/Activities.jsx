import './Pages.css';

function Activities() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="content-box">
          <h1 className="page-title">Our Activities</h1>
          <p className="section-text">
            Mitra Parishad conducts various educational and social activities aimed at student development 
            and academic excellence. Our programs are designed to support students at different stages of 
            their educational journey.
          </p>

          <div className="activity-grid">
            <div className="activity-card">
              <h3 className="activity-title">Pratibha Khoj Examination</h3>
              <p className="activity-description">
                A talent search examination conducted to identify and recognize meritorious students. 
                This program helps in discovering and nurturing academic talent among school students.
              </p>
            </div>

            <div className="activity-card">
              <h3 className="activity-title">Free Book Distribution</h3>
              <p className="activity-description">
                Distribution of educational books and study materials to deserving students to support 
                their learning and reduce financial burden on families.
              </p>
            </div>

            <div className="activity-card">
              <h3 className="activity-title">Career Guidance Programs</h3>
              <p className="activity-description">
                Organizing career counseling sessions and guidance programs to help students make informed 
                decisions about their future educational and career paths.
              </p>
            </div>

            <div className="activity-card">
              <h3 className="activity-title">Student Felicitation Ceremonies</h3>
              <p className="activity-description">
                Annual ceremonies to honor and felicitate students who have achieved academic excellence 
                in board examinations and competitive tests.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Activities;
