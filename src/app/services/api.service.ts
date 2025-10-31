import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DataService } from './data.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  public baseURL : string = 'http://localhost:3000/api';

  constructor(public httpClient: HttpClient, public dataService: DataService) { }

  httpGet(path: string){
    let fullURL: string = this.baseURL + path;
    return new Promise((resolve, reject)=>{
      this.httpClient.get(fullURL).subscribe({
        next: (response: any)=> {resolve(response)},
        error: (error: any)=>{reject(error)}
      })
    });
  }

  httpPost(path: string, payload: any){
    let fullURL: string = this.baseURL + path;
    // let token: string = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTksImVtYWlsIjoiS0lOR0BnbWFpbC5jb20iLCJpYXQiOjE3NjE4MTM5MTAsImV4cCI6MTc2MTkwMDMxMH0.4an4yGA8zre7g2KWb1orB4AV21X_M7QNH7JmlPZSZbk';
    let token: string = this.dataService.getLocalStorage('token');
    let headers = {headers: new HttpHeaders(
        {Authorization: `Bearer ${token}`}
      ).set('Content-Type', 'application/json')
    }

    return new Promise((resolve, reject)=>{
      this.httpClient.post(fullURL, payload, headers)
      .subscribe({
        next: (response: any)=> {resolve(response)},
        error: (error: any)=>{reject(error)}
      })
    });
    
  }

}
