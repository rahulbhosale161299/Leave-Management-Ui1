import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';  // Import RouterLink
import { LeaveService } from '../../core/services/leave.service';
import { LeaveResponse, PagedRequest } from '../../core/models/leave.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],  // Add CommonModule and RouterLink to imports
  templateUrl: './dashboard.html',  // Make sure filename matches
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  pendingCount = 0;
  approvedCount = 0;
  recentLeaves: LeaveResponse[] = [];
  loading = false;
 
  constructor(private leaveService: LeaveService) {}

  ngOnInit(): void {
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
    const request: PagedRequest = {
      pageNumber: 1,
      pageSize: 5,
      sortBy: 'createdAt',
      sortAscending: false
    };

    this.leaveService.getAllLeaves(request).subscribe({
      next: (response) => this.recentLeaves = response.data?.data || []
    });
  }
}