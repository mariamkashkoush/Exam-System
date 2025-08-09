import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ExamResult } from '../model/exam-result';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './result.component.html',
  styleUrls: ['./result.component.scss']
})
export class ResultComponent implements OnInit {
  resultData!: ExamResult | null;

  constructor(private router: Router) {
    const nav = this.router.getCurrentNavigation();
    this.resultData = nav?.extras?.state?.['data'];
  }

  ngOnInit(): void {

    // console.log('Result Data:', this.resultData);
    if (!this.resultData) {
      // this.resultData = null;
      this.router.navigate(['/']);
    }
  }
}
