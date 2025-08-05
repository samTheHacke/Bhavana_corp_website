// auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private router: Router, private http: HttpClient) {}

  canActivate(): Promise<boolean> {
    //basically check here if the user is authenticated or not ..we can check usin gjwt with its expire time
    //below is just one backedn call to check which is dummy 
    return this.http.get('https://localhost:5001/api/auth/check', { withCredentials: true })
      .toPromise()
      .then(() => true)
      .catch(() => {
        this.router.navigate(['/login']);
        return false;
      });
  }
}
