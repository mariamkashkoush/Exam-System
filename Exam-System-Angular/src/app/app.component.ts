import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ExamListComponent } from './exam/exam-list/exam-list.component';
import { TestComponent } from './exam/test/test.component';

import { Login } from './auth/login/login';


import { ExamCardComponent } from './shared/exam-card/exam-card.component';
import { HomeComponent } from './pages/home/home.component';
import { AuthService } from './auth/services/auth.service';
import { ExamServiceService } from './exam/exam-service.service';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ExamListComponent,Login,TestComponent,ExamCardComponent,HomeComponent],

  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'Exam-System-Angular';

   private authService = inject(AuthService);
   private examService = inject(ExamServiceService)
   constructor(){
    
   }

  ngOnInit(): void {
    // Initialize user on app start
    this.authService.initializeUser().subscribe({
      next: (user) => console.log('User initialized:', user),
      error: (error) => console.log('No user session found')
    });

    this.examService.initialize()

  }
}
