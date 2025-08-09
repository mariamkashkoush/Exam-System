import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ExamListComponent } from '../../exam/exam-list/exam-list.component';
import { SideBarComponent } from '../../layout/components/side-bar/side-bar.component';
import { NavBarComponent } from '../../layout/components/nav-bar/nav-bar.component';
import { RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';
import { UserInfo } from '../../auth/models/user';
import { AuthService } from '../../auth/services/auth.service';
import { CommonModule } from '@angular/common';


  @Component({
    selector: 'app-home',
    imports: [CommonModule,ExamListComponent,SideBarComponent,NavBarComponent,RouterOutlet],
    templateUrl: './home.component.html',
    styleUrl: './home.component.css'
  })
  export class HomeComponent {
    
    user$!:Observable<UserInfo|null>; 
    userId:any;
    userName:any;
    user:any; 
    
    constructor(private authService:AuthService){
      this.authService.initializeUser().subscribe({
      next: (user) => {console.log('User initialized:', user);this.user=user;this.userId=user.id;this.userName=user.username},
      error: (error) => console.log('No user session found')
    });
     
    }
    
    
   

  }
