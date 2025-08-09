import { CommonModule } from '@angular/common';
import { Component,  Input,  OnInit } from '@angular/core';
import { QuestionServiceService } from '../services/question-service.service';
import { ActivatedRoute } from '@angular/router';
import { IQuestion } from '../model/iquestion';
import {FormGroup, FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import { UserExamResultService } from '../../services/user-exam-result.service';
import { UserExamResult } from '../model/user-exam-result';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/services/auth.service';


@Component({
  selector: 'app-question-list',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './question-list.component.html',
  styleUrl: './question-list.component.css'
})
export class QuestionListComponent implements OnInit {

  examId!: number;
  questions: IQuestion[] = [];
  quizForm!: FormGroup;
  score: number | null = null;
  result!:UserExamResult;
  user:any;
  
 
  constructor(
    private fb: FormBuilder,
    private questionService: QuestionServiceService,
    private route: ActivatedRoute,
    private resutlService:UserExamResultService,
    private router: Router,
    private authService:AuthService

  ) {
    this.examId = Number(this.route.snapshot.paramMap.get('id'));
  }

  ngOnInit(): void {
    this.authService.initializeUser().subscribe({
      next: (user) => {console.log('User initialized:', user);this.user=user},
      error: (error) => console.log('No user session found')
    });

    this.questionService.getQuestionsByExamId(this.examId).subscribe({
      next: (data) => {
        this.questions = data;
        this.buildForm();
      },
      error: (err) => {
        console.error('Failed to load questions', err);
      }
    });
  }

  buildForm() {
    const group: { [key: string]: any } = {};

    this.questions.forEach(question => {
      group[question.id] = [null, Validators.required]; 
    });

    this.quizForm = this.fb.group(group);
  }

  submitAnswers() {
    if (this.quizForm.invalid) {
      alert('Please answer all questions before submitting.');
      return;
    }

    let correctCount = 0;

    this.questions.forEach(q => {
      const selectedChoiceId = this.quizForm.value[q.id];
      const correctChoice = q.choises.find(c => c.isCorrect);

      if (correctChoice && correctChoice.id === selectedChoiceId) {
        correctCount++;
      }
    });

    this.result={
      examId:this.examId,
      score : correctCount,
      userId:this.user.id ,

    }
    console.log(this.result)
    
    this.resutlService.create(this.result).subscribe({
    next: () => {
      console.log('🎉 Result submitted successfully!');
      // ✅ Redirect on success
      this.router.navigate(["/home/exam"]); 
    },
    error: (err:any) => {
      console.error('❌ Failed to submit result:', err);
      alert('Failed to submit result. Please try again.');
    }
  });
    
    
  }


}