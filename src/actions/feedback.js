export const getFeedback = async () => {
  const res = await fetch("http://localhost:5000/feedback");
  return res.json();
};

export const addFeedback = async (feedback) => {
  const res = await fetch("http://localhost:5000/feedback", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(feedback),
  });

  return res.json();
};