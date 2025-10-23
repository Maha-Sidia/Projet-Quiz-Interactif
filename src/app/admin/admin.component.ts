import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'app/auth.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {
  demandes: any[] = [];

  constructor(private adminService: AuthService, private router: Router) { }

  ngOnInit(): void {
    this.loadDemandes();
  }

  loadDemandes(): void {
    this.adminService.getDemandesNonConfirmees().subscribe((data: any[]) => {
      this.demandes = data;
    },
    error => {
      console.error('Error loading demandes', error);
    });
  }

  confirmDemande(id: number): void {
    this.adminService.confirmDemande(id).subscribe(
      response => {
        console.log('Demande confirmed', response);
        // Remove the confirmed demande from the list
        this.demandes = this.demandes.filter(demande => demande.id !== id);
      },
      error => {
        console.error('Error confirming demande', error);
      }
    );
  }
}
