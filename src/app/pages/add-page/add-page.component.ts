import { Component } from '@angular/core';
import { SharedModuels } from '../../shared/shared-modules';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-page',
  imports: [SharedModuels, RouterLink],
  standalone: true,
  templateUrl: './add-page.component.html',
  styleUrl: './add-page.component.css'
})
export class AddPageComponent {
  public studentForm: FormGroup;

  constructor(private fb: FormBuilder, private apiService: ApiService, private router: Router){
    this.studentForm = this.fb.group({
      name:['', Validators.required],
      student_number:['', Validators.required],
      email:['', [Validators.required, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]],
      phone:['', Validators.pattern(/^.{8}$/)],
    });
  }
  async onSubmit(){
    try{
      const studentData: any = this.studentForm.value;
      await this.apiService.httpPost('/students/add', studentData);
      console.log('Student Data added successfully');
      this.router.navigateByUrl('/students');
    } catch(err: any){
      console.error(err.message)
    }
  }
}
