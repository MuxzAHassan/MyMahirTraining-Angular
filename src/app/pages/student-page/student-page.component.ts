import { Component, OnInit } from '@angular/core';
import { SharedModuels } from '../../shared/shared-modules';
import { ApiService } from '../../services/api.service';
import { MatTableDataSource } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { DataService } from '../../services/data.service';
import { Router } from '@angular/router';

interface StudentItem{
  id: number,
  name: string,
  student_number: string,
  email: string,
  phone: string
}

@Component({
  selector: 'app-student-page',
  imports: [SharedModuels, RouterLink],
  templateUrl: './student-page.component.html',
  styleUrl: './student-page.component.css'
})
export class StudentPageComponent implements OnInit{
  public studentData: StudentItem[] = [];

  public dataSource = new MatTableDataSource(this.studentData);
  public displayedColumns: string[] = ['no','name','student_number','actions'];

  constructor(private apiService: ApiService, private dataService: DataService, private router: Router){}

  async ngOnInit() {
    try{
      let response: any = await this.apiService.httpGet('/students');
      console.log('response==>', response);
      this.studentData = response.data;
      this.dataSource = new MatTableDataSource(this.studentData);
      this.dataSource.data = this.dataSource.data.map((student,index)=>({
        ...student,
        no: index + 1,
      }));

    }catch(err){
      console.error('The error is: ',err);
    }
  }

  onLogout(){
    this.dataService.deleteStorage('token');
    this.router.navigateByUrl('/login');
  }

}
