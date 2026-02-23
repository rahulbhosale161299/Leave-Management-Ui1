export enum LeaveType {
  Annual = 1,
  Sick = 2,
  Casual = 3,
  Maternity = 4,
  Paternity = 5,
  Unpaid = 6
}

export enum LeaveStatus {
  Pending = 1,
  Approved = 2,
  Rejected = 3,
  Cancelled = 4
}

export interface ApplyLeaveRequest {
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
}

export interface UpdateLeaveStatusRequest {
  remarks: string;
}

export interface LeaveResponse {
  id: number;
  employeeId: number;
  employeeName: string;
  leaveType: LeaveType;
  leaveTypeName: string;
  status: LeaveStatus;
  statusName: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  adminRemarks?: string;
  approvedBy?: number;
  approverName?: string;
  approvedAt?: string;
  createdAt: string;
}

export interface PagedRequest {
  pageNumber: number;
  pageSize: number;
  searchTerm?: string;
  sortBy?: string;
  sortAscending?: boolean;
}

export interface PagedResponse<T> {
  data: T[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalCount: number;
  hasPrevious: boolean;
  hasNext: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  errors?: string[];
  timestamp: Date;
  data?: T;
}