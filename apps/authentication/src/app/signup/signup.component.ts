import { CommonModule } from '@angular/common';
import {ChangeDetectionStrategy, Component, OnInit, signal} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {merge} from 'rxjs';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {ActivatedRoute, Router } from '@angular/router';
import { User } from '@progetto-tirocinio/models';
import { UsersService } from '@progetto-tirocinio/services';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, FormsModule, ReactiveFormsModule, MatIconModule, MatButtonModule, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent{

  signupform : FormGroup

  errorMessage = signal('');

  hide = signal(true);

  constructor(private router: Router, private route: ActivatedRoute, private usersService: UsersService,) {
    this.signupform = new FormGroup ({
      nome: new FormControl('', Validators.required),
      cognome: new FormControl('', Validators.required),
      cellulare: new FormControl('',Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required)
    })
    const emailControl = this.signupform.get('email') as FormControl;
    if (emailControl) {
      merge(emailControl.statusChanges, emailControl.valueChanges)
        .pipe(takeUntilDestroyed())
        .subscribe(() => this.updateErrorMessage());
    }
  }

  updateErrorMessage() {
    const emailControl = this.signupform.get('email') as FormControl;
    if (emailControl.hasError('required')) {
      this.errorMessage.set('You must enter a value');
    } else if (emailControl.hasError('email')) {
      this.errorMessage.set('Not a valid email');
    } else {
      this.errorMessage.set('');
    }
  }

  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  cambiaPagina(route :string){
    console.log(route)
    this.router.navigate([`../${route}`], { relativeTo: this.route });
  }

  onSubmitSignUp(){
    const nome = this.signupform.get('nome')?.value
    const cognome = this.signupform.get('cognome')?.value
    const cellulare = this.signupform.get('cellulare')?.value
    const email = this.signupform.get('email')?.value
    const password = this.signupform.get('password')?.value
    this.usersService.login(email, password).subscribe(isLoggedIn => {
      if (isLoggedIn) {
        console.log('Utente già registrato')
      } else {
        this.usersService.genId().subscribe(newId => {
          this.usersService.addUser(new User(newId,nome,cognome,cellulare,email,password))
        });
        this.router.navigate(['/..'])
      }
    });
  }
}
