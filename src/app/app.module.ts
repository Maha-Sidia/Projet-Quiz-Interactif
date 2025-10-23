import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AppRoutingModule } from './app.routing';
import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { FooterComponent } from './shared/footer/footer.component';
import { ComputerComponent } from './computer/computer.component';
import { ChoiceComponent } from './choice/choice.component';
import { DemandComponent } from './demand/demand.component';
import { EnvoieComponent } from './envoie/envoie.component';
import { ExamplesModule } from './examples/examples.module';
import { HttpClientModule } from '@angular/common/http';
import { AdminComponent } from './admin/admin.component';
import { HistoriqueComponent } from './historique/historique.component';
import { QuizComponent } from './quiz/quiz.component';
import { ResultatComponent } from './resultat/resultat.component';
import { TableComponent } from './table/table.component';


@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    ComputerComponent,
    ChoiceComponent,
    DemandComponent,
    EnvoieComponent,
    AdminComponent,
    HistoriqueComponent,
    QuizComponent,
    ResultatComponent,
    TableComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    RouterModule,
    AppRoutingModule,
    HttpClientModule, // Add HttpClientModule here

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
