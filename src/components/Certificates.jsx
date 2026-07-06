import img1 from "../assets/images/6.jpg";
import img2 from "../assets/images/7.jpg";
import img3 from "../assets/images/8.jpg";

function Certificates() {
  return (
    <section className="container py-5">
      <h1 className="text-center fw-bold">My Certificates</h1>
      <p className="text-center text-muted mb-5">
        Professional certifications and achievements.
      </p>

      <div className="row g-4">
        <div className="col-md-4 d-flex">
          <div
           className="card shadow border-0"
           style={{
             width: "100%",
             minHeight: "520px"
            }}
           >
            <img src={img1} className="card-img-top" style={{height:"250px", objectFit:"cover"}} />
            <div className="card-body">
              <h4>Full Stack Web Development</h4>
              <p className="text-muted">Issued by Oracle University</p>
              <button className="btn btn-primary w-100 mt-3">View Certificate</button>
            </div>
          </div>
        </div>

        <div className="col-md-4 d-flex">
          <div
           className="card shadow border-0"
           style={{
             width: "100%",
             minHeight: "520px"
            }}
          >
            <img src={img2} className="card-img-top" style={{height:"250px", objectFit:"cover"}} />
            <div className="card-body">
              <h4>React Development</h4>
              <p className="text-muted">Issued by GeeksforGeeks</p>
              <button className="btn btn-success w-100 mt-3">View Certificate</button>
            </div>
          </div>
        </div>

        <div className="col-md-4 d-flex">
          <div
           className="card shadow border-0"
           style={{
             width: "100%",
             minHeight: "520px"
            }}
           >
            <img src={img3} className="card-img-top" style={{height:"250px", objectFit:"cover"}} />
            <div className="card-body">
              <h4>JavaScript Programming</h4>
              <p className="text-muted">Issued by National Cadet Corps</p>
              <button className="btn btn-warning w-100 mt-3">View Certificate</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Certificates;