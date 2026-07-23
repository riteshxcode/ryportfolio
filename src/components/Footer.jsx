import { personal } from '../Data';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-name">{personal.name}</p>
        <p className="footer-copy">
          © {year} · Designed & Built with React.js
        </p>
        <a href="#hero" className="footer-top" aria-label="Back to top">↑</a>
      </div>
    </footer>
  );
}
