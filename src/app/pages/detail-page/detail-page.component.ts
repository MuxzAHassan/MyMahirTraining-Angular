import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { SharedModuels } from '../../shared/shared-modules';
import { RouterLink } from '@angular/router';
import { ConvertPipe } from '../../pipes/convert.pipe';

@Component({
  selector: 'app-detail-page',
  imports: [SharedModuels, RouterLink, ConvertPipe],
  templateUrl: './detail-page.component.html',
  styleUrl: './detail-page.component.css'
})
export class DetailPageComponent implements OnInit{
  public id: any;
  public student: { id: number; name: string; email: string; student_number: string; phone: string; } | undefined;

  constructor(private activatedRoute: ActivatedRoute, private apiService: ApiService){
    this.id = this.activatedRoute.snapshot.paramMap.get('id');
  }
  async ngOnInit(){
    this.student = {id:this.id, name: '', email: '', student_number: '', phone: ''};
    let response: any = await this.apiService.httpGet('/students/'+this.id);
    if(response.success){
      console.log(response.data);
      this.student = response.data;
    }else{
      console.log('Error:', response.message);
    }
  }
}
