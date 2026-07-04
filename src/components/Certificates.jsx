import img1 from "../assets/images/image7.jpg";
import img2 from "../assets/images/image8.jpg";
import img3 from "../assets/images/image9.jpg";

function Certificates() {
  return (
    <section className="container py-5">
      <h1 className="text-center fw-bold">My Certificates</h1>
      <p className="text-center text-muted mb-5">
        Professional certifications and achievements.
      </p>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow border-0">
            <img src={img1} className="card-img-top" style={{height:"250px", objectFit:"cover"}} />
            <div className="card-body">
              <h4>Full Stack Web Development</h4>
              <p className="text-muted">Issued by ABC Academy</p>
              <button className="btn btn-primary w-100 mt-3">View Certificate</button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow border-0">
            <img src={img2} className="card-img-top" style={{height:"250px", objectFit:"cover"}} />
            <div className="card-body">
              <h4>React Development</h4>
              <p className="text-muted">Issued by XYZ Institute</p>
              <button className="btn btn-success w-100 mt-3">View Certificate</button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow border-0">
            <img src={img3} className="card-img-top" style={{height:"250px", objectFit:"cover"}} />
            <div className="card-body">
              <h4>JavaScript Programming</h4>
              <p className="text-muted">Issued by Tech Learning</p>
              <button className="btn btn-warning w-100 mt-3">View Certificate</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Certificates;