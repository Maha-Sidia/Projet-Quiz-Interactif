// resultat.component.ts
import { Component, OnInit } from '@angular/core';
import { AuthService } from 'app/auth.service';

@Component({
  selector: 'app-resultat',
  templateUrl: './resultat.component.html',
  styleUrls: ['./resultat.component.scss']
})
export class ResultatComponent implements OnInit {
  results: any[] = [];

  constructor(private authService: AuthService) { }

  ngOnInit(): void {
    this.authService.getResults().subscribe(data => {
      this.results = data;
    });
  }
}
