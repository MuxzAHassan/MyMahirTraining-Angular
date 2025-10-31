import { Component } from '@angular/core';
import { SharedModuels } from '../../shared/shared-modules';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-login',
  imports: [SharedModuels],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  public loginForm: FormGroup;
  public hidePassword: boolean = true;

  constructor(private fb: FormBuilder, private apiService: ApiService, private router: Router, private data: DataService){
    this.loginForm = this.fb.group({
      email: ['',[Validators.required, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]],
      password: ['', Validators.required]
    })
  }

  togglePassword(){
    this.hidePassword = !this.hidePassword;
  }

  async onSubmit(){
    try{
      const loginData: any = this.loginForm.value;
      const response: any = await this.apiService.httpPost('/auth/login', loginData);
      if(response.success){
        console.log('login berjaya');
        this.router.navigateByUrl('/students');

        //SAVE TOKEN
        let token: any = response.token;
        if(token){
          this.data.setLocalStorage('token', token);
        }
      }
      
    } catch(err: any){
      console.error(err.message)
      alert('Credentials x betul');
    }

  }
}
