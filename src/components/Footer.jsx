
 import "./Footer.scss";

 const Footer =() => {
  return (
     <div className="footer">
    <div className="link_icon">

      <div>
        <a href="https://www.linkedin.com/in/meery-awad" className="link">
          <img src="https://img.icons8.com/nolan/35/00C6FF/0072FF/linkedin.png" alt="linkedin_icon" />
        </a>
      </div>
      <div>
        <a href="https://github.com/Meery-Awad" className="link">
          <img src="https://img.icons8.com/nolan/35/00C6FF/0072FF/github.png" alt="github_icon" />
        </a>
      </div>
      <div>
        <a href="https://www.facebook.com/meery.awad?mibextid=ZbWKwL" className="link">
          <img src="https://img.icons8.com/nolan/35/00C6FF/0072FF/facebook.png" alt="facebook_icon" />
        </a>
      </div>

    </div>

    <div className="copyright">
      <a href="https://devcoders.netlify.app/LICENSE">
        <p>Copyright © 2025 Meery Awad</p>
      </a>
    </div>
    <div>
      <svg className="waves" xmlns="http://www.w3.org/2000/svg" href="http://www.w3.org/1999/xlink"
        viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto">
        <defs>
          <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
        </defs>
        <g className="parallax">
          <use href="#gentle-wave" x="48" y="0" fill="rgba(123, 207, 247, .7)" />
          <use href="#gentle-wave" x="48" y="3" fill="rgba(123, 207, 247, .5)" />
          <use href="#gentle-wave" x="48" y="5" fill="rgba(123, 207, 247, .3)" />
          <use href="#gentle-wave" x="48" y="7" fill="rgba(123, 207, 247)" />
        </g>
      </svg>
    </div>
  </div>
 
  );
}
export default Footer;
