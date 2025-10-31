import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, ReactiveFormsModule, FormsModule } from '@angular/forms'
import { SharedModuels } from '../../shared/shared-modules';

@Component({
  selector: 'app-calculator-page',
  imports: [ReactiveFormsModule, SharedModuels],
  templateUrl: './calculator-page.component.html',
  styleUrl: './calculator-page.component.css'
})
export class CalculatorPageComponent implements OnInit {
  public calculateForm: any = FormGroup;
  public result: number = 0;
  constructor(private formBuilder: FormBuilder){}
  
  ngOnInit(){
    this.calculateForm = this.formBuilder.group({
      textField: '',
      textField2: ''
    })
  }

  onAdd(){
    console.log('this is add function');
    var formData = this.calculateForm.value;

    if(formData.textField != '' && formData.textField2 != ''){
      if(this.validateForm(formData))
      this.result = formData.textField + formData.textField2;
    }
  }

  validateForm(formData: any): boolean{
    return formData.textField != '' && formData.textField2 != '';
  }

  onSubtract(){
    console.log('this is subtract function');
    var formData = this.calculateForm.value;

    if(formData.textField != '' && formData.textField2 != ''){
      this.result = formData.textField - formData.textField2;
    }
  }

  onMultiply(){
    console.log('this is multiply function');
    var formData = this.calculateForm.value;

    if(formData.textField != '' && formData.textField2 != ''){
      this.result = formData.textField * formData.textField2;
    }
  }

  onDivide(){
    console.log('this is divide function');
    var formData = this.calculateForm.value;

    if(formData.textField != '' && formData.textField2 != ''){
      this.result = formData.textField / formData.textField2;
    }
  }

  }
