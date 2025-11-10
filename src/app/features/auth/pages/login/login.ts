import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Auth } from '../../../../core/services/auth';
@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  form: FormGroup;
  error?: string;
  constructor(private fb: FormBuilder, private auth: Auth) {
    this.form = this.fb.group({
      username: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.form.valid) {
      this.auth.login(this.form.value).subscribe({
        next: () => console.log('Login correcto ✅'),
        error: () => this.error = 'Usuario o contraseña incorrectos'
      });
    } else {
      this.form.markAllAsTouched();
    }
  }

  onForgotPassword() {
    console.log('Redirigir a recuperación de contraseña');
  }
}
