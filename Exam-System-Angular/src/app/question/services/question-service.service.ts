import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { BehaviorSubject, Observable } from 'rxjs';
import { IQuestion } from '../model/iquestion';
import { HttpClient } from '@angular/common/http';
import { tap, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { get } from 'node:http';
@Injectable({
  providedIn: 'root'
})
export class QuestionServiceService {
basURL = environment.examApiUrlBase;
  private questionSubject = new BehaviorSubject<IQuestion[]>([]);
  question$ = this.questionSubject.asObservable();

  constructor(private http : HttpClient  ) { }

  getAllQuestions(): Observable<IQuestion[]> {
    return this.http.get<IQuestion[]>(this.basURL + environment.ExamApiRoutes.Question.getAll,{withCredentials:true} )
      .pipe(
        tap(question => {
          console.log('✅ Questions fetched:', question);
          this.questionSubject.next(question);
        }),
        catchError(err => {
          console.error('❌ Failed to fetch questions:', err);
          return throwError(() => err);
        })
      );
  }
  getQuestionById(id: number): Observable<IQuestion> {
    return this.http.get<IQuestion>(this.basURL+environment.ExamApiRoutes.Question.getById(id),{withCredentials:true})
      .pipe(
        tap(question => {
          console.log('✅ Question fetched by ID:', question);
        }),
        catchError(err => {
          console.error('❌ Failed to fetch question by ID:', err);
          return throwError(() => err);
        })
      );
  }
  addQuestion(question: IQuestion): Observable<IQuestion> {
    return this.http.post<IQuestion>(this.basURL + environment.ExamApiRoutes.Question.add, question,{withCredentials:true})
      .pipe(
        tap(newQuestion => {
          console.log('✅ Question added:', newQuestion);
          this.questionSubject.next([...this.questionSubject.value, newQuestion]);
        }),
        catchError(err => {
          console.error('❌ Failed to add question:', err);
          return throwError(() => err);
        })
      );
  }
  getQuestionsByExamId(examId: number): Observable<IQuestion[]> {
    return this.http.get<IQuestion[]>(this.basURL+environment.ExamApiRoutes.Question.getByExamId(examId),{withCredentials:true})
      .pipe(
        tap(questions => {
          console.log('✅ Questions fetched by Exam ID:', questions);
          questions.forEach(q=>q.choises.forEach(c=>console.log(c)))
          this.questionSubject.next(questions);
        }),
        catchError(err => {
          console.error('❌ Failed to fetch questions by Exam ID:', err);
          return throwError(() => err);
        })
      );
  }
  editQuestion(id: number, question: IQuestion): Observable<IQuestion> {
    return this.http.put<IQuestion>(this.basURL+ environment.ExamApiRoutes.Question.update(id), question,{withCredentials:true})
      .pipe(
        tap(updatedQuestion => {
          console.log('✅ Question updated:', updatedQuestion);
          const currentQuestions = this.questionSubject.value;
          const index = currentQuestions.findIndex(q => q.id === updatedQuestion.id);
          if (index !== -1) {
            currentQuestions[index] = updatedQuestion;
            this.questionSubject.next([...currentQuestions]);
          }
        }),
        catchError(err => {
          console.error('❌ Failed to update question:', err);
          return throwError(() => err);
        })
      );
  }
  deleteQuestion(id: number): Observable<void> {
    return this.http.delete<void>(this.basURL+environment.ExamApiRoutes.Question.delete(id),{withCredentials:true})
      .pipe(
        tap(() => {
          console.log('✅ Question deleted:', id);
          const currentQuestions = this.questionSubject.value.filter(q => q.id !== id);
          this.questionSubject.next(currentQuestions);
        }),
        catchError(err => {
          console.error('❌ Failed to delete question:', err);
          return throwError(() => err);
        })
      );
  }
}
