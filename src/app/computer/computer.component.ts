import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-computer',
  templateUrl: './computer.component.html',
  styleUrls: ['./computer.component.scss']
})
export class ComputerComponent implements OnInit {

  constructor(private Router : Router) { }
  

  ngOnInit(): void {
  }
  demande(){
    this.Router.navigate(['/demand']);

  }
}
