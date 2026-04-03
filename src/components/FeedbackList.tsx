import { Feedback } from "../actions/feedback";

interface Props {
  feedbacks: Feedback[];
}

export default function FeedbackList({ feedbacks }: Props) {
  return (
    <div className="feedback-list">
      <h2>User Feedback</h2>

      {feedbacks.length === 0 && <p>No feedback yet.</p>}

      {feedbacks.map((fb, index) => (
        <div key={index} className="feedback-card">
          <h4>{fb.name}</h4>
          <p>{fb.message}</p>
          <small>{new Date(fb.date).toLocaleString()}</small>
        </div>
      ))}
    </div>
  );
}
