import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { BehaviorSubject, catchError, Observable, of, tap, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { UserExamResult } from '../question/model/user-exam-result';

@Injectable({
  providedIn: 'root'
})
export class UserExamResultService {


   private apiUrl = environment.examApiUrlBase;
  private resultSubject = new BehaviorSubject<UserExamResult[]>([]);
  results$ = this.resultSubject.asObservable();

  constructor(private http: HttpClient) { }


  getAll(): Observable<UserExamResult[]> {
    return this.http.get<UserExamResult[]>(this.apiUrl + environment.ExamApiRoutes.UserExamResult.getAll,{withCredentials:true})
      .pipe(
        tap(results => {
          console.log('✅ Exams fetched:', results);
          this.resultSubject.next(results);
        }),
        catchError(err => {
          if (err.status === 404) {
            console.warn('⚠️ No exams found (404)');
            this.resultSubject.next([]);
            return of([]); // Return empty list
          } else {
            console.error('❌ Failed to fetch exams:', err);
            return throwError(() => err);
          }
        })
      );
  }

 

  
 create(result: UserExamResult): Observable<UserExamResult> {
  return this.http.post<UserExamResult>(
    this.apiUrl + environment.ExamApiRoutes.UserExamResult.add,
    result,
    {withCredentials:true}
  ).pipe(
    tap(newExam => {
      console.log('✅ Exam created:', newExam);
      this.getAll(); // Optional: refresh cached list
    }),
    catchError(err => {
      console.error('❌ Failed to create exam:', err);
      return throwError(() => err);
    })
  );
}

 

}
