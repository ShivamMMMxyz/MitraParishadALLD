import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-text">© {currentYear} Mitra Parishad, Prayagraj</p>
      </div>
    </footer>
  );
}

export default Footer;
