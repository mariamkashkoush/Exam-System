import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment.development';
import { AddUpdateExam, Exam } from './exam.model';

@Injectable({
  providedIn: 'root'
})
export class ExamServiceService {
  private apiUrl = environment.examApiUrlBase;
  private examSubject = new BehaviorSubject<Exam[]>([]);
  exam$ = this.examSubject.asObservable();

  constructor(private http: HttpClient) { }

  // 📖 Read: Return Observable
  getAll(): Observable<Exam[]> {
    return this.http.get<Exam[]>(this.apiUrl + environment.ExamApiRoutes.exams.getAll,{withCredentials:true})
      .pipe(
        tap(exams => {
          console.log('✅ Exams fetched:', exams);
          this.examSubject.next(exams);
        }),
        catchError(err => {
          if (err.status === 404) {
            console.warn('⚠️ No exams found (404)');
            this.examSubject.next([]);
            return of([]); // Return empty list
          } else {
            console.error('❌ Failed to fetch exams:', err);
            return throwError(() => err);
          }
        })
      );
  }

  getById(id: number): Observable<Exam> {
    const cachedExam = this.examSubject.value.find(e => e.id === id);
    if (cachedExam) {
      console.log('📦 Found exam in cache:', cachedExam);
      return of(cachedExam);
    } else {
      console.log('🌐 Fetching exam from API...');
      return this.http.get<Exam>(this.apiUrl + environment.ExamApiRoutes.exams.getById(id),{withCredentials:true})
        .pipe(
          catchError(err => {
            console.error(`❌ Failed to fetch exam with id ${id}:`, err);
            return throwError(() => err);
          })
        );
    }
  }

  // ✏️ Mutate: Auto-subscribe
  create(exam: AddUpdateExam): void {
    this.http.post<Exam>(this.apiUrl + environment.ExamApiRoutes.exams.add, exam,{withCredentials:true})
      .pipe(
        tap(newExam => {
          console.log('✅ Exam created:', newExam);
          this.getAll();
        }),
        catchError(err => {
          console.error('❌ Failed to create exam:', err);
          return throwError(() => err);
        })
      )
      .subscribe();
  }

  update(id: number, exam: AddUpdateExam): void {
    this.http.put<Exam>(this.apiUrl + environment.ExamApiRoutes.exams.update(id), exam,{withCredentials:true})
      .pipe(
        tap(updatedExam => {
          console.log('✅ Exam updated:', updatedExam);
          const updatedExams = this.examSubject.value.map(e =>
            e.id === id ? { ...e, ...updatedExam } : e
          );
          this.examSubject.next(updatedExams);
        }),
        catchError(err => {
          console.error(`❌ Failed to update exam with id ${id}:`, err);
          return throwError(() => err);
        })
      )
      .subscribe();
  }

  delete(id: number): void {
    this.http.delete<void>(
      this.apiUrl + environment.ExamApiRoutes.exams.delete(id),{withCredentials:true},
       // For plain text response
    )
    .pipe(
      tap(() => {
        console.log(`✅ Deleted exam with id: ${id}`);
        const updatedExams = this.examSubject.value.filter(e => e.id !== id);
        this.examSubject.next(updatedExams);
      }),
      catchError(err => {
        console.error(`❌ Failed to delete exam with id ${id}:`, err);
        return throwError(() => err);
      })
    )
    .subscribe();
  }

  initialize():any{
    this.getAll().subscribe()
  }
}
