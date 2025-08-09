import { Component, inject, OnInit } from '@angular/core';
import { ExamServiceService } from '../exam-service.service';
import { Observable } from 'rxjs';
import { Exam } from '../exam.model';
import { CommonModule } from '@angular/common';
import { ExamCardComponent } from '../../shared/exam-card/exam-card.component';

@Component({
  selector: 'app-exam-list',
  imports: [CommonModule,ExamCardComponent],
  templateUrl: './exam-list.component.html',
  styleUrl: './exam-list.component.css'
})
export class ExamListComponent implements OnInit {
  exams$: Observable<Exam[]>;

  constructor(private examService: ExamServiceService) {
    this.exams$ = this.examService.exam$;
  }


  ngOnInit(): void {
    this.examService.getAll().subscribe();
    
   
  }
  
  deleteExam(id:number):void{
    console.log("hey")
    this.examService.delete(id);
  }

}
