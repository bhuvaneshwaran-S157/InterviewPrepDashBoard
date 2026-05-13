// ===== SAMPLE DATA =====

const DSA_TOPICS = [
  { id: 1, name: "Arrays", solved: 35, total: 50, difficulty: "easy" },
  { id: 2, name: "Linked Lists", solved: 20, total: 35, difficulty: "medium" },
  { id: 3, name: "Trees & BST", solved: 18, total: 40, difficulty: "medium" },
  { id: 4, name: "Dynamic Programming", solved: 10, total: 50, difficulty: "hard" },
  { id: 5, name: "Graphs", solved: 12, total: 45, difficulty: "hard" },
  { id: 6, name: "Sorting & Searching", solved: 28, total: 30, difficulty: "easy" },
  { id: 7, name: "Recursion & Backtracking", solved: 15, total: 35, difficulty: "medium" },
  { id: 8, name: "Stacks & Queues", solved: 22, total: 30, difficulty: "easy" },
  { id: 9, name: "Heaps & Priority Queue", solved: 8, total: 25, difficulty: "medium" },
  { id: 10, name: "Tries", solved: 5, total: 20, difficulty: "hard" },
  { id: 11, name: "Bit Manipulation", solved: 10, total: 20, difficulty: "medium" },
  { id: 12, name: "Sliding Window", solved: 14, total: 20, difficulty: "easy" },
];

const AI_QUESTIONS = {
  Google: [
    { tag: "Arrays / Hard", q: "Given an array of integers, find the maximum sum subarray of size K." },
    { tag: "Trees / Medium", q: "Serialize and deserialize a binary tree." },
    { tag: "DP / Hard", q: "Find the minimum number of coins to make a given amount." },
    { tag: "System Design", q: "Design Google Search autocomplete system." },
  ],
  Amazon: [
    { tag: "Arrays / Medium", q: "Find the K most frequent elements in an array." },
    { tag: "Graphs / Hard", q: "Find the shortest path in a weighted graph using Dijkstra's algorithm." },
    { tag: "DP / Medium", q: "Longest Increasing Subsequence." },
    { tag: "System Design", q: "Design Amazon's product recommendation system." },
  ],
  Microsoft: [
    { tag: "Strings / Medium", q: "Find all anagrams of a pattern in a string." },
    { tag: "Trees / Medium", q: "Lowest Common Ancestor of a Binary Tree." },
    { tag: "DP / Hard", q: "Edit distance between two strings." },
    { tag: "System Design", q: "Design a distributed cache system." },
  ],
  Meta: [
    { tag: "Graphs / Hard", q: "Clone a graph with random pointers." },
    { tag: "Arrays / Medium", q: "Merge K sorted arrays efficiently." },
    { tag: "DP / Medium", q: "Word Break Problem." },
    { tag: "System Design", q: "Design Facebook's News Feed system." },
  ],
  Apple: [
    { tag: "Arrays / Easy", q: "Two Sum – find indices of two numbers that add to target." },
    { tag: "Trees / Hard", q: "Binary Tree Maximum Path Sum." },
    { tag: "Strings / Medium", q: "Longest Palindromic Substring." },
    { tag: "System Design", q: "Design Apple's iCloud storage system." },
  ],
};

const ROADMAPS = {
  Google: [
    "Master Arrays, Strings, and Hashing (2 weeks)",
    "Trees, Graphs, and BFS/DFS (2 weeks)",
    "Dynamic Programming – Patterns (3 weeks)",
    "System Design – Scalability basics (1 week)",
    "Mock interviews on LeetCode Hard (ongoing)",
  ],
  Amazon: [
    "Focus on Leadership Principles (STAR method)",
    "Arrays, Linked Lists, Trees (2 weeks)",
    "OOP Design Patterns (1 week)",
    "System Design – Distributed Systems (2 weeks)",
    "Practice Amazon-tagged LeetCode problems",
  ],
  Microsoft: [
    "Data Structures fundamentals (1 week)",
    "Recursion and Backtracking (1 week)",
    "Graphs and Shortest Paths (2 weeks)",
    "Low-Level Design (OOP) (1 week)",
    "Behavioral – Growth Mindset stories",
  ],
  Meta: [
    "Arrays, Strings, Two Pointers (2 weeks)",
    "Graphs – BFS/DFS/Union Find (2 weeks)",
    "Dynamic Programming (2 weeks)",
    "System Design – Social Networks (1 week)",
    "Speed coding practice – 45 min per problem",
  ],
};

const BEHAVIORAL_TIPS = [
  "Use the STAR method: Situation, Task, Action, Result for every answer.",
  "Prepare 5–7 strong stories that can be adapted to multiple questions.",
  "Show ownership: Use 'I' not 'we' when describing your contributions.",
  "Quantify your impact: 'Reduced load time by 40%' beats 'improved performance'.",
  "Research the company's values and align your stories to them.",
  "Practice out loud – behavioral answers sound different when spoken vs written.",
  "Prepare a strong answer for 'Tell me about yourself' – it sets the tone.",
];

const QUOTES = [
  "The secret of getting ahead is getting started. – Mark Twain",
  "Hard work beats talent when talent doesn't work hard. – Tim Notke",
  "Every expert was once a beginner. Keep going!",
  "Code is like humor. When you have to explain it, it's bad. – Cory House",
  "The best time to start was yesterday. The next best time is now.",
  "Push yourself, because no one else is going to do it for you.",
  "Dream it. Wish it. Do it.",
];

const TODAY_SCHEDULE = [
  { time: "9:00 AM", task: "Solve 3 Array problems" },
  { time: "11:00 AM", task: "Study Dynamic Programming" },
  { time: "2:00 PM", task: "Mock Interview – Google" },
  { time: "4:00 PM", task: "Review System Design notes" },
  { time: "6:00 PM", task: "Pomodoro – Revision session" },
];
