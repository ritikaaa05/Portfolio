function Contact() {
  return (
    <section className="container py-5">
      <h1 className="text-center fw-bold">Contact Me</h1>
      <p className="text-center text-muted mb-5">
        Have a question or want to work together? Feel free to contact me.
      </p>

      <div className="row g-4">
        <div className="col-md-4">
         <div
            className="shadow p-4 h-100"
            style={{
              textAlign: "left",
              minHeight: "430px"
            }}
       >
            <h3 className="mb-4">Get In Touch</h3>
            <p>📍 New York, USA</p>
            <p>✉️ ritika@example.com</p>
            <p>📞 +1 9235798614</p>
            <p>🌐 www.portfolio.com</p>
          </div>
        </div>

        <div className="col-md-8">
          <div
             className="shadow p-4 h-100"
             style={{
               minHeight: "430px"
            }}
>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="d-block text-start fw-semibold">Full Names</label>
                <input
                  className="form-control"
                  placeholder="Enter your name"
                  style={{ textAlign: "left" }}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="d-block text-start fw-semibold">Email</label>
                <input
                  className="form-control"
                  placeholder="Enter your email"
                  style={{ textAlign: "left" }}
/               >

              </div>
            </div>

            <div className="mb-3">
              <label className="d-block text-start fw-semibold">Subject</label>
              <input
                className="form-control"
                placeholder="Enter subject"
                style={{ textAlign: "left" }}
              />
            </div>

            <div className="mb-3">
              <label className="d-block text-start fw-semibold">Message</label>
              <textarea
                 className="form-control"
                 rows="5"
                 placeholder="Write your message..."
                 style={{ textAlign: "left" }}
              ></textarea>
            </div>

            <button className="btn btn-primary">✈ Send Message</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;