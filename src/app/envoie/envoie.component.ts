import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-envoie',
  templateUrl: './envoie.component.html',
  styleUrls: ['./envoie.component.scss']
})
export class EnvoieComponent implements OnInit {
  name: string | undefined;
  userProficing: string | undefined;
  email: string | undefined;
  given_name: string | undefined;
  selectedField: string | null = '';

  constructor(private auth: AuthService, private router: Router) { }

  ngOnInit(): void {
    const loggedInUser = sessionStorage.getItem("loggedInUser");

    if (loggedInUser) {
      const user = JSON.parse(loggedInUser);
      this.name = user.name;
      this.userProficing = user.picture;
      this.email = user.email;
      this.given_name = user.given_name;
      this.selectedField = sessionStorage.getItem('selectedField');

      // Save user data to the database
      this.auth.saveUserData({
        name: this.name,
        email: this.email,
        picture: this.userProficing , // Changed from 'image' to 'picture'
        field: this.selectedField 
      })
    }
  }

  signOut(): void {
    sessionStorage.removeItem("loggedInUser");
    this.auth.signOut();
  }

}
