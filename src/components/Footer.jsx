function Footer() {
  return (
    <footer
      className="footer  text-center py-5 mt-5"
    >
      <p>
        Developed by Nurudeen AbdulSalam
      </p>

      <p>
        Version 1.0.0
      </p>

      <p>
        © {new Date().getFullYear()}
      </p>
    </footer>
  );
}

export default Footer;