import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-choice',
  templateUrl: './choice.component.html',
  styleUrls: ['./choice.component.scss']
})
export class ChoiceComponent implements OnInit {
startQuiz3() {
throw new Error('Method not implemented.');
}

  constructor(private router: Router) { }

  ngOnInit(): void {
  }
  storeButtonName(name: string): void {
    sessionStorage.setItem('selectedField', name);
    // Vous pouvez ajouter ici une redirection ou toute autre action
    console.log(`Button with name "${name}" has been stored in localStorage.`);
    this.router.navigate(['/envoie']);

  }
  
}
