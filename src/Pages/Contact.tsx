import React, { useState } from "react";
import "../Components/Design_Sheet.css"; 

const Form: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        // Safely handle JSON or plain text error
        let errorMsg = "Failed to submit";
        const contentType = response.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
          const errorData = await response.json();
          errorMsg = errorData.message || errorMsg;
        } else {
          errorMsg = await response.text();
        }

        throw new Error(errorMsg);
      }

      alert("✅ Message sent successfully!");
    
    } catch (error: any) {
      alert("❌ " + (error.message || "Something went wrong. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <h2>SCHEDULE YOUR APPOINTMENT</h2>
        <p>
          Welcome to Hulm, your trusted platform for seamless and secure
          communication.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-row double">
            <input name="name" type="text" placeholder="Name" required />
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              required
            />
          </div>

          <textarea
            name="message"
            rows={5}
            placeholder="Please type your message here"
            required
          ></textarea>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>

      </div>
    </div>
  );
  
};
    

export default Form;

