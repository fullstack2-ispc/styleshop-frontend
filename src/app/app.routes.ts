import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Shop } from './pages/shop/shop';
import { ProductDetailComponent } from './pages/product-detail/product-detail';
import { CartComponent } from './pages/cart/cart';
import { CheckoutComponent } from './pages/checkout/checkout';
import { Login } from './pages/login/login';

export const routes: Routes = [
  { path: '',          component: Home },
  { path: 'shop',      component: Shop },
  { path: 'product/:id', component: ProductDetailComponent },
  { path: 'cart',      component: CartComponent },
  { path: 'checkout',  component: CheckoutComponent },
  { path: 'login',     component: Login },
  { path: '**',        redirectTo: '' }
];