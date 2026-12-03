import { Component, EventEmitter, Output} from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatIconModule} from '@angular/material/icon';
import { UsersService } from '@progetto-tirocinio/services';
import { Router } from '@angular/router';
import { CartService } from '@progetto-tirocinio/services';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  @Output() cambiaPagina = new EventEmitter<string>() 

  pagina = 'home'

  constructor(private usersService : UsersService, private router: Router, private cartService : CartService){}

  mandaPagina(route : string){
    this.router.navigate([route]);
  }

  isLogged() : boolean{
    return this.usersService.isLoggedIn()
  }

  logout(){
    this.cartService.clearCart();
    this.usersService.logout();
    this.router.navigate(['home']);
  }

  getName() : string | null{
    return this.usersService.getUserName()
  }

  redirectTo() {
    if (this.usersService.isLoggedIn()) {
      this.router.navigate(['cart']);
    } else {
      this.router.navigate(['authentication']);
    }
  }

}
