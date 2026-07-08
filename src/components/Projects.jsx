import img1 from "../assets/images/3.jpg";
import img2 from "../assets/images/4.jpg";
import img3 from "../assets/images/5.jpg";

function ProjectCard({ img, title, desc, tag1, tag2, color1, color2, github }) {
  return (
    <div className="col-md-4 d-flex">
      <div className="card shadow border-0" style={{ width: "100%", minHeight: "520px" }}>
        <img src={img} className="card-img-top" style={{ height: "220px", objectFit: "cover" }} />
        <div className="card-body d-flex flex-column">
          <h4>{title}</h4>
          <p className="text-white">{desc}</p>

          <div>
            <span className={`badge bg-${color1} me-2`}>{tag1}</span>
            <span className={`badge bg-${color2}`}>{tag2}</span>
          </div>

          <div className="mt-auto">
            <button className="btn btn-primary me-2">Live Demo</button>
           <button
            className="btn btn-outline-dark"
            onClick={() => window.open(github,"_blank")}
           >
            GitHub
           </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="container py-5">
      <h1 className="text-center fw-bold">My Projects</h1>
      <p className="text-center text-white mb-5">Here are some of my recent projects.</p>

      <div className="row g-4">
        <ProjectCard
          img={img1}
          title="Portfolio Website"
          desc="Responsive portfolio website built using React and Bootstrap."
          tag1="React"
          tag2="Bootstrap"
          color1="primary"
          color2="dark"
          github="https://github.com/ritikaaa05/Portfolio"
        />

        <ProjectCard
          img={img2}
          title="Facebook Login Page"
          desc="A responsive Facebook login page clone built using HTML and CSS, replicating the original interface with a clean and user-friendly design."
          tag1="React"
          tag2="JavaScript"
          color1="success"
          color2="warning text-dark"
          github="https://github.com/ritikaaa05/Facebook-Login"
        />

        <ProjectCard
          img={img3}
          title="Bank Management System"
          desc="A Bank Management System developed using Python and Flask that enables secure account management, deposits, withdrawals, and balance inquiries through a simple web interface."
          tag1="Python"
          tag2="Flask"
          color1="danger"
          color2="info"
          github="https://github.com/ritikaaa05/Bank-Management-System"
        />
      </div>
    </section>
  );
}

export default Projects;