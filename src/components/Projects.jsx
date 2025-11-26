import './Projects.scss';

const projects = [
  {
    title: "Made for Manners ",
    img: "https://i.postimg.cc/Dw1rYVrb/made-for-manners.png",
    link: "https://madeformanners.com",
    view: "https://madeformanners.com",
    aim: `
      A comprehensive educational platform for learning etiquette and manners, where users can pay and book online courses, attend live sessions, or book face-to-face sessions.
    `,
    technology: `
      React js, Nodejs, MongoDb, Redux, React Hooks, Axios, SASS, Bootstrap, Agora (for video call), Stripe (for payment)
    `,
    type: "new_pro1",
  },
  {
    title: "ChocoRosa",
    img: "https://i.postimg.cc/bYGm0Kvj/2024-02-04-001257.png",
    link: "https://chocorosa.myshopify.com/",
    view: "https://drive.google.com/file/d/1-1hRweLeIhWPZvtrrj5uFs7DXxNAHlD4/view?usp=drive_link",
    aim: `
      An online store belonging to Al Tareeq Al Momiaz company that aims to sell (gifts, flowers, chocolate) online.
    `,
    technology: `
      SEO using Google Ads Keyword Planner.
      Published on Google Search Console.
      Shopify Ecommerce Platform.
    `,
    type: "new_pro2",
  },
  {
    title: "Real Luxs (test version)",
    img: "https://i.postimg.cc/j5fcQTd3/2024-02-03-225924.png",
    link: "https://realluxs.netlify.app",
    view: "https://realluxs.netlify.app",
    aim: `
      A website affiliated with Al Tareeq Al Momiaz company to track company cars in the UAE using GPS and MapBox, receive shipping requests, and manage transported goods.
    `,
    technology: `
      React js, Nodejs, MongoDb, Redux, React Hooks, Axios, SASS, Bootstrap, Mapbox.
      Deal with: Geolocation.
      * please click back to our website when you go to the website link
    `,
    type: "new_pro1",
  },
  {
    title: "Secret Sail",
    img: "https://www5.0zz0.com/2023/09/22/21/624213689.png",
    link: "https://secret-sail.netlify.app/",
    view: "https://secret-sail.netlify.app/",
    aim: `
      A website for sending and receiving anonymous messages showing only the sender's country.
    `,
    technology: `
      React js, Redux, React Hooks, Axios, SASS, Bootstrap.
      Deal with: Google Cloud, Private Encryption Library, Geolocation.
    `,
    type: "new_pro2",
  },
  {
    title: "Saudi_Cleaning_Services / Desktop App",
    img: "https://www12.0zz0.com/2023/09/22/21/802793171.png",
    link: "https://streamable.com/9x0ay1",
    view: "https://drive.google.com/file/d/1Udd-_g7uF1HLPr414vdszXr1JdXMesVu/view?usp=drive_link",
    aim: `
      Desktop app for laundry owners to handle reservations, services, offers, timings, and location.
    `,
    technology: `
      React js with Electron js, Redux, React hooks, Axios, SASS, Bootstrap.
      Deal with: Geolocation.
    `,
    type: "new_pro1",
  },
  {
    title: "Syrian Give & Get",
    img: "https://www6.0zz0.com/2023/09/22/21/512697938.png",
    link: "https://syraingiveget.netlify.app/",
    view: "https://syraingiveget.netlify.app/",
    aim: `
      A website created during the earthquake to help donate aid and support people in need.
    `,
    technology: `
      React js, Redux, React Hooks, Axios, SASS, Bootstrap.
    `,
    type: "new_pro2",
  },
  {
    title: "Tajwal",
    img: "https://www12.0zz0.com/2023/09/22/23/376504762.png",
    link: "https://drive.google.com/file/d/1qjddMrJvdukbgvKLW_6aa50VveBnneOP/view?usp=drive_link",
    view: "https://drive.google.com/file/d/1qjddMrJvdukbgvKLW_6aa50VveBnneOP/view?usp=drive_link",
    aim: `
      Full-stack web app for roaming and shopping with route optimization and map features.
    `,
    technology: `
      React js, Redux, React Hooks, SASS, Axios, Bootstrap.
      Deal with: Mapbox, Geolocation.
    `,
    type: "new_pro1",
  },
];

const Projects = () => {
  return (
    <div className="new_project" id="project">
      <div className="new_pro_head">
        <h1>Projects</h1>
      </div>

      {projects.map((project, index) => (
        <div className="project" key={index}>
          <div className={project.type}>
            <div className={`${project.type}_img`}>
              <div className="outer_iframe">
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  <img style={{ width: "100%" }} src={project.img} alt={project.title} />
                </a>
              </div>
            </div>

            <div className={`${project.type}_des`}>
              <h3>{project.title}</h3>

              <p>
                <span style={{ fontWeight: "700" }}>Aim:</span> {project.aim}
              </p>

              <p>
                <span style={{ fontWeight: "700" }}>Technology Used:</span> {project.technology}
              </p>

              <div className="pro_btn">
                <div className="btn_pro github">
                  <a href={project.view} target="_blank" rel="noopener" className="link">
                    View
                  </a>
                </div>
              </div>
            </div>
          </div>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default Projects;
