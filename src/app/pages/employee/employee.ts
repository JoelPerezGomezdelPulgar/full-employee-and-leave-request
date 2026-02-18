import { Component, inject } from '@angular/core';
import { ApiResponseModel, EmployeeModel } from '../../models/Employee.model';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-employee',
  imports: [FormsModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class Employee {

  employeeObj: EmployeeModel = new EmployeeModel();
  employeeList: EmployeeModel[] = [];
  http = inject(HttpClient)

  ngOnInit(): void {
    this.getAllEmployees();
  }

  getAllEmployees() {
    this.http.get<EmployeeModel[]>("https://api.freeprojectapi.com/api/LeaveTracker/getAllEmployee").subscribe({
      next: (result: EmployeeModel[]) => {
        this.employeeList = result;
      },
      error: (error: any) => {

      }
    })
  }

  onSaveEmployee() {
    this.http.post<ApiResponseModel>("https://api.freeprojectapi.com/api/LeaveTracker/CreateNewEmployee", this.employeeObj).subscribe({
      next: (result: ApiResponseModel) => {
        debugger
        alert(result.message);
        this.getAllEmployees();
      },
      error: (error: any) => {
        debugger
        alert("Error Occurred while saving employee details.");
      },
    })
  }

  onEdit(obj: EmployeeModel) {
    this.employeeObj = obj
  }

  onUpdateEmployee() {
    this.http.put<ApiResponseModel>("https://api.freeprojectapi.com/api/LeaveTracker/UpdateEmployee?id=" + this.employeeObj.empId, this.employeeObj).subscribe({
      next: (result: ApiResponseModel) => {
        debugger
        alert(result.message);
        this.getAllEmployees();
      },
      error: (error: any) => {
        debugger
        alert("Error Occurred while saving employee details.");
      },
    })
  }

  onDeleteEmployee(id: number) {
    const isConfirm = confirm("Are you sure to delete this employee?");
    if (isConfirm) {
      this.http.delete<ApiResponseModel>("https://api.freeprojectapi.com/api/LeaveTracker/DeleteEmployee?id=" + id).subscribe({
        next: (result: ApiResponseModel) => {
          debugger
          alert(result.message);
          this.getAllEmployees();
        },
        error: (error: any) => {
          debugger
          alert("Error Occurred while saving employee details.");
        },
      })
    }

  }

}
