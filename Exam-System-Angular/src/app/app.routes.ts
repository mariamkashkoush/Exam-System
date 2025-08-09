import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import path from 'path';
import { HomeComponent } from './pages/home/home.component';
import { ExamListComponent } from './exam/exam-list/exam-list.component';

import { QuestionListComponent } from './question/question-list/question-list.component';
import { StudentAuthGuard } from './auth/services/auth.guard';
import { UserResultsComponent } from './User-results/user-results/user-results.component';

export const routes: Routes = [
  {
    path: 'auth',
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      {
        path: 'login',
        loadComponent: () => import('./auth/login/login').then((m) => m.Login),
      },
      {path: 'register', loadComponent: () => import('./auth/register/register').then(m => m.Register) }
    ],
  },

  {
    path: 'home',
    component: HomeComponent,
    canActivate: [StudentAuthGuard],
    data: { role: 'Student' },
    children: [
      { path: 'exam', component: ExamListComponent },
      { path: 'exam/:id', component: QuestionListComponent },
      { path: 'results', component: UserResultsComponent },
    ],
  },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'unauthorized', component: ExamListComponent },
];
