import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { StudentExamSession, StudentQuestion } from '../model/studentexam';
import { Exam } from '../../../exam/exam.model';
import { IQuestion } from '../../../question/model/iquestion';

@Injectable({
  providedIn: 'root'
})
export class StudentExamService {
  private currentSessionSubject = new BehaviorSubject<StudentExamSession | null>(null);
  session$ = this.currentSessionSubject.asObservable();

  constructor() {}

  //====Start a new exam session
  startSession(exam: Exam, questions: IQuestion[]): void {
    const studentQuestions: StudentQuestion[] = questions.map(q => ({
      ...q,
      selectedChoiceId: undefined,
      isAnswered: false,
      isCorrectAnswer: undefined,
      choises: q.choises.map(c => ({ ...c, isSelected: false }))
    }));

    const session: StudentExamSession = {
      exam,
      questions: studentQuestions,
      currentQuestionIndex: 0,
      completed: false,
      score: 0,
      startedAt: new Date()
    };

    this.currentSessionSubject.next(session);
    this.saveSessionToStorage(session); // Optional
  }

  //=========Load previous session from localStorage
  loadSessionFromStorage(examId: number): void {
    const stored = localStorage.getItem(`exam_session_${examId}`);
    if (stored) {
      const session: StudentExamSession = JSON.parse(stored);
      session.startedAt = new Date(session.startedAt);
      if (session.finishedAt) session.finishedAt = new Date(session.finishedAt);
      this.currentSessionSubject.next(session);
    }
  }

  //========Save session to localStorage
  saveSessionToStorage(session: StudentExamSession): void {
    localStorage.setItem(`exam_session_${session.exam.id}`, JSON.stringify(session));
  }

  // =============Select a choice
  selectChoice(questionId: number, choiceId: number): void {
    const session = this.currentSessionSubject.value;
    if (!session) return;

    const question = session.questions.find(q => q.id === questionId);
    if (!question) return;

    question.selectedChoiceId = choiceId;
    question.isAnswered = true;
    question.choises.forEach(c => {
      c.isSelected = c.id === choiceId;
    });

    this.currentSessionSubject.next({ ...session });
    this.saveSessionToStorage(session);
  }

  //===========Set current question index (for navigation)
  setCurrentQuestionIndex(index: number): void {
    const session = this.currentSessionSubject.value;
    if (!session) return;

    session.currentQuestionIndex = index;
    this.currentSessionSubject.next({ ...session });
    this.saveSessionToStorage(session);
  }

  //=========Finish exam and calculate score
  finishSession(): void {
    const session = this.currentSessionSubject.value;
    if (!session) return;

    let correct = 0;

    session.questions.forEach(q => {
      const selected = q.choises.find(c => c.id === q.selectedChoiceId);
      q.isCorrectAnswer = !!selected?.isCorrect;
      if (q.isCorrectAnswer) correct++;
    });

    session.score = Math.round((correct / session.questions.length) * 100);
    session.completed = true;
    session.finishedAt = new Date();

    this.currentSessionSubject.next({ ...session });
    this.saveSessionToStorage(session);
  }

  //==============Clear session from memory and storage
  clearSession(): void {
    const session = this.currentSessionSubject.value;
    if (session) {
      localStorage.removeItem(`exam_session_${session.exam.id}`);
    }
    this.currentSessionSubject.next(null);
  }

  //==================Get current session value (sync)
  getSession(): StudentExamSession | null {
    return this.currentSessionSubject.value;
  }
}
