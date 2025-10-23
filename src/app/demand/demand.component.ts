import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

declare var google: any;

@Component({
  selector: 'app-demand',
  templateUrl: './demand.component.html',
  styleUrls: ['./demand.component.scss']
})
export class DemandComponent implements OnInit {

  constructor(private router: Router) { }

  // Initialisation de account google
  ngOnInit(): void {
    google.accounts.id.initialize({
      client_id: '581872008279-0vlg4baanpsoejr9jk6dqo3is8gbvptq.apps.googleusercontent.com',
      callback: (resp: any) => this.handelLogin(resp)
    });

    // Ajouter ça:
    google.accounts.id.renderButton(document.getElementById("google-btn"), {
      theme: 'filled_blue',
      size: 'large',
      shape: 'rectangle',
      width: 350
    });
  }

  private decodeToken(token: string) {
    return JSON.parse(atob(token.split(".")[1]));
  }

  handelLogin(response: any) {
    if (response) {
      console.log(response)
      // Decode the token
      const payload = this.decodeToken(response.credential);

      // Store in session
      sessionStorage.setItem("loggedInUser", JSON.stringify(payload));

      // Navigate to home/browse
      this.router.navigate(['profile']);
    }
  }
}
