import { NgModule } from '@angular/core';
import { CommonModule, } from '@angular/common';
import { BrowserModule  } from '@angular/platform-browser';
import { Routes, RouterModule } from '@angular/router';
import { LandingComponent } from './examples/landing/landing.component';
import { ChoiceComponent } from './choice/choice.component';
import { ComputerComponent } from './computer/computer.component';
import { DemandComponent } from './demand/demand.component';
import { EnvoieComponent } from './envoie/envoie.component';
import { ProfileComponent } from './examples/profile/profile.component';
import { SignupComponent } from './examples/signup/signup.component';
import { AdminComponent } from './admin/admin.component';
import { HistoriqueComponent } from './historique/historique.component';
import { QuizComponent } from './quiz/quiz.component';
import { ResultatComponent } from './resultat/resultat.component';
import { TableComponent } from './table/table.component';


const routes: Routes =[
    { path: '', redirectTo: 'landing', pathMatch: 'full' },
    { path: 'landing', component: LandingComponent },  
    { path: 'choice', component: ChoiceComponent },
    { path: 'computer', component: ComputerComponent },
    { path: 'demand', component: DemandComponent },
    { path: 'envoie', component: EnvoieComponent },
    { path: 'profile', component: ProfileComponent },
    { path: 'login', component: SignupComponent },
    { path: 'admin', component: AdminComponent },
    { path: 'historique', component: HistoriqueComponent },
    { path: 'quiz/:id', component: QuizComponent },
    { path: 'resultat', component: ResultatComponent },
    { path: 'table', component: TableComponent },





];

@NgModule({
  imports: [
    CommonModule,
    BrowserModule,
    RouterModule.forRoot(routes,{
      useHash: true
    })
  ],
  exports: [
  ],
})
export class AppRoutingModule { }
