export interface Feedback {
  name: string;
  message: string;
  date: string;
}

const STORAGE_KEY = "feedbacks";

export const getFeedback = (): Feedback[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const addFeedback = (feedback: Feedback): Feedback[] => {
  const feedbacks = getFeedback();
  const updated = [feedback, ...feedbacks];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
};
