function Footer() {
  return (
    <footer className="footer">
      <div className="page-width footer-inner">
        <a className="brand footer-brand" href="/">
          <span className="brand-mark">RR</span>

          <span className="brand-copy">
            <strong>RR RESIDENCY</strong>
            <small>HOTEL · KHAMMAM</small>
          </span>
        </a>

        <p>Comfortable stays. Affordable prices.</p>

        <span>
          © {new Date().getFullYear()} Hotel RR Residency
        </span>
      </div>
    </footer>
  );
}

export default Footer;
