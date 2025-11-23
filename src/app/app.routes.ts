import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ListeTechniciensComponent } from './liste-techniciens/liste-techniciens.component';
import { InterventionAttenteComponent } from './intervention-attente/intervention-attente.component';
import { InterventionJourComponent } from './intervention-jour/intervention-jour.component';
import { InterventionEnCoursComponent } from './intervention-en-cours/intervention-en-cours.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CreateUserComponent } from './create-user/create-user.component';
import { LoginComponent } from './login/login.component'; 

import { AdminDemandesTechnicienComponent } from './admin/admin-demandes-technicien/admin-demandes-technicien.component';
import { CreercomptetechComponent } from './admin/creercomptetech/creercomptetech.component';
import { DemandetechComponent } from './tech/demandetech/demandetech.component';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { ChatComponent } from './tech/chat/chat.component';
import { AllTechniciensComponent } from './admin/all-techniciens/all-techniciens.component';
import { AuthGuard } from './guards/auth.guard';
import { TechnicienGuard } from './guards/technicien.guard';
import { AdminGuard } from './guards/admin.guard';
export const routes: Routes = [
  { path: '', component: HomeComponent }, 
  { path: 'login', component: LoginComponent },

  { 
  path: 'techniciens', 
  component: ListeTechniciensComponent,
  canActivate: [AuthGuard, TechnicienGuard]
},
{ 
  path: 'interventions-attente/:technicienId',
  component: InterventionAttenteComponent,
  canActivate: [AuthGuard, TechnicienGuard]
},
{ 
  path: 'technicien/:technicienId/planning',
  component: InterventionJourComponent,
  canActivate: [AuthGuard, TechnicienGuard]
},
{ 
  path: 'interventions-en-cours/:technicienId',
  component: InterventionEnCoursComponent,
  canActivate: [AuthGuard, TechnicienGuard]
},
{ 
  path: 'dashboard/:technicienId',
  component: DashboardComponent,
  canActivate: [AuthGuard, TechnicienGuard]
},
{ 
  path: 'technicien/chat',
  component: ChatComponent,
  canActivate: [AuthGuard, TechnicienGuard]
},

 {
  path:'admin/dashboard',
  component: AdminDashboardComponent,
  canActivate: [AuthGuard, AdminGuard]
},
{
  path:'admin/demandes-techniciens',
  component: AdminDemandesTechnicienComponent,
  canActivate: [AuthGuard, AdminGuard]
},
{
  path:'admin/all-techniciens',
  component: AllTechniciensComponent,
  canActivate: [AuthGuard, AdminGuard]
},
{
  path:'creer-technicien',
  component: CreercomptetechComponent,
  canActivate: [AuthGuard, AdminGuard]
},

  { path: '', component: HomeComponent },
{ path: 'login', component: LoginComponent },
{ path: 'demande-rejoindre', component: DemandetechComponent },
{ path: 'create-user', component: CreateUserComponent },
{ path: '**', redirectTo: '' }

];

