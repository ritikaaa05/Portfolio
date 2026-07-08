import { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_f1f0ayt",
        "template_bv1uruq",
        form.current,
        "r4GPXS8QhXJVH4h9_"
      )
      .then(
        () => {
          alert("Message Sent Successfully!");
          form.current.reset();
        },
        (error) => {
          alert("Failed to send message");
          console.log(error);
        }
      );
  };

  return (
    <section id="contact" className="container py-5">
      <h1 className="text-center fw-bold">Contact Me</h1>
      <p className="text-center text-white mb-5">
        Have a question or want to work together? Feel free to contact me.
      </p>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="shadow p-4 h-100" style={{ textAlign: "left", minHeight: "430px" }}>
            <h3 className="mb-4">Get In Touch</h3>
            <p>📍 Lucknow, Uttar Pradesh</p>
            <p>✉️ ritikasingha05@gmail.com</p>
            <p>📞 +91 9235798614</p>
            <p>🌐 Portfolio Website</p>
          </div>
        </div>

        <div className="col-md-8">
          <form
            ref={form}
            onSubmit={sendEmail}
            className="shadow p-4 h-100"
            style={{ minHeight: "430px" }}
          >
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="d-block text-start fw-semibold">Full Name</label>
                <input
                  type="text"
                  name="from_name"
                  className="form-control"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="d-block text-start fw-semibold">Email</label>
                <input
                  type="email"
                  name="from_email"
                  className="form-control"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="d-block text-start fw-semibold">Subject</label>
              <input
                type="text"
                name="subject"
                className="form-control"
                placeholder="Enter subject"
                required
              />
            </div>

            <div className="mb-3">
              <label className="d-block text-start fw-semibold">Message</label>
              <textarea
                name="message"
                className="form-control"
                rows="5"
                placeholder="Write your message..."
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary">
              ✈ Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;