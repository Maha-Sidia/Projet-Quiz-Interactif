import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

declare var google: any;

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnInit {
  constructor(private router: Router, private http: HttpClient) { }

  ngOnInit(): void {
    google.accounts.id.initialize({
      client_id: '581872008279-0vlg4baanpsoejr9jk6dqo3is8gbvptq.apps.googleusercontent.com',
      callback: (resp: any) => this.handelLogin(resp)
    });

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
      const payload = this.decodeToken(response.credential);

      // Envoyer les données au backend
      this.http.post('http://localhost:5000/login', payload).subscribe((data: any) => {
        console.log("data",data)
        sessionStorage.setItem("loggedInUser", JSON.stringify(data.user));
        
        if (data.user.role === 'admin') {
          this.router.navigate(['table']);
        } else {
          this.router.navigate(['profile']);
        }
      }, error => {
        console.error('Error logging in', error);
      });
    }
  }
}
