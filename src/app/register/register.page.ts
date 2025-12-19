import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false,
})
export class RegisterPage implements OnInit {

  registerForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.registerForm = this.fb.group(
      {
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmarPassword: ['', Validators.required]
      },
      {
        validators: this.passwordsIguales
      }
    );
  }

  passwordsIguales(form: FormGroup) {
    const pass = form.get('password')?.value;
    const confirmPass = form.get('confirmarPassword')?.value;

    return pass === confirmPass ? null : { noCoinciden: true };
  }

  registrar() {
    if (this.registerForm.valid) {
      console.log('Formulario válido');
      console.log('Correo:', this.registerForm.value.email);
      console.log('Contraseña:', this.registerForm.value.password);
      console.log('Confirmar Contraseña:', this.registerForm.value.confirmarPassword);
    }
  }
}
