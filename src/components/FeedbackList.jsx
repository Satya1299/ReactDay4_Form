export default function FeedbackList({ feedbacks }) {
  return (
    <div className="feedback-list">
      <h2>User Feedback</h2>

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
