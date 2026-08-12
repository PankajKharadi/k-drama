import { useState } from "react";
import "../css/Contact.css"
import emailjs from "@emailjs/browser";
export const Contact = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser({
      ...user,
      [name]: value,
    });
  };


  const handleSubmit = async(e) => {
    e.preventDefault();

    await emailjs
      .send(
        "service_z2cuwad",
        "template_so593wr",
        {
          name: user.name,
          email: user.email,
          subject: user.subject,
          message: user.message,
        },
        "6f74LAFlWVt7YWaLq"
      )
      .then(() => {
        alert("Message Sent Successfully!");
  
        setUser({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      })
      .catch((error) => {
        console.log(error);
        alert("Failed to send message.");
      });
  };

  return (
    <div className="contact-container">
      <form className="contact-form" onSubmit={handleSubmit}>
        <h1>Contact Us</h1>

        <input
          type="text"
          placeholder="Your Name"
          name="name"
          value={user.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          name="email"
          value={user.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          placeholder="Subject"
          name="subject"
          value={user.subject}
          onChange={handleChange}
          required
        />

        <textarea
          rows="6"
          placeholder="Write your message..."
          name="message"
          value={user.message}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

