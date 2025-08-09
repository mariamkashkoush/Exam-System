import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ExamServiceService } from '../../../exam/exam-service.service';
import { QuestionServiceService } from '../../../question/services/question-service.service';
import { StudentExamService } from '../services/studentexam.service';
import { StudentExamSession } from '../model/studentexam';
import { Exam } from '../../../exam/exam.model';

@Component({
  selector: 'app-take-exam',
  templateUrl: './take-exam.component.html',
  styleUrls: ['./take-exam.component.scss']
})
export class TakeExamComponent implements OnInit {
  session: StudentExamSession | null = null;
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private examService: ExamServiceService,
    private questionService: QuestionServiceService,
    private studentExamService: StudentExamService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.router.navigate(['/exams']);
      return;
    }

    this.studentExamService.loadSessionFromStorage(id);
    this.session = this.studentExamService.getSession();

    if (this.session?.completed) {
      this.router.navigate(['/exams']);
      return;
    }

    if (!this.session) {
      this.examService.getById(id).subscribe({
        next: (exam: Exam) => {
          this.questionService.getQuestionsByExamId(id).subscribe({
            next: (questions) => {
              this.studentExamService.startSession(exam, questions);
              this.session = this.studentExamService.getSession();
              this.loading = false;
            },
            error: () => this.router.navigate(['/exams'])
          });
        },
        error: () => this.router.navigate(['/exams'])
      });
    } else {
      this.loading = false;
    }
  }

  selectAnswer(choiceId: number): void {
    const q = this.session?.questions[this.session.currentQuestionIndex];
    if (q) this.studentExamService.selectChoice(q.id, choiceId);
  }

  next(): void {
    if (!this.session) return;
    const nextIndex = this.session.currentQuestionIndex + 1;
    if (nextIndex < this.session.questions.length) {
      this.studentExamService.setCurrentQuestionIndex(nextIndex);
      this.session = this.studentExamService.getSession();
    }
  }

  finish(): void {
    this.studentExamService.finishSession();
    this.router.navigate(['/exams']);
  }

  get currentQuestion() {
  return this.session?.questions?.[this.session?.currentQuestionIndex];
}

}
