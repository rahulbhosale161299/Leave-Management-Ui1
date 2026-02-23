import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LeaveService } from '../../../core/services/leave.service';
import { LeaveResponse, LeaveStatus, PagedRequest } from '../../../core/models/leave.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-my-leaves',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './my-leaves.html',
  styleUrls: ['./my-leaves.css']
})
export class MyLeavesComponent implements OnInit {
  leaves: LeaveResponse[] = [];
  loading = false;
  currentPage = 1;
  pageSize = 10;
  totalPages = 0;
  totalCount = 0;
  searchTerm = '';
  sortBy = 'createdAt';
  sortAscending = false;

  leaveStatus = LeaveStatus;

  constructor(
    private leaveService: LeaveService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadLeaves();
  }

  loadLeaves(): void {
    this.loading = true;
    
    const request: PagedRequest = {
      pageNumber: this.currentPage,
      pageSize: this.pageSize,
      searchTerm: this.searchTerm || undefined,
      sortBy: this.sortBy,
      sortAscending: this.sortAscending
    };

    this.leaveService.getMyLeaves(request).subscribe({
      next: (response) => {
        this.leaves = response.data?.data || [];
        this.totalPages = response.data?.totalPages || 0;
        this.totalCount = response.data?.totalCount || 0;
        this.loading = false;
      },
      error: (error) => {
        this.toastr.error(error.message || 'Failed to load leaves');
        this.loading = false;
      }
    });
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadLeaves();
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadLeaves();
  }

  onSort(column: string): void {
    if (this.sortBy === column) {
      this.sortAscending = !this.sortAscending;
    } else {
      this.sortBy = column;
      this.sortAscending = true;
    }
    this.loadLeaves();
  }

  viewLeave(id: number): void {
    this.router.navigate(['/employee/leaves', id]);
  }

  cancelLeave(id: number): void {
    if (confirm('Are you sure you want to cancel this leave request?')) {
      this.leaveService.cancelLeave(id).subscribe({
        next: () => {
          this.toastr.success('Leave cancelled successfully');
          this.loadLeaves();
        },
        error: (error) => {
          this.toastr.error(error.message || 'Failed to cancel leave');
        }
      });
    }
  }

  getStatusClass(status: LeaveStatus): string {
    switch (status) {
      case LeaveStatus.Pending:
        return 'badge bg-warning text-dark';
      case LeaveStatus.Approved:
        return 'badge bg-success';
      case LeaveStatus.Rejected:
        return 'badge bg-danger';
      case LeaveStatus.Cancelled:
        return 'badge bg-secondary';
      default:
        return 'badge bg-info';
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