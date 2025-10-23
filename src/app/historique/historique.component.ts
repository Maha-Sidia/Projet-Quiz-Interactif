import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AuthService } from 'app/auth.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-historique',
  templateUrl: './historique.component.html',
  styleUrls: ['./historique.component.scss']
})
export class HistoriqueComponent implements OnInit {
  historiques: any[] = [];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.getHistoriques().subscribe(data => {
      this.historiques = data;
    });
  }
}
  
   

