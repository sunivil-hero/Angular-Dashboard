import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LayoutComponent } from './shared/layout/layout.component';


export const routes: Routes = [

    {
        path:'',
        redirectTo: '/login',
        pathMatch: 'full'
    },
{
    path:'login',
    component: LoginComponent
},
    {
    path: '',                  
    component: LayoutComponent,
    children: [
      {
        path: '',              
        redirectTo: '/dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: DashboardComponent
      }
      
    ]
  },
  
];

