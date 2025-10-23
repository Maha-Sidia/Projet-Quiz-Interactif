import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})


  

  export class TableComponent implements OnInit {
    name: string | undefined;
  userProficing: string | undefined;
  email: string | undefined;
  given_name: string | undefined;

    constructor(private router: Router) { }

    ngOnInit(): void {
        const loggedInUser = sessionStorage.getItem("loggedInUser");
        if (loggedInUser) {
          const user = JSON.parse(loggedInUser);
          this.name = user.name;
         
          this.given_name = user.given_name;
          this.userProficing = user.picture;
          console.log('User Picture:', this.userProficing); // Vérifiez cette valeur

        }
      }
      startQuiz() {
        this.router.navigate(['/resultat']);
      }
      starthistorique() {
        this.router.navigate(['/admin']);
      }

}
