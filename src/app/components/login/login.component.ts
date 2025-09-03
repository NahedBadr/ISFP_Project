import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslateModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  private router = inject(Router);
  public authService = inject(AuthService);

  loginForm: FormGroup;

  constructor() {
    this.loginForm = new FormGroup({
      username: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required),
      email: new FormControl('', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'),
      ]),
    });
  }

  loginSubmit(): void {
    // name
    const { username, password, email } = this.loginForm.value;

    const ok = this.authService.login(username, password, email);

    if (ok) {
      this.router.navigateByUrl('/products');
    } else {
      alert('Invalid username or password');
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigateByUrl('/login');
  }
}

// training  calling api

// import { Component, inject, PLATFORM_ID } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { Router, RouterLink } from '@angular/router';
// import { HttpErrorResponse } from '@angular/common/http';
// import { isPlatformBrowser } from '@angular/common';
// import { AuthService } from '../../Services/auth.service';

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule, RouterLink],
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.scss']
// })
// export class LoginComponent {
//   private readonly authService = inject(AuthService);
//   private readonly fb = inject(FormBuilder);
//   private readonly router = inject(Router);
//   private readonly platformId = inject(PLATFORM_ID);

//   loginForm: FormGroup = this.fb.group({
//     username: [null, [Validators.required]],
//     password: [null, [Validators.required, Validators.minLength(6)]]
//   });

//   isLoading = false;
//   errorMessage = '';

//   loginSubmit(): void {
//     if (this.loginForm.valid) {
//       this.isLoading = true;
//       this.errorMessage = '';

//       this.authService.login(this.loginForm.value).subscribe({
//         next: (res) => {
//           if (isPlatformBrowser(this.platformId)) {
//             localStorage.setItem('userToken', res.token);
//           }
//           this.authService.userData = res.user;
//           this.router.navigate(['/products']);
//           this.isLoading = false;
//         },
//         error: (err: HttpErrorResponse) => {
//           this.errorMessage = err.error.message || 'Login failed';
//           this.isLoading = false;
//         }
//       });
//     } else {
//       this.loginForm.markAllAsTouched();
//     }
//   }
// }
