import { Component, inject, Input } from '@angular/core';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-nav-bar',
  imports: [],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent {

  authService = inject(AuthService);
  @Input() username!:string;

  logout(){
    this.authService.logout().subscribe({
      next:()=>console.log("loged out"),
      error:()=>console.log("errrrrrrrrrrrrrrrrror")}
    );
  }
}
