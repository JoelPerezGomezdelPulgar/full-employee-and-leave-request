import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MasterService } from '../../service/master-service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-leave-request',
  imports: [FormsModule, DatePipe],
  templateUrl: './leave-request.html',
  styleUrl: './leave-request.css',
})
export class LeaveRequest implements OnInit {

  newLeaveReqObj: any = {
    leaveId: 0,
    empId: 0,
    leaveDate: new Date(),
    fromDate: '',
    toDate: '',
    reason: '',
    leaveType: ''
  }

  masterSrv = inject(MasterService)
  leaveReqList: any[] = []

  constructor() {
    const localData = localStorage.getItem('leaveUser')
    if (localData != null) {
      const parseObj = JSON.parse(localData)
      this.newLeaveReqObj.empId = parseObj.empId
    }
  }

  ngOnInit(): void {
    this.loadLeaveRequestByEmpId()
  }

  loadLeaveRequestByEmpId() {
    this.masterSrv.GetLeaveRequestsbyEmpId(this.newLeaveReqObj.empId).subscribe({
      next: (result: any[]) => {
        this.leaveReqList = result
      },
      error: (err: any) => {
        alert("Error while fetching leave request")
      }
    })
  }

  onSaveRequest() {
    this.masterSrv.onAddLeaveRequest(this.newLeaveReqObj).subscribe({
      next: (result:any) => {
        alert("Leave Request Saved Successfully")
        this.loadLeaveRequestByEmpId()
      },
      error: (err:any) => {
        alert("Error while saving leave request")
      }
    })
  }
}
