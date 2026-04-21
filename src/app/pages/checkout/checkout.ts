import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout.html'
})
export class CheckoutComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    public cartService: Cart,
    private router: Router
  ) {
    this.form = this.fb.group({
      name:    ['', Validators.required],
      email:   ['', [Validators.required, Validators.email]],
      address: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Orden enviada:', this.form.value);
      this.cartService.clear();
      this.router.navigate(['/']);
    }
  }
}