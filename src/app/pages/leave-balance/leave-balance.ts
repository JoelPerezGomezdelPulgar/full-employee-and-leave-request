import { Component, ElementRef, inject, OnInit, ViewChild, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MasterService } from '../../service/master-service';
import { AsyncPipe, DatePipe } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-leave-balance',
  imports: [FormsModule, DatePipe, AsyncPipe],
  templateUrl: './leave-balance.html',
  styleUrl: './leave-balance.css',
})
export class LeaveBalance implements OnInit {

  newLeaveObj: any = {
    "balanceId": 466,
    "empId": 0,
    "updatedDate": new Date(),
    "count": 0,
    "updateBy": 0,
    "leaveType": ""
  }

  @ViewChild("fromModel") fromModelViewChild!: ElementRef
  masterSrv = inject(MasterService)
  leaveBalanceList: any[] = []
  allEmpList$: Observable<any[]> = new Observable<any[]>

  constructor() {
    this.allEmpList$ = this.masterSrv.getAllEmpl()
    const localData = localStorage.getItem("leaveUser")
    if (localData != null) {
      const parseObj = JSON.parse(localData)
      this.newLeaveObj.updateBy = parseObj.empId
    }
  }

  ngOnInit(): void {
    this.getAllLeaves()
  }

  getAllLeaves() {
    this.masterSrv.getAllLeave().subscribe({
      next: (result: any[]) => {
        this.leaveBalanceList = result;
      }
    })
  }

  openModel() {
    if (this.fromModelViewChild) {
      this.fromModelViewChild.nativeElement.style.display = "block"
    }
  }

  closeModel() {
    if (this.fromModelViewChild) {
      this.fromModelViewChild.nativeElement.style.display = "none"
    }
  }

  onSaveBalance() {
    const payload = {
      empId: Number(this.newLeaveObj.empId),
      updatedDate: new Date().toISOString(),
      count: Number(this.newLeaveObj.count),
      updateBy: Number(this.newLeaveObj.updateBy),
      leaveType: this.newLeaveObj.leaveType
    };

    console.log(this.newLeaveObj)
    this.masterSrv.onAddLeaveBalance(payload).subscribe({
      next: res => {
        console.log("OK", res);
        alert("Leave Balance Updated");
      },
      error: err => {
        console.log("Mensaje:", err.error);
        console.error("ERROR BACKEND", err);
        alert("Error al guardar: " + (err.error?.message || err.statusText));
      }
    });
  }
}
