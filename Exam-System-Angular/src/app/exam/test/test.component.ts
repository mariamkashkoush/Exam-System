import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { ExamServiceService } from '../exam-service.service';
import { Exam } from '../exam.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-test',
  imports: [CommonModule],
  templateUrl: './test.component.html',
  styleUrl: './test.component.css'
})
export class TestComponent implements OnInit {

   exams$: Observable<Exam[]>;
  
    constructor(private examService: ExamServiceService) {
      this.exams$ = this.examService.exam$;
    }
  
  
    ngOnInit(): void {
      this.examService.getAll();
    }
    
    deleteExam(id:number):void{
      console.log("hey")
      this.examService.delete(id);
    }
}
