import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LeaveService } from '../../../core/services/leave.service';
import { LeaveResponse, PagedRequest } from '../../../core/models/leave.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-all-leaves',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './all-leaves.html',
  styleUrls: ['./all-leaves.css']
})
export class AllLeavesComponent implements OnInit {
  leaves: LeaveResponse[] = [];
  loading = false;
  currentPage = 1;
  pageSize = 10;
  totalPages = 0;
  totalCount = 0;
  searchTerm = '';
  statusFilter = '0';
  sortBy = 'createdAt';
  sortAscending = false;

  statusOptions = [
    { value: '0', label: 'All Status' },
    { value: '1', label: 'Pending' },
    { value: '2', label: 'Approved' },
    { value: '3', label: 'Rejected' },
    { value: '4', label: 'Cancelled' }
  ];

  constructor(
    private leaveService: LeaveService,
    private toastr: ToastrService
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

    this.leaveService.getAllLeaves(request).subscribe({
      next: (response) => {
        let allLeaves = response.data?.data || [];
        
        // Apply client-side status filter
        if (this.statusFilter !== '0') {
          allLeaves = allLeaves.filter(l => l.status === parseInt(this.statusFilter));
        }
        
        this.leaves = allLeaves;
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

  onFilterChange(): void {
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

  clearFilters(): void {
    this.searchTerm = '';
    this.statusFilter = '0';
    this.sortBy = 'createdAt';
    this.sortAscending = false;
    this.currentPage = 1;
    this.loadLeaves();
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