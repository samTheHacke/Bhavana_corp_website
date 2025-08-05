import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class login {
  loginData = {
    username: '',
    password: ''
  };

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
      this.authService.login(this.loginData).subscribe({
      next: () => {
        alert('Login successful');
         //store jwt in the cookie or session here fow dummy ...
        //if prod we can use HTTPonly cookies 
        this.router.navigate(['/dashboard']); // or wherever
      },
      error: () => {
        alert('Invalid credentials');
      }
    });
  }
     

}
