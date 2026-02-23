import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LeaveService } from '../../../core/services/leave.service';
import { AuthService } from '../../../core/services/auth.service';
import { LeaveResponse, LeaveStatus } from '../../../core/models/leave.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-leave-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './leave-details.html',
  styleUrls: ['./leave-details.css']
})
export class LeaveDetailsComponent implements OnInit {
  leave: LeaveResponse | null = null;
  loading = true;
  leaveStatus = LeaveStatus;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private leaveService: LeaveService,
    private authService: AuthService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadLeave(+id);
    }
  }

  loadLeave(id: number): void {
    this.loading = true;
    this.leaveService.getLeaveById(id).subscribe({
      next: (response) => {
        this.leave = response.data || null;
        this.loading = false;
      },
      error: (error) => {
        this.toastr.error(error.message || 'Failed to load leave details');
        this.loading = false;
      }
    });
  }

  cancelLeave(): void {
    if (this.leave && confirm('Are you sure you want to cancel this leave request?')) {
      this.leaveService.cancelLeave(this.leave.id).subscribe({
        next: () => {
          this.toastr.success('Leave cancelled successfully');
          this.router.navigate(['/employee/my-leaves']);
        },
        error: (error) => {
          this.toastr.error(error.message || 'Failed to cancel leave');
        }
      });
    }
  }

  goBack(): void {
    const user = this.authService.getCurrentUser();
    if (user?.role === 1 || user?.role === 2) {
      this.router.navigate(['/admin/leaves']);
    } else {
      this.router.navigate(['/employee/my-leaves']);
    }
  }

  getStatusClass(status: LeaveStatus): string {
    switch (status) {
      case LeaveStatus.Pending:
        return 'badge bg-warning text-dark p-2';
      case LeaveStatus.Approved:
        return 'badge bg-success p-2';
      case LeaveStatus.Rejected:
        return 'badge bg-danger p-2';
      case LeaveStatus.Cancelled:
        return 'badge bg-secondary p-2';
      default:
        return 'badge bg-info p-2';
    }
  }

  getStatusIcon(status: LeaveStatus): string {
    switch (status) {
      case LeaveStatus.Pending:
        return 'bi-hourglass-split';
      case LeaveStatus.Approved:
        return 'bi-check-circle';
      case LeaveStatus.Rejected:
        return 'bi-x-circle';
      case LeaveStatus.Cancelled:
        return 'bi-dash-circle';
      default:
        return 'bi-question-circle';
    }
  }

  canCancel(): boolean {
    return this.leave?.status === LeaveStatus.Pending && 
           this.authService.getCurrentUser()?.id === this.leave?.employeeId;
  }
}