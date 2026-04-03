import { useState } from "react";
import { addFeedback } from "../actions/feedback";

export default function FeedbackForm({ onAdd }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newFeedback = {
      name,
      message,
      date: new Date().toISOString(),
    };

    const saved = await addFeedback(newFeedback);

    onAdd(saved);

    setName("");
    setMessage("");
  };

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <h2>Send Feedback</h2>

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <textarea
        placeholder="Your Feedback"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />

      <button type="submit">Submit Feedback</button>
    </form>
  );
}