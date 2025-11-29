import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../infraestructure/services/auth.service';
import { SharedModule } from 'src/app/demo/shared/shared.module';

@Component({
  selector: 'app-logout',
  imports: [SharedModule],
  templateUrl: './logout.html',
  styleUrl: './logout.scss'
})
export class Logout implements OnInit {

    isSpinnerVisible: boolean = true;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {

  }

  ngOnInit(): void {
    setTimeout(() => {
      this.isSpinnerVisible = false;
      this.authService.logout();
      // this.router.navigate(['/auth/login']);
    }, 1500);
  }
}
