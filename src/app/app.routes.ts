import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { CalculatorPageComponent } from './pages/calculator-page/calculator-page.component';
import { DirectiveComponent } from './pages/directive/directive.component';
import { ToDoComponent } from './pages/to-do/to-do.component';
import { StudentPageComponent } from './pages/student-page/student-page.component';
import { DetailPageComponent } from './pages/detail-page/detail-page.component';
import { AddPageComponent } from './pages/add-page/add-page.component';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: '/login', pathMatch: 'full'},
    { path: 'home', component: HomePageComponent},
    { path: 'calculator', component: CalculatorPageComponent, canActivate: [authGuard] },
    { path: 'directive', component: DirectiveComponent, canActivate: [authGuard] },
    { path: 'todo', component: ToDoComponent, canActivate: [authGuard]},
    { path: 'students', component: StudentPageComponent, canActivate: [authGuard]},
    { path: 'detail-page/:id', component: DetailPageComponent},
    { path: 'add', component: AddPageComponent, canActivate: [authGuard]},
    { path: 'login', component: LoginComponent}
];
