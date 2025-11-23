import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  password = '';
  errorMsg = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  onLogin() {
  this.userService.login(this.email, this.password).subscribe({
    next: (res: any) => {
      console.log('User connecté :', res);

      localStorage.setItem('token', res.token); 
      localStorage.setItem('user', JSON.stringify(res));
      localStorage.setItem('role', res.role);   

      switch (res.role) {
        case 'UTILISATEUR':
          this.router.navigate(['/home']);
          break;
        case 'TECHNICIEN':
          this.router.navigate([`/dashboard/${res.id}`]);
          break;
        case 'ADMIN':
          this.router.navigate(['admin/dashboard']);
          break;
        default:
          this.errorMsg = 'Rôle inconnu';
      }
    },
    error: (err) => {
      console.error('Erreur login :', err);
      this.errorMsg = 'Email ou mot de passe incorrect';
    }
  });
}

}
