import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="footer sm:footer-horizontal blockContainer text-base-content p-10">
      <aside>
        <Link to="/">
          <img
            src="../../../LogoNoBgBlack.png"
            alt="EventIndex Logo"
            className="w-50"
          />
        </Link>
        <p className="max-w-65">
          EventIndex helps you discover and explore local and online events with
          ease. Connecting communities since 1992.
        </p>
      </aside>
      <nav>
        <h6 className="footer-title">Services</h6>
        <a className="link link-hover">Branding</a>
        <a className="link link-hover">Design</a>
        <a className="link link-hover">Marketing</a>
        <a className="link link-hover">Advertisement</a>
      </nav>
      <nav>
        <h6 className="footer-title">Company</h6>
        <a className="link link-hover">About us</a>
        <a className="link link-hover">Contact</a>
        <a className="link link-hover">Jobs</a>
        <a className="link link-hover">Press kit</a>
      </nav>
      <nav>
        <h6 className="footer-title">Legal</h6>
        <a className="link link-hover">Terms of use</a>
        <a className="link link-hover">Privacy policy</a>
        <a className="link link-hover">Cookie policy</a>
      </nav>
    </footer>
  );
};

export default Footer;
