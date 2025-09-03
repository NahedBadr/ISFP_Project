// import { Component } from '@angular/core';
// import {
//   ReactiveFormsModule,
//   FormGroup,
//   FormControl,
//   Validators,
//   AbstractControl,
// } from '@angular/forms';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-register',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './register.component.html',
//   styleUrls: ['./register.component.scss'],
// })
// export class RegisterComponent {
//   registerForm = new FormGroup({
//     username: new FormControl('', [
//       Validators.required,
//       Validators.minLength(3),
//       Validators.maxLength(20),
//     ]),
//     email: new FormControl('', [Validators.required, Validators.email]),
//     password: new FormControl('', [
//       Validators.required,
//       Validators.minLength(6),
//       Validators.pattern(/^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*])[a-zA-Z\d!@#$%^&*]{6,}$/),
//     ]),
//     rePassword: new FormControl('', [Validators.required]),
//   });
// }

// //training calling api

// import { Component, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import {
//   ReactiveFormsModule,
//   FormBuilder,
//   FormGroup,
//   Validators,
//   AbstractControl,
// } from '@angular/forms';
// import { Router, RouterLink } from '@angular/router';
// import { HttpErrorResponse } from '@angular/common/http';

// import { Subscription } from 'rxjs';
// import { AuthService } from '../../auth/services/auth';

// @Component({
//   selector: 'app-register',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule, RouterLink],
//   templateUrl: './register.component.html',
//   styleUrls: ['./register.component.scss'],
// })
// export class RegisterComponent implements OnDestroy {
//   private readonly authService = inject(AuthService);
//   private readonly fb = inject(FormBuilder);
//   private readonly router = inject(Router);
//   private readonly platformId = inject(PLATFORM_ID);

//   registerForm: FormGroup = this.fb.group(
//     {
//       username: [null, [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
//       email: [null, [Validators.required, Validators.email]],
//       password: [
//         null,
//         [
//           Validators.required,
//           Validators.minLength(6),
//           Validators.pattern(/^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*])[a-zA-Z\d!@#$%^&*]{6,}$/),
//         ],
//       ],
//       rePassword: [null, [Validators.required]],
//     },
//     { validators: this.confirmPassword }
//   );

//   isLoading = false;
//   errorMessage = '';
//   success = false;
//   registSub?: Subscription;

//   registerSubmit(): void {
//     if (this.registerForm.valid) {
//       this.isLoading = true;
//       this.errorMessage = '';

//       const { username, email, password, rePassword } = this.registerForm.value;
//       this.registSub = this.authService
//         .register({
//           username,
//           email,
//           password,
//           confirmPassword: rePassword,
//         })
//         .subscribe({
//           next: (res) => {
//             console.log('Register response:', res);
//             this.success = true;
//             setTimeout(() => {
//               this.router.navigate(['/login']);
//             }, 1000);
//             this.isLoading = false;
//           },
//           error: (err: HttpErrorResponse) => {
//             console.error('Register error:', err);
//             this.errorMessage =
//               err.error?.message || err.message || 'Registration failed. Please try again.';
//             this.isLoading = false;
//           },
//         });
//     } else {
//       this.registerForm.markAllAsTouched();
//     }
//   }

//   ngOnDestroy(): void {
//     this.registSub?.unsubscribe();
//   }

//   confirmPassword(g: AbstractControl) {
//     return g.get('password')?.value === g.get('rePassword')?.value ? null : { mismatch: true };
//   }
// }

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslateModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  registerForm: FormGroup;

  constructor(private router: Router, private authService: AuthService) {
    this.registerForm = new FormGroup(
      {
        username: new FormControl('', [Validators.required, Validators.minLength(3)]),
        email: new FormControl('', [
          Validators.required,
          Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'),
        ]),
        password: new FormControl('', [Validators.required, Validators.minLength(6)]),
        repassword: new FormControl('', Validators.required),
      },
      { validators: this.passwordMatchValidator }
    );
  }

  passwordMatchValidator(control: AbstractControl) {
    const pass = control.get('password')?.value;
    const repass = control.get('repassword')?.value;
    return pass === repass ? null : { mismatch: true };
  }

  registerSubmit(): void {
    if (this.registerForm.valid) {
      const { username, password, email } = this.registerForm.value;

      this.authService.register({ username, password, email });

      alert('Registration successful ');
      this.router.navigateByUrl('/login');
    } else {
      alert('Please fill the form correctly ');
    }
  }
}
