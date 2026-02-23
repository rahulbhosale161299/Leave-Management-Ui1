import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import {
  ApplyLeaveRequest,
  UpdateLeaveStatusRequest,
  LeaveResponse,
  PagedRequest,
  PagedResponse,
  ApiResponse
} from '../models/leave.model';

@Injectable({
  providedIn: 'root'
})
export class LeaveService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // Employee endpoints
  applyLeave(request: ApplyLeaveRequest): Observable<ApiResponse<LeaveResponse>> {
    return this.http.post<ApiResponse<LeaveResponse>>(`${this.apiUrl}/Employee/apply-leave`, request)
      .pipe(catchError(this.handleError));
  }

  getMyLeaves(request: PagedRequest): Observable<ApiResponse<PagedResponse<LeaveResponse>>> {
    let params = new HttpParams()
      .set('pageNumber', request.pageNumber.toString())
      .set('pageSize', request.pageSize.toString());
    
    if (request.searchTerm) {
      params = params.set('searchTerm', request.searchTerm);
    }
    if (request.sortBy) {
      params = params.set('sortBy', request.sortBy)
        .set('sortAscending', request.sortAscending ? 'true' : 'false');
    }

    return this.http.get<ApiResponse<PagedResponse<LeaveResponse>>>(
      `${this.apiUrl}/Employee/my-leaves`,
      { params }
    ).pipe(catchError(this.handleError));
  }

  getLeaveById(id: number): Observable<ApiResponse<LeaveResponse>> {
    return this.http.get<ApiResponse<LeaveResponse>>(`${this.apiUrl}/Employee/leaves/${id}`)
      .pipe(catchError(this.handleError));
  }

  cancelLeave(id: number): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/Employee/leaves/${id}`)
      .pipe(catchError(this.handleError));
  }

  // Admin endpoints
  getAllLeaves(request: PagedRequest): Observable<ApiResponse<PagedResponse<LeaveResponse>>> {
    let params = new HttpParams()
      .set('pageNumber', request.pageNumber.toString())
      .set('pageSize', request.pageSize.toString());
    
    if (request.searchTerm) {
      params = params.set('searchTerm', request.searchTerm);
    }
    if (request.sortBy) {
      params = params.set('sortBy', request.sortBy)
        .set('sortAscending', request.sortAscending ? 'true' : 'false');
    }

    return this.http.get<ApiResponse<PagedResponse<LeaveResponse>>>(
      `${this.apiUrl}/Admin/leaves`,
      { params }
    ).pipe(catchError(this.handleError));
  }

  approveLeave(id: number, remarks: string): Observable<ApiResponse<LeaveResponse>> {
    const request: UpdateLeaveStatusRequest = { remarks };
    return this.http.post<ApiResponse<LeaveResponse>>(
      `${this.apiUrl}/Admin/leaves/${id}/approve`,
      request
    ).pipe(catchError(this.handleError));
  }

  rejectLeave(id: number, remarks: string): Observable<ApiResponse<LeaveResponse>> {
    const request: UpdateLeaveStatusRequest = { remarks };
    return this.http.post<ApiResponse<LeaveResponse>>(
      `${this.apiUrl}/Admin/leaves/${id}/reject`,
      request
    ).pipe(catchError(this.handleError));
  }

  getPendingLeaveCount(): Observable<ApiResponse<number>> {
    return this.http.get<ApiResponse<number>>(`${this.apiUrl}/Admin/dashboard/pending-count`)
      .pipe(catchError(this.handleError));
  }

  getApprovedLeaveCount(): Observable<ApiResponse<number>> {
    return this.http.get<ApiResponse<number>>(`${this.apiUrl}/Admin/dashboard/approved-count`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: any): Observable<never> {
    console.error('API Error:', error);
    let errorMessage = 'An error occurred';
    
    if (error.error?.errors) {
      errorMessage = error.error.errors.join(', ');
    } else if (error.error?.message) {
      errorMessage = error.error.message;
    } else if (error.message) {
      errorMessage = error.message;
    }
    
    return throwError(() => new Error(errorMessage));
  }
}