import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';

export const routes: Routes = [
    {
        path: '',
        component: MainLayout,
        children: [
            {
                path: '',
                pathMatch: 'full',
                redirectTo: 'dashboard',
            },
            {
                path: 'dashboard',
                loadComponent: () => import()
            }
        ]
    },
//     {
//     path: '**',
//     loadComponent: () =>
//       import('./features/not-found/not-found-page/not-found-page').then((m) => m.NotFoundPage),
//   },
];
