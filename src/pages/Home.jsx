import Hero from '../components/Hero';
import './Pages.css';

function Home() {
  return (
    <div>
      <Hero />
      <section className="page-section">
        <div className="container">
          <div className="content-box">
            <h2 className="section-title">Welcome to Mitra Parishad</h2>
            <p className="section-text">
              Mitra Parishad is a non-political social and educational organization based in Prayagraj, Uttar Pradesh, India. 
              Since our establishment in 1974, we have been dedicated to serving society through education, youth empowerment, 
              and social service initiatives.
            </p>
            <p className="section-text">
              Our mission is to foster holistic development in students and youth by providing educational support, 
              career guidance, and recognizing academic excellence. We believe in creating opportunities that empower 
              individuals to contribute meaningfully to society.
            </p>
            <div className="highlight-box">
              <h3>Serving Society Since 1974</h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
