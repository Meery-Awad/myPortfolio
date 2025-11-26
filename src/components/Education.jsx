
import "./Education.scss";

const Education = ()=> {
  return (
    <div className="education">
      <div className="new_pro_head">
        <h1>Education</h1>
      </div>
      <div className="session">
        <div className="line_point">
          <div className="point1"></div>
          <div className="point2"></div>
         {/* <div className="point3"></div>  */}
        </div>
        <div className="session_inner">
          <div className="graduation">
            <div>
              <h3>Graduation</h3>
            </div>
            <p>Homs University , Syria - Information Technology (IT) Engineering</p>
            <p> degree: Bachelor’s degree.</p>
            <div className="grade">
              <p>Percentage: 76%</p>
              <div className="year">
                <img src="https://devnamdev2003.github.io/img/icon/year.png" alt="" className="year_icon" />
                <p>2017 - 2022</p>
              </div>
            </div>
          </div>
         
        </div>
      </div>
    </div>
  );
}

export default Education;