import { inject, Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from "@angular/router";
import { catchError, map, Observable, of, switchMap, take } from "rxjs";
import { AuthService } from "./auth.service";

@Injectable({
  providedIn: 'root',
})
export class StudentAuthGuard implements CanActivate {
  private authService = inject(AuthService);
  private router = inject(Router);

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> {
    return this.authService.currentUser$.pipe(
      take(1),
      switchMap((user) => {
        if (user) {
          if (this.authService.hasRole('Student', user)) {
            return of(true);
          } 
          
          else {
            console.log('Invalid role. Redirecting to unauthorized...');
            return of(this.router.createUrlTree(['/unauthorized']));
          }
        }

        // Try loading user from server if not in memory
        return this.authService.loadCurrentUser().pipe(
          map((loadedUser) => {
            if (loadedUser && this.authService.hasRole('Student', loadedUser)) {
              return true;
            }

            if (!loadedUser) {
              console.log('No user loaded. Redirecting to login...');
              return this.router.createUrlTree(['auth/login']);
            }

            console.log('Invalid role after loading. Redirecting to unauthorized...');
            return this.router.createUrlTree(['/unauthorized']);
          }),
          catchError((err) => {
            console.error('Error loading user:', err); 
            return of(this.router.createUrlTree(['auth/login']));
          })
        );
      })
    );
  }
}
