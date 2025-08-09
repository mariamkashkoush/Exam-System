import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { UserInfo } from '../models/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink,ReactiveFormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  errorMessage = '';
  loginForm;
  user!:UserInfo
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router:Router
  ){
  this.loginForm = this.fb.group({
    email: ['', [Validators.required , Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });
    this.authService.initializeUser().subscribe({
      next: (user) => {console.log('User initialized:', user);
        if(user){
      console.log("dsafsafassadfsafsadsadf")
      console.log(this.user)
      if (this.authService.hasRole('Student', user)){
        console.log("-------------------------------------------")
        this.router.navigate(['/home'])
      }
    }},
      error: (error) => console.log('No user session found')
    });
   
    
  


  }

  onSubmit():void {
    if(this.loginForm.valid){
     
      
      this.authService.login(this.loginForm.value as {email: string; password: string})
      .subscribe({
        next:()=>this.router.navigate(['/home']),
        error: (e) => this.errorMessage = e.error.message || 'Login failed. Please try again.'
        
      });
    }
  }



}
