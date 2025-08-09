export interface ExamResult {
  examTitle: string;
  questions: {
    questionText: string;
    choices: {
      id: number;
      choiseText: string;
      isCorrect: boolean;
    }[];
    selectedChoiceId: number;
  }[];
  score: number;
}
