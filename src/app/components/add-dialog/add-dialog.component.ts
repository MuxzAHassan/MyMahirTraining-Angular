import { Component, OnInit } from '@angular/core';
import { SharedModuels } from '../../shared/shared-modules';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-add-dialog',
  imports: [...SharedModuels],
  standalone: true,
  templateUrl: './add-dialog.component.html',
  styleUrl: './add-dialog.component.css'
})
export class AddDialogComponent implements OnInit{
  public todoForm: any = FormGroup;
  constructor(
    private formBuilder: FormBuilder,
    private dialogRef: MatDialogRef<AddDialogComponent>
  ){}

  ngOnInit(): void {
    this.todoForm = this.formBuilder.group({
      title: '',
    });
  }

  onDialogCancel(){
    this.dialogRef.close();
  }

  onDialogAdd(){
    let formData = this.todoForm.value;
    if(formData.title != ''){
      this.dialogRef.close(formData.title);
    }
  }
  
}
