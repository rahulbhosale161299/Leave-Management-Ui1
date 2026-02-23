import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LeaveService } from '../../../core/services/leave.service';
import { LeaveResponse, PagedRequest } from '../../../core/models/leave.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  pendingCount = 0;
  approvedCount = 0;
  rejectedCount = 0;
  totalLeaves = 0;
  recentLeaves: LeaveResponse[] = [];
  loading = false;

  // Chart data (optional)
  chartData: any;

  constructor(
    private leaveService: LeaveService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    alert('Admin Dashboard Loaded');
    this.loadStats();
    this.loadRecentLeaves();
  }

  loadStats(): void {
    this.leaveService.getPendingLeaveCount().subscribe({
      next: (response) => this.pendingCount = response.data || 0
    });

    this.leaveService.getApprovedLeaveCount().subscribe({
      next: (response) => this.approvedCount = response.data || 0
    });
  }

  loadRecentLeaves(): void {
    this.loading = true;
    const request: PagedRequest = {
      pageNumber: 1,
      pageSize: 10,
      sortBy: 'createdAt',
      sortAscending: false
    };

    this.leaveService.getAllLeaves(request).subscribe({
      next: (response) => {
        this.recentLeaves = response.data?.data || [];
        this.totalLeaves = response.data?.totalCount || 0;
        
        // Calculate rejected count
        this.rejectedCount = this.recentLeaves.filter(l => l.status === 3).length;
        this.loading = false;
      },
      error: (error) => {
        this.toastr.error(error.message || 'Failed to load leaves');
        this.loading = false;
      }
    });
  }

  getStatusClass(status: number): string {
    switch (status) {
      case 1:
        return 'badge bg-warning text-dark';
      case 2:
        return 'badge bg-success';
      case 3:
        return 'badge bg-danger';
      case 4:
        return 'badge bg-secondary';
      default:
        return 'badge bg-info';
    }
  }

  getStatusIcon(status: number): string {
    switch (status) {
      case 1:
        return 'bi-hourglass-split';
      case 2:
        return 'bi-check-circle';
      case 3:
        return 'bi-x-circle';
      case 4:
        return 'bi-dash-circle';
      default:
        return 'bi-question-circle';
    }
  }
}