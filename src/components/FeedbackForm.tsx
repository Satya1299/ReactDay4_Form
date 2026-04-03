import { useState } from "react";
import { addFeedback, Feedback } from "../actions/feedback";

interface Props {
  onAdd: (feedbacks: Feedback[]) => void;
}

export default function FeedbackForm({ onAdd }: Props) {
  const [name, setName] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newFeedback: Feedback = {
      name,
      message,
      date: new Date().toISOString(),
    };

    const updated = addFeedback(newFeedback);
    onAdd(updated);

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
