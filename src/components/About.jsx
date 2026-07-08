import Abimg from "../assets/images/image2.jpg";

function About() {
  return (
    <>
      <section id="about" className="container py-5">
        <div className="text-center mb-5">
          <h1 className="fw-bold">About Me</h1>
          <p className="text-white">
            Learn more about my background and experience.
          </p>
        </div>

        <div className="row text-start">
          {/* Image */}
          <div className="col-lg-5 text-center mb-4 mb-lg-0">
            <img
              src={Abimg}
              alt="About"
              className="img-fluid rounded shadow"
            />
          </div>

          {/* Content */}
          <div className="col-lg-7">
            <h2 className="fw-bold mb-3">
              Full Stack MERN Developer
            </h2>

            <p className="text-white">
              I am a passionate MERN Stack Developer with experience in building
              responsive and user-friendly web applications. I enjoy creating
              modern websites and continuously learning new technologies.
            </p>

            <div className="row mt-4 text-start">
              <div className="col-md-6 text-start">
                <p>
                  <strong>Name:</strong> Ritika Singh
                </p>

                <p>
                  <strong>Email:</strong> ritikasingha05@gmail.com
                </p>

                <p>
                  <strong>Phone:</strong> +91 9235798614
                </p>
              </div>

              <div className="col-md-6 text-start">
                <p>
                  <strong>Experience:</strong> Student
                </p>

                <p>
                  <strong>Location:</strong> Lucknow, Uttar Pradesh
                </p>

                <p>
                  <strong>Freelance:</strong> Available
                </p>
              </div>
            </div>

            <button
             className="btn btn-primary"
             onClick={() =>
             document.getElementById("contact").scrollIntoView({
             behavior: "smooth",
           })
            }
          >
               Contact Me
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;