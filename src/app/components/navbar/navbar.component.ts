import { Component, OnInit } from '@angular/core';
import { Route, Router } from '@angular/router';
import { LoginShareService } from 'src/app/services/login-share.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit{
  message!: string[];
  constructor(private loginShare: LoginShareService, private router: Router){}

  ngOnInit(): void {
    this.loginShare.loadFromStorage();
    this.loginShare.currentMessage.subscribe(msg => this.message = msg);
  }

  logout(){
    this.loginShare.logout();
    this.router.navigate(['/home']);
  }
  
}
