import { useEffect, useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import { getFeedback, Feedback } from "./actions/feedback";
import "./App.css";

export default function App() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);

  useEffect(() => {
    const data = getFeedback();
    setFeedbacks(data);
  }, []);

  return (
    <div className="container">
      <h1>Feedback Portal</h1>

      <FeedbackForm onAdd={setFeedbacks} />

      <FeedbackList feedbacks={feedbacks} />
    </div>
  );
}
