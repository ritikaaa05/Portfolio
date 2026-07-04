import img1 from "../assets/images/image3.jpg";
import img2 from "../assets/images/image6.jpg";
import img3 from "../assets/images/image5.jpg";

function Projects() {
  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold">My Projects</h1>
      <p className="text-center text-muted mb-5">
        Here are some of my recent projects.
      </p>

      <div className="row">

        {/* Card 1 */}
        <div className="col-md-4">
          <div style={{boxShadow:"0 4px 10px rgba(0,0,0,0.2)",borderRadius:"10px",overflow:"hidden"}}>
            <img src={img1} style={{width:"100%",height:"220px",objectFit:"cover"}} />
            <div style={{padding:"15px"}}>
              <h4>Portfolio Website</h4>
              <p>Responsive portfolio website built using React and Bootstrap.</p>

              <span className="badge bg-primary me-2">React</span>
              <span className="badge bg-dark">Bootstrap</span>

              <br /><br />

              <button className="btn btn-primary me-2">Live Demo</button>
              <button className="btn btn-outline-dark">GitHub</button>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4">
          <div style={{boxShadow:"0 4px 10px rgba(0,0,0,0.2)",borderRadius:"10px",overflow:"hidden"}}>
            <img src={img2} style={{width:"100%",height:"220px",objectFit:"cover"}} />
            <div style={{padding:"15px"}}>
              <h4>Todo App</h4>
              <p>Task management application with CRUD features.</p>

              <span className="badge bg-success me-2">React</span>
              <span className="badge bg-warning text-dark">JavaScript</span>

              <br /><br />

              <button className="btn btn-success me-2">Live Demo</button>
              <button className="btn btn-outline-dark">GitHub</button>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4">
          <div style={{boxShadow:"0 4px 10px rgba(0,0,0,0.2)",borderRadius:"10px",overflow:"hidden"}}>
            <img src={img3} style={{width:"100%",height:"220px",objectFit:"cover"}} />
            <div style={{padding:"15px"}}>
              <h4>E-Commerce UI</h4>
              <p>Modern shopping website interface using Bootstrap.</p>

              <span className="badge bg-danger me-2">HTML</span>
              <span className="badge bg-info">CSS</span>

              <br /><br />

              <button className="btn btn-danger me-2">Live Demo</button>
              <button className="btn btn-outline-dark">GitHub</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Projects;