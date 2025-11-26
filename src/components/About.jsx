
import "./About.scss";

const About = () => {
  return (
    <div className="about" id="about">
      <div className="about-content">
        <h1 className="about_heading font-36px">About Me</h1>
        <div className="about_des">
          <div className="about_img">
            <div className="img">
              <img src="https://i.postimg.cc/YC6MJ2DF/photo-2025-06-15-23-19-56.jpg" alt="Meery Awad" />
            </div>
          </div>
          <div className="about_meery">
            <p>

              I am a Software Engineer, interested in web developing with 5 years of Frontend(React.js) experience and keen on responsive website design. I have experience in BackEnd(Node js , MongoDb). 
             <br/> I participated with my team as a contestant in Syrian Collegiate Programming Contest (SCPC) for 3 years
              <a href="https://www.facebook.com/share/15UUKx8LxT/" style={{ color: 'blue', textDecoration: 'underline' }}> (link)</a>.
             <br/> Familiar with working as a part of a team or individually, flexible in working hours and being
              able to work evenings and weekends.
            </p>
            <p>Contact Me</p>
            <img src="https://devnamdev2003.github.io/img/icon/mail.png" alt="" className="icon_mail" />
            <span className="mail">meeryawad19@gmail.com</span>
            <br />
            <img src="https://devnamdev2003.github.io/img/icon/call.png" alt="" className="icon_call" />
            <span className="call"><a href="tel:+971568594461">+971568594461</a></span>
            <br />
            <img src="https://devnamdev2003.github.io/img/icon/location.png" alt="" className="icon_location" />
            <span>Abu Dhabi, UAE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
export default About
