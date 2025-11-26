import { useState } from "react";
import './Navbar.scss';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="nav-bar">
      <div className="nav-name">
        <h1 className="font-24px">Meery Awad</h1>
      </div>

      {/* Hamburger button for mobile */}
      <div className="hamburger" onClick={() => setOpen(!open)}>
        <span className={open ? "bar rotate1" : "bar"}></span>
        <span className={open ? "bar fade" : "bar"}></span>
        <span className={open ? "bar rotate2" : "bar"}></span>
      </div>

      <div className={`nav-items ${open ? "open" : ""}`}>
        <ul className="ul-items">
          <li className="item font-16px"><a href="/" className="link">Home</a></li>
          <li className="item font-16px"><a href="#project" className="link">Projects</a></li>
          <li className="item font-16px"><a href="#about" className="link">About Me</a></li>
          <li className="item font-16px">
            <a href="https://drive.google.com/file/d/13f2zQ2Mpo4HCY8XodycJ23wVhhPpvtz3/view?usp=drivesdk" className="link">
              My CV
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
