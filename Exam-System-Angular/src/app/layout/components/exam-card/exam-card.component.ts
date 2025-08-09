import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Exam } from '../../../exam/exam.model';

@Component({
  selector: 'app-exam-card',
  templateUrl: './exam-card.component.html',
  styleUrls: ['./exam-card.component.scss']
})
export class ExamCardComponent {
  @Input() exam!: Exam;

  @Input() completed: boolean = false;
  
  @Input() score?: number;                  
  //show score
  @Input() isResultCard: boolean = false;    

  @Output() action = new EventEmitter<void>(); 

  onCardAction(): void {
    this.action.emit();
  }
}
