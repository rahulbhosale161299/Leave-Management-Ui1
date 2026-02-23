// import { NgModule } from '@angular/core';
// import { BrowserModule } from '@angular/platform-browser';
// import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
// import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
// import { ToastrModule } from 'ngx-toastr';

// import { AppRoutingModule } from './app-routing.module';
// import { App } from './app.component';

// // Core
// import { AuthInterceptor } from './core/interceptors/auth.interceptor';

// // Auth Components
// import { LoginComponent } from './features/auth/login/login';
// import { RegisterComponent } from './features/auth/register/register';
// import { ForgotPasswordComponent } from './features/auth/forgot-password/forgot-password.component';
// import { ResetPasswordComponent } from './features/auth/reset-password/reset-password.component';

// // Employee Components
// import { ApplyLeaveComponent } from './features/employee/apply-leave/apply-leave';
// import { MyLeavesComponent } from './features/employee/my-leaves/my-leaves';
// import { LeaveDetailsComponent } from './features/employee/leave-details/leave-details.component';

// // Admin Components
// import { DashboardComponent } from './features/admin/dashboard/dashboard.component';
// import { AllLeavesComponent } from './features/admin/all-leaves/all-leaves.component';
// import { ApproveLeaveComponent } from './features/admin/approve-leave/approve-leave.component';

// // Shared Components
// import { HeaderComponent } from './shared/components/header/header';
// import { FooterComponent } from './shared/components/footer/footer.component';
// import { SidebarComponent } from './shared/components/sidebar/sidebar';

// // Profile
// import { ChangePasswordComponent } from './features/profile/change-password/change-password.component';

// @NgModule({
//   declarations: [
//     AppComponent,
//     LoginComponent,
//     RegisterComponent,
//     ForgotPasswordComponent,
//     ResetPasswordComponent,
//     ApplyLeaveComponent,
//     MyLeavesComponent,
//     LeaveDetailsComponent,
//     DashboardComponent,
//     AllLeavesComponent,
//     ApproveLeaveComponent,
//     HeaderComponent,
//     FooterComponent,
//     SidebarComponent,
//     ChangePasswordComponent,
//   ],
//   imports: [
//     BrowserModule,
//     AppRoutingModule,
//     HttpClientModule,
//     FormsModule,
//     ReactiveFormsModule,
//     BrowserAnimationsModule,
//     ToastrModule.forRoot({
//       timeOut: 3000,
//       positionClass: 'toast-top-right',
//       preventDuplicates: true,
//     }),
//   ],
//   providers: [
//     {
//       provide: HTTP_INTERCEPTORS,
//       useClass: AuthInterceptor,
//       multi: true,
//     },
//   ],
//   bootstrap: [AppComponent],
// })
// export class AppModule {}
