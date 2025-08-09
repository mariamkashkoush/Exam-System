import { IQuestion } from './../../../question/model/iquestion';
import { Exam } from './../../../exam/exam.model';
import {  IChoices } from './../../../question/model/ichoices';

export interface StudentChoice extends IChoices {
  isSelected?: boolean; // Indicates if student selected this choice
}

export interface StudentQuestion extends IQuestion {
  choises: StudentChoice[];        
  selectedChoiceId?: number;            
  isAnswered?: boolean;               
  isCorrectAnswer?: boolean;            
}

export interface StudentExamSession {
  exam: Exam;                           
  questions: StudentQuestion[];         
  currentQuestionIndex: number;         
  completed: boolean;                   
  score: number;                        
  startedAt: Date;                      
  finishedAt?: Date;                   
}
