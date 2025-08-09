import { StudentExamService } from '../services/studentexam.service';
import { Component, OnInit } from '@angular/core';
import { Exam } from '../../../exam/exam.model';
import { ExamServiceService } from '../../../exam/exam-service.service';
import { Router } from '@angular/router';
import { ExamCardComponent } from '../../../layout/components/exam-card/exam-card.component';


@Component({
  selector: 'app-availabl-exams',
  templateUrl: './available-exams.component.html',
  styleUrls: ['./available-exams.component.scss'],
  imports: [ExamCardComponent]
})
export class AvailableExamsComponent implements OnInit {
  exams: Exam[] = [];
  completedMap: { [id: number]: boolean } = {};

  constructor(
    private examService: ExamServiceService,
    private studentExamService: StudentExamService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Get all exams from API
    this.examService.getAll().subscribe(exams => {
      this.exams = exams;
      this.loadCompletionStatus();
    });
  }

  //Load completed exams from localStorage
  loadCompletionStatus(): void {
    this.completedMap = {};
    this.exams.forEach(exam => {
      const sessionKey = `exam_session_${exam.id}`;
      const saved = localStorage.getItem(sessionKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.completed) {
          this.completedMap[exam.id] = true;
        }
      }
    });
  }

  isCompleted(examId: number): boolean {
    return this.completedMap[examId] === true;
  }

  takeExam(examId: number): void {
    this.router.navigate(['/exam', examId]);
  }
}
