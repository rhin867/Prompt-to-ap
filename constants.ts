
import { Question, Subject, QuestionType, QuestionStatus } from './types';

export const MOCK_QUESTIONS: Question[] = [
  {
    id: 1,
    number: 1,
    subject: Subject.PHYSICS,
    text: "A particle starts from origin at t=0 with velocity 5i m/s and moves in x-y plane under action of force which produces constant acceleration (3i + 2j) m/s². What is the y-coordinate of the particle at the instant its x-coordinate is 84m?",
    options: ["36m", "24m", "48m", "32m"],
    type: QuestionType.MCQ,
    correctAnswer: "36m",
    status: QuestionStatus.NOT_VISITED,
    timeSpent: 0,
    chapter: "Kinematics",
    difficulty: "Medium"
  },
  {
    id: 2,
    number: 2,
    subject: Subject.PHYSICS,
    text: "For an ideal gas, the pressure-volume relationship is given by P = kV². If the gas is expanded from V₀ to 2V₀, the work done is:",
    options: ["7kV₀³/3", "3kV₀³/2", "kV₀³/3", "5kV₀³/3"],
    type: QuestionType.MCQ,
    correctAnswer: "7kV₀³/3",
    status: QuestionStatus.NOT_VISITED,
    timeSpent: 0,
    chapter: "Thermodynamics",
    difficulty: "Hard"
  },
  {
    id: 3,
    number: 3,
    subject: Subject.CHEMISTRY,
    text: "The correct order of boiling points for the following compounds is: (I) H₂O, (II) H₂S, (III) H₂Se, (IV) H₂Te",
    options: ["I > IV > III > II", "I > II > III > IV", "IV > III > II > I", "I > III > IV > II"],
    type: QuestionType.MCQ,
    correctAnswer: "I > IV > III > II",
    status: QuestionStatus.NOT_VISITED,
    timeSpent: 0,
    chapter: "Chemical Bonding",
    difficulty: "Easy"
  },
  {
    id: 4,
    number: 4,
    subject: Subject.MATHEMATICS,
    text: "Find the value of k if the lines 2x + 3y + 1 = 0 and kx + 4y - 5 = 0 are perpendicular.",
    type: QuestionType.INTEGER,
    correctAnswer: "-6",
    status: QuestionStatus.NOT_VISITED,
    timeSpent: 0,
    chapter: "Coordinate Geometry",
    difficulty: "Easy"
  },
  {
    id: 5,
    number: 5,
    subject: Subject.MATHEMATICS,
    text: "The sum of the series 1 + 2 + 3 + ... + n is given by n(n+1)/2. What is the sum if n=100?",
    type: QuestionType.INTEGER,
    correctAnswer: "5050",
    status: QuestionStatus.NOT_VISITED,
    timeSpent: 0,
    chapter: "Sequences & Series",
    difficulty: "Easy"
  }
];
