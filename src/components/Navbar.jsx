function Navbar() {
  return (
    <nav id="navbar">
      <div className="logo">
        Wise Sport Kid
      </div>

      <ul>
        <li><a href="#hero">Home</a></li>
        <li><a href="#yoga">Yoga</a></li>
        <li><a href="#shopping">Shop</a></li>
        <li><a href="#facts">Facts</a></li>
        <li><a href="#about">About</a></li>

        <li>
          <a
            href="https://youtube.com/@WiseSportKid"
            target="_blank"
            className="youtube-link"
          >
            ▶ YouTube
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;