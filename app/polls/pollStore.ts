// Simple in-memory poll store for demo purposes
export type Poll = {
  id: string;
  question: string;
  options: string[];
};

let polls: Poll[] = [];

export function addPoll(question: string, options: string[]): Poll {
  const poll: Poll = {
    id: Math.random().toString(36).substr(2, 9),
    question,
    options,
  };
  polls.push(poll);
  return poll;
}

export function getPolls(): Poll[] {
  return polls;
}
