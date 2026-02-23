import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService,
  ) {}

  ngOnInit(): void {
    // Redirect if already logged in
    if (this.authService.isLoggedIn()) {
      this.redirectBasedOnRole();
    }

    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    this.authService.login(this.loginForm.value).subscribe({
      next: (response) => {
        this.toastr.success('Login successful!');
        setTimeout(() => this.redirectBasedOnRole(), 200);
      },
      error: (error) => {
        this.toastr.error(error.message || 'Login failed');
        this.loading = false;
      },
    });
  }

  // private redirectBasedOnRole(): void {
  //   var user = this.authService.getCurrentUser();
  //   if (user?.role === 1 || user?.role === 2) {
  //     // Admin or Manager
  //     this.router.navigate(['/admin/dashboard']);
  //     console.log('Redirecting to Admin Dashboard');
  //   } else {
  //     // Employee
  //     this.router.navigate(['/employee/my-leaves']);
  //     console.log('Redirecting to Employee Dashboard');
  //   }
  // }

  private redirectBasedOnRole(): void {
    const user = this.authService.getCurrentUser();
    console.log('User:', user);
    console.log('Has admin role:', this.authService.hasRole('admin'));
    console.log('Is logged in:', this.authService.isLoggedIn());
    
    if (user?.role === 1 || user?.role === 2) {
      console.log('Attempting navigation to /admin/dashboard');
      this.router.navigateByUrl('/admin/dashboard').then(success => {
        console.log('Navigation success:', success);
        if (!success) {
          console.error('Navigation was blocked');
        }
      }).catch(err => {
        console.error('Navigation error:', err);
      });
    } else if (user?.role === 3) {
      this.router.navigateByUrl('/employee/my-leaves');
    } else {
      this.router.navigateByUrl('/login');
    }
  }

  ngOnDestroy(): void {}


  //  private redirectBasedOnRole(): void {
  //   console.log('Redirect function called');

  //   // Cancel any existing subscription
  //   if (this.redirectSubscription) {
  //     this.redirectSubscription.unsubscribe();
  //   }

  //   // First check if we already have user data
  //   const currentUser = this.authService.getCurrentUser();
  //   console.log('Current user from getCurrentUser:', currentUser);

  //   if (currentUser) {
  //     // User data is already available, navigate immediately
  //     console.log('User data available immediately, navigating...');
  //     this.navigateToAdminDashboard();
  //   } else {
  //     // User data not available yet, wait for it from the observable
  //     console.log('User data not available, waiting for currentUser$...');

  //     this.redirectSubscription = this.authService.currentUser$
  //       .pipe(
  //         filter((user) => user !== null), // Wait until user is not null
  //         first(), // Take only the first emission
  //       )
  //       .subscribe({
  //         next: (user) => {
  //           console.log('User data received from observable:', user);
  //           this.navigateToAdminDashboard();
  //         },
  //         error: (err) => {
  //           console.error('Error waiting for user data:', err);
  //           // Fallback - try to navigate anyway
  //           this.fallbackNavigation();
  //         },
  //       });
  //   }
  // }

  // private navigateToAdminDashboard(): void {
  //   debugger;
  //   console.log('Navigating to admin dashboard...');

  //   // Double-check that user has admin role
  //   if (this.authService.hasRole('admin')) {
  //     this.router.navigate(['/admin/dashboard']).then((res) => {
  //       console.log('Navigation result:', res);
  //       if (!res) {
  //         console.log('Navigation failed, trying fallback');
  //         this.fallbackNavigation();
  //       }
  //     });
  //   } else {
  //     console.log('User does not have admin role, checking other roles');
  //     // If user doesn't have admin role, check what roles they have
  //     const user = this.authService.getCurrentUser();
  //     console.log('User roles:', user?.role);

  //     // Navigate to appropriate dashboard based on role
  //     if (user?.role == 3) {
  //       this.router.navigate(['/user/dashboard']);
  //     } else {
  //       this.router.navigate(['/']);
  //     }
  //   }
  // }

  // private fallbackNavigation(): void {
  //   console.log('Using fallback navigation');

  //   // Try to get user from localStorage directly
  //   try {
  //     // You might need to import PLATFORM_ID and inject it to check isPlatformBrowser
  //     // Or use the same key from your service
  //     const userStr = localStorage.getItem('user'); // Use your actual userKey here
  //     if (userStr) {
  //       const user = JSON.parse(userStr);
  //       console.log('User from localStorage:', user);

  //       if (user.roles?.includes('admin')) {
  //         this.router.navigate(['/admin/dashboard']);
  //       } else if (user.roles?.includes('user')) {
  //         this.router.navigate(['/user/dashboard']);
  //       } else {
  //         this.router.navigate(['/']);
  //       }
  //     } else {
  //       // If no user in localStorage, navigate to home
  //       console.log('No user found in localStorage');
  //       this.router.navigate(['/']);
  //     }
  //   } catch (e) {
  //     console.error('Fallback navigation failed:', e);
  //     this.router.navigate(['/']);
  //   }
  // }

  // // Don't forget to unsubscribe on component destroy
  // ngOnDestroy(): void {
  //   if (this.redirectSubscription) {
  //     this.redirectSubscription.unsubscribe();
  //   }
  // }
}
