import { Component, OnInit } from '@angular/core';
import { combineLatest, filter, map, Observable } from 'rxjs';
import { ActivatedRoute, RouterLink} from '@angular/router';
import { UserExamResultService } from '../../services/user-exam-result.service';

import { CommonModule } from '@angular/common';
import { ExamServiceService } from '../../exam/exam-service.service';
import { Exam } from '../../exam/exam.model';
import { UserExamResult } from '../../question/model/user-exam-result';

@Component({
  selector: 'app-user-results',
  imports: [CommonModule,RouterLink],
  templateUrl: './user-results.component.html',
  styleUrl: './user-results.component.css'
})
export class UserResultsComponent implements OnInit {
  
  userId!:any;
  results$:any;
  exam!:Observable<Exam[]>;
   resultsWithExamTitle$!: Observable<(UserExamResult & { examName: string })[]>;

  constructor(private route:ActivatedRoute,
    private resultService:UserExamResultService,
    private examService:ExamServiceService){
    this.userId = this.route.snapshot.queryParamMap.get('id');
  }
  
  ngOnInit(): void {
    this.resultService.getAll().subscribe(error=>console.log("error have been ocuured aquiring the reulst"))
    this.results$ = this.resultService.results$
    this.exam = this.examService.exam$;

   this.resultsWithExamTitle$ = combineLatest([
      this.resultService.results$, // Observable<UserExamResult[]>
      this.examService.exam$      // Observable<Exam[]>
    ]).pipe(
      map(([results, exams]) => {
        return results
          .filter(r => r.userId === this.userId) // Filter results by userId
          .map(result => {
            console.log(result)
            const exam = exams.find(e => e.id === result.examId);
            console.log("----------------------------")
            console.log(exam)
            return {
              ...result,
              examName: exam ? exam.title : 'Unknown Exam'
            };
          });
      })
    );


  }

   

}
