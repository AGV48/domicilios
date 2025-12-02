import { Routes } from '@angular/router';
import { Home } from './features/pages/home/home';
import { Prices } from './features/pages/prices/prices';

export const routes: Routes = [
    {
        path: '',
        component: Home,
        pathMatch: 'full'
    },
    {
        path: 'prices',
        component: Prices,
        pathMatch: 'full'
    }
];
