import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }
   readonly validUsername = 'emilys';
  readonly validPassword = 'emilyspass';

 onSubmit() {
 
   console.log('onSubmit called');

    // Check if form is valid
    if (this.loginForm.invalid) {
      alert('Please fill in both fields');
      return;
    }

    const formData = this.loginForm.value;
    const username = formData.username;
    const password = formData.password;

    // Dummy validation against predefined credentials
   // if (username === this.validUsername && password === this.validPassword) {
    //  alert('Login successful');
     // this.router.navigate(['/dashboard']); // Navigate on success
    //} else {
     // alert('Invalid inputs'); // Show error on failure
   // }

    
    
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    this.http.post('https://dummyjson.com/auth/login', formData, { headers })
      .subscribe({
        next: (res: any) => {
          alert(res?.message || 'Login successful');
          this.router.navigate(['/dashboard']);
        },
        error: (err: any) => {
          alert(err?.error?.message || 'Login failed');
          console.error('ERROR:', err);
        }
      });
    
  }
}