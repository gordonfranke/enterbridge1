import { Routes } from '@angular/router';
import { Products } from './products/products';
import { Home } from './home/home';
import { Product } from './product/product';

export const routes: Routes = [
    { path: '', component : Home }, 
    { path: 'products', component : Products },
    { path: 'product/:id', component : Product }
];
