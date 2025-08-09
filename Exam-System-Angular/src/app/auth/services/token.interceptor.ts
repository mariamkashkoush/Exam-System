import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";


@Injectable()
export class TokenInterceptor implements HttpInterceptor {

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        const token = localStorage.getItem('currentUser');

        if(token){
            const parsedToken = JSON.parse(token);
            const cloned = req.clone({
                setHeaders: {
                    Authorization: `Bearer ${parsedToken.token}`
                }
            });
            return next.handle(cloned);
        }
        return next.handle(req);

}


} 