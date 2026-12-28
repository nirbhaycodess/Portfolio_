// Edit these values anytime to update your DSA & Systems Snapshot card.
export interface DsaStats {
  problemsSolved: string;
  challengeLabel: string;
  leetcodeUrl: string;
  conceptsCleared: string[];
  latestSolved: {
    number: string;
    title: string;
    url: string;
  };
}

export const dsaStats: DsaStats = {
  problemsSolved: "22+",
  challengeLabel: "50-Day C++ Challenge",
  leetcodeUrl: "https://leetcode.com/u/nirbhaycodeess/",
  conceptsCleared: [
    "Arrays",
    "Strings",
    "Hashing",
    "Two Pointers",
    "Binary Search",
    "Recursion",
    "Linked Lists",
    "Stacks & Queues",
  ],
  latestSolved: {
    number: "#1365",
    title: "How Many Numbers Are Smaller Than the Current Number",
    url: "https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/",
  },
};

