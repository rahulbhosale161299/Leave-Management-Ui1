import { Component } from '@angular/core';


@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  template: `
    <footer class="footer mt-auto py-3 bg-light">
      <div class="container text-center">
        <span class="text-muted">© {{currentYear}} Leave Management System. All rights reserved.</span>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      border-top: 1px solid #dee2e6;
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}