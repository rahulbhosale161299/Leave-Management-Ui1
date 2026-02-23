// import { Component, inject } from '@angular/core';

// import { RouterOutlet, Router } from '@angular/router';
// import { HeaderComponent } from './shared/components/header/header';
// import { FooterComponent } from './shared/components/footer/footer';
// import { SidebarComponent } from './shared/components/sidebar/sidebar';
// import { AuthService } from './core/services/auth.service';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [RouterOutlet, HeaderComponent, FooterComponent, SidebarComponent],
//   templateUrl: './app.html',
//   styleUrls: ['./app.css'],
// })
// export class App {
//   title = 'Leave Management System';
//   authService = inject(AuthService);
// }
import { Component, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/components/header/header';
import { FooterComponent } from './shared/components/footer/footer';
import { SidebarComponent } from './shared/components/sidebar/sidebar';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, FooterComponent, SidebarComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'Leave Management System';
  authService = inject(AuthService);
  private platformId = inject(PLATFORM_ID);
  
  // Computed property to check if we're in browser
  get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }
}