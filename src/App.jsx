import { useEffect, useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import { getFeedback } from "./actions/feedback";
import "./App.css";

export default function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    loadFeedback();
  }, []);

  const loadFeedback = async () => {
    const data = await getFeedback();
    setFeedbacks(data);
  };

  const handleAdd = (newFeedback) => {
    setFeedbacks((prev) => [newFeedback, ...prev]);
  };

  return (
    <div className="container">
      <h1>Feedback Portal</h1>

      <FeedbackForm onAdd={handleAdd} />

      <FeedbackList feedbacks={feedbacks} />
    </div>
  );
}
