import img1 from "../assets/images/image10.jpg";
import img2 from "../assets/images/image11.jpg";
import img3 from "../assets/images/image12.jpg";

function Testimonials() {
  return (
    <section className="container py-5">
      <h1 className="text-center fw-bold">Client Testimonials</h1>
      <p className="text-center text-white mb-5">
        What clients say about my work.
      </p>

      <div className="row g-4">
        <div className="col-md-4 d-flex">
          <div
           className="card shadow border-0 text-center p-4"
           style={{
             width: "100%",
             height: "420px"
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <img
             src={img1}
             style={{
               width: "110px",
               height: "110px",
               borderRadius: "50%",
               objectFit: "cover"
              }}
             />
            </div>
            <h4 className="mt-4">John Smith</h4>
            <p style={{ color: "#f5b301", fontSize: "22px" }}>★★★★★</p>
            <p className="text-white">Excellent work! The website was delivered on time with a clean and modern design.</p>
          </div>
        </div>

        <div className="col-md-4 d-flex">
          <div
           className="card shadow border-0 text-center p-4"
           style={{
             width: "100%",
             height: "420px"
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <img
             src={img2}
             style={{
               width: "110px",
               height: "110px",
               borderRadius: "50%",
               objectFit: "cover"
              }}
             />
            </div>
            <h4 className="mt-4">Emily Johnson</h4>
            <p style={{ color: "#f5b301", fontSize: "22px" }}>★★★★★</p>
            <p className="text-white">Professional developer with excellent coding skills and great communication.</p>
          </div>
        </div>

        <div className="col-md-4 d-flex">
          <div
           className="card shadow border-0 text-center p-4"
           style={{
             width: "100%",
             height: "420px"
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <img
             src={img3}
             style={{
               width: "110px",
               height: "110px",
               borderRadius: "50%",
               objectFit: "cover"
              }}
             />
            </div>
            <p style={{ color: "#f5b301", fontSize: "22px" }}>★★★★★</p>
            <p className="text-white">Highly recommended! Responsive design and quality work exceeded expectations.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;