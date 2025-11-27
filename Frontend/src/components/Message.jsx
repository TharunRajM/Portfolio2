import React, { useState } from "react";
import axios from "axios";
import { FaInstagram, FaLinkedin, FaFacebook } from 'react-icons/fa';

const Message = () => {
  const [formData, setFormData] = useState({
    email: "",
    text: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/reservation/send", formData, {
        withCredentials: true,
      });

      setMessage(res.data.message);
      setFormData({ email: "", text: "" });

      setTimeout(() => {
        setMessage("");
      }, 10000);


    } catch (err) {
      if (err.response && err.response.data.message) {
        setMessage(err.response.data.message);
      } else {
        setMessage("Something went wrong!");
      }

      setTimeout(() => {
        setMessage("");
      }, 10000);
    }
  };

  return (
    <div className="message_container">
      <div className="message">
        <form onSubmit={handleSubmit}>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="email_tag"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div>
            <input
              type="text"
              name="text"
              placeholder="Text"
              className="text_tag"
              value={formData.text}
              onChange={handleChange}
            />
          </div>
          <button type="submit">Send</button>
        </form>
        {message && <p>{message}</p>}
      </div>

      <div className="social_container">
        <h2>Connect with Me</h2>
        <div className="social_icons">
          <a href="https://www.instagram.com/vs_tharunraj/" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>
          <a href="https://www.linkedin.com/posts/mudavaththarun/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://www.facebook.com/vs_tharunraj/" target="_blank" rel="noopener noreferrer">
            <FaFacebook />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Message;
