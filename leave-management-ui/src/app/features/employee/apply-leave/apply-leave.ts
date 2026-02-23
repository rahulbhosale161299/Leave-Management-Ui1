import { Component, OnInit } from '@angular/core';

import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LeaveService } from '../../../core/services/leave.service';
import { ToastrService } from 'ngx-toastr';
import { LeaveType } from '../../../core/models/leave.model';

@Component({
  selector: 'app-apply-leave',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './apply-leave.html',
  styleUrls: ['./apply-leave.css']
})
export class ApplyLeaveComponent implements OnInit {
  leaveForm!: FormGroup;
  loading = false;
  submitted = false;
  
  leaveTypes = [
    { value: LeaveType.Annual, label: 'Annual Leave' },
    { value: LeaveType.Sick, label: 'Sick Leave' },
    { value: LeaveType.Casual, label: 'Casual Leave' },
    { value: LeaveType.Maternity, label: 'Maternity Leave' },
    { value: LeaveType.Paternity, label: 'Paternity Leave' },
    { value: LeaveType.Unpaid, label: 'Unpaid Leave' }
  ];

  minDate = new Date().toISOString().split('T')[0];

  constructor(
    private formBuilder: FormBuilder,
    private leaveService: LeaveService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.leaveForm = this.formBuilder.group({
      leaveType: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      reason: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]]
    });
  }

  get f() { return this.leaveForm.controls; }

  onSubmit(): void {
    this.submitted = true;

    if (this.leaveForm.invalid) {
      return;
    }

    // Validate dates
    const startDate = new Date(this.leaveForm.value.startDate);
    const endDate = new Date(this.leaveForm.value.endDate);
    
    if (endDate < startDate) {
      this.toastr.error('End date cannot be before start date');
      return;
    }

    const diffDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    if (diffDays > 30) {
      this.toastr.error('Leave duration cannot exceed 30 days');
      return;
    }

    this.loading = true;
    
    const leaveRequest = {
      ...this.leaveForm.value,
      startDate: new Date(startDate).toISOString(),
      endDate: new Date(endDate).toISOString()
    };

    this.leaveService.applyLeave(leaveRequest).subscribe({
      next: () => {
        this.toastr.success('Leave applied successfully!');
        this.router.navigate(['/employee/my-leaves']);
      },
      error: (error) => {
        this.toastr.error(error.message || 'Failed to apply leave');
        this.loading = false;
      }
    });
  }
}