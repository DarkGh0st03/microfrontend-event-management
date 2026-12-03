import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {merge} from 'rxjs';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { User } from '@progetto-tirocinio/models';
import { UsersService } from '@progetto-tirocinio/services';
import { MatSnackBar } from '@angular/material/snack-bar'; 



@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, FormsModule, ReactiveFormsModule, MatIconModule, MatButtonModule, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

  loginform : FormGroup

  errMessage = signal('');

  hideIt = signal(true);

  constructor(private router: Router, private route: ActivatedRoute, private usersService : UsersService, private snackBar: MatSnackBar) {
    this.loginform = new FormGroup ({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required)
    })

  const emailControl = this.loginform.get('email') as FormControl;
    if (emailControl) {
      merge(emailControl.statusChanges, emailControl.valueChanges)
        .pipe(takeUntilDestroyed())
        .subscribe(() => this.updErrorMessage());
    }
  }

  updErrorMessage() {
    const emailControl = this.loginform.get('email') as FormControl;
    if (emailControl.hasError('required')) {
      this.errMessage.set('You must enter a value');
    } else if (emailControl.hasError('email')) {
      this.errMessage.set('Not a valid email');
    } else {
      this.errMessage.set('');
    }
  }

  onEnterKey(event: Event): void {
    const keyboardEvent = event as KeyboardEvent;  // Cast dell'evento a KeyboardEvent
    if (!this.loginform.valid) {
      keyboardEvent.preventDefault();  
    }
  }

  clickEvento(event: MouseEvent) {
    this.hideIt.set(!this.hideIt());
    event.stopPropagation();
  }

  cambiaPagina(route :string){
    this.router.navigate([`../${route}`], { relativeTo: this.route });
  }

  onSubmitLogin(){
    const email = this.loginform.get('email')?.value;
    const password = this.loginform.get('password')?.value;
    this.usersService.login(email, password).subscribe(isLoggedIn => {
      if (isLoggedIn) {
        this.router.navigate(['/home'])
      } else {
        this.snackBar.open('Credenziali errate.', 'Chiudi', {
          duration: 3000, 
        });
      }
    });
  }
}
