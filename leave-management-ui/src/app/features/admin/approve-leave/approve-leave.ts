import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LeaveService } from '../../../core/services/leave.service';
import { AuthService } from '../../../core/services/auth.service';
import { LeaveResponse, LeaveStatus } from '../../../core/models/leave.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-approve-leave',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './approve-leave.html',
  styleUrls: ['./approve-leave.css']
})
export class ApproveLeaveComponent implements OnInit {
  leave: LeaveResponse | null = null;
  processForm: FormGroup;
  loading = false;
  submitting = false;
  leaveStatus = LeaveStatus;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private leaveService: LeaveService,
    private authService: AuthService,
    private toastr: ToastrService
  ) {
    this.processForm = this.fb.group({
      remarks: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  get f() { return this.processForm.controls; }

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
        
        // If already processed, populate remarks
        if (this.leave?.adminRemarks) {
          this.processForm.patchValue({ remarks: this.leave.adminRemarks });
        }
      },
      error: (error) => {
        this.toastr.error(error.message || 'Failed to load leave details');
        this.loading = false;
      }
    });
  }

  approveLeave(): void {
    if (this.processForm.invalid || !this.leave) {
      return;
    }

    this.submitting = true;
    const remarks = this.processForm.get('remarks')?.value;

    this.leaveService.approveLeave(this.leave.id, remarks).subscribe({
      next: () => {
        this.toastr.success('Leave request approved successfully');
        this.router.navigate(['/admin/leaves']);
      },
      error: (error) => {
        this.toastr.error(error.message || 'Failed to approve leave');
        this.submitting = false;
      }
    });
  }

  rejectLeave(): void {
    if (this.processForm.invalid || !this.leave) {
      return;
    }

    this.submitting = true;
    const remarks = this.processForm.get('remarks')?.value;

    this.leaveService.rejectLeave(this.leave.id, remarks).subscribe({
      next: () => {
        this.toastr.success('Leave request rejected successfully');
        this.router.navigate(['/admin/leaves']);
      },
      error: (error) => {
        this.toastr.error(error.message || 'Failed to reject leave');
        this.submitting = false;
      }
    });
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
}