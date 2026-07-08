function Experience() {
  return (
    <section className="container py-5">
      <h1 className="text-center fw-bold">Work Experience</h1>
      <p className="text-center text-white mb-5">
        My professional journey and experience.
      </p>

      <div className="row g-4">

        <div className="col-md-6">
          <div style={{padding:"28px", boxShadow:"0 4px 15px rgba(0,0,0,0.12)", borderRadius:"6px", textAlign:"left"}}>
            <span className="badge bg-primary mb-3">Present</span>
            <h3 style={{fontSize:"22px"}}>Full Stack MERN Developer</h3>
            <h6 className="text-primary">Personal Projects & Self Learning</h6>
            <p className="text-white" style={{fontSize:"16px"}}>
              Developed responsive web applications using React, Node.js and MySQL.
              Worked on REST APIs and dashboard development.
            </p>
          </div>
        </div>

        <div className="col-md-6">
          <div style={{padding:"28px", boxShadow:"0 4px 15px rgba(0,0,0,0.12)", borderRadius:"6px", textAlign:"left"}}>
            <span className="badge bg-success mb-3">Internship</span>
            <h3 style={{fontSize:"22px"}}>Frontend Developer</h3>
            <h6 className="text-success">Infosys Springboard</h6>
            <p className="text-white" style={{fontSize:"16px"}}>
              Creating interactive user interfaces with React, HTML, CSS, and JavaScript.
            </p>
          </div>
        </div>

        <div className="col-md-6">
          <div style={{padding:"28px", boxShadow:"0 4px 15px rgba(0,0,0,0.12)", borderRadius:"6px", textAlign:"left"}}>
            <span className="badge bg-warning text-dark mb-3">College Projects</span>
            <h3 style={{fontSize:"22px"}}>Student Developer</h3>
            <h6 className="text-warning">Academic Projects</h6>
            <p className="text-white" style={{fontSize:"16px"}}>
              Created responsive websites and landing pages using Bootstrap and JavaScript.
            </p>
          </div>
        </div>

        <div className="col-md-6">
          <div style={{padding:"28px", boxShadow:"0 4px 15px rgba(0,0,0,0.12)", borderRadius:"6px", textAlign:"left"}}>
            <span className="badge bg-danger mb-3">Training</span>
            <h3 style={{fontSize:"22px"}}>Web Development Trainee</h3>
            <h6 className="text-danger">IBM SkillsBuild</h6>
            <p className="text-white" style={{fontSize:"16px"}}>
              Building modern, responsive, and high-performance websites using the latest web technologies.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;