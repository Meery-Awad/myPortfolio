import './Skills.scss'
const skills = [
  {
    id: 1,
    name: "React js",
    img: "https://www7.0zz0.com/2023/09/21/19/873336828.png",
    alt: "React js_icon",
  },
  {
    id: 2,
    name: "Redux",
    img: "https://www8.0zz0.com/2023/09/21/19/898159102.png",
    alt: "redux_icon",
  },
  {
    id: 3,
    name: "React Hooks",
    img: "https://www12.0zz0.com/2023/09/21/20/803333488.png",
    alt: "React Hooks_icon",
  },
  {
    id: 4,
    name: "SASS/SCSS",
    img: "https://www3.0zz0.com/2023/09/21/20/962366291.png",
    alt: "SASS/SCSS_icon",
  },
  {
    id: 5,
    name: "Bootstrap",
    img: "https://www6.0zz0.com/2023/09/21/20/961805270.png",
    alt: "Bootstrap_icon",
  },
  {
    id: 6,
    name: "Axios js",
    img: "https://www10.0zz0.com/2023/09/21/20/144095863.png",
    alt: "AxiosJs_icon",
  },
  {
    id: 7,
    name: "Node js",
    img: "https://cdn-icons-png.flaticon.com/128/5968/5968322.png",
    alt: "Node js",
  },
  {
    id: 8,
    name: "MongoDb",
    img: "https://cdn.iconscout.com/icon/free/png-512/free-mongodb-4-1175139.png?f=webp&w=256",
    alt: "MongoDb",
  },
  {
    id: 9,
    name: "SEO",
    img :"https://as2.ftcdn.net/v2/jpg/02/45/47/69/1000_F_245476932_v49mQZIRqOBJQk2vJujp4uj92nV58cBt.jpg",
    alt: "Search engine optimization",
    
  }
];

const Skills = () => {
  return (
    <div className="outer_skill">
      <div className="skills">
        <div className="skill_heading">
          <h1>Skills</h1>
        </div>
        <div className="skill">
          {skills.map((skill, index) => (
            <span key={skill.id} className={`skill_span ${index === 1 ? "span1" : ""}`}>
              <img src={skill.img} alt={skill.alt} />
              <br />
              <span className="name">{skill.name}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
