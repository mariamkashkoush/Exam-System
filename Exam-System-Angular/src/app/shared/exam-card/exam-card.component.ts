import { Component, Input } from '@angular/core';
import { Exam } from '../../exam/exam.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-exam-card',
  imports: [RouterLink],
  templateUrl: './exam-card.component.html',
  styleUrl: './exam-card.component.css'
})
export class ExamCardComponent {

  
  @Input() exam!:Exam;
  constructor(){
   
  }
}
