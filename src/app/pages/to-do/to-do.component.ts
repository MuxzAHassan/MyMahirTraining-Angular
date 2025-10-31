import { Component, OnInit } from '@angular/core';
import { SharedModuels } from '../../shared/shared-modules';
import { MatDialog } from '@angular/material/dialog';
import { AddDialogComponent } from '../../components/add-dialog/add-dialog.component';
import { DataService } from '../../services/data.service';
import { MatSelectionList } from '@angular/material/list';


@Component({
  selector: 'app-to-do',
  imports: [...SharedModuels],
  templateUrl: './to-do.component.html',
  styleUrl: './to-do.component.css'
})
export class ToDoComponent {
  public todoList = [
    {title: 'Beli Makanan', time: 'Now', selected: true},
    {title: 'Jogging', time: 'Later', selected: false},
    {title: 'Kasi kucing makan', time: 'Later', selected: false},
  ];

  constructor(
    private dataService: DataService,
    public dialog: MatDialog
  ){}

  ngOnInit(){
    
  }

  onAdd(){
    const dialogRef = this.dialog.open(AddDialogComponent);
    dialogRef.afterClosed().subscribe((result)=>{
      if(result){
        this.todoList.push({title: result, time: 'Now' , selected: false});
        this.dataService.setLocalStorage( 'todoList', this.todoList);
      }
    }
  )
  }

  onSelected(index: number){
    this.todoList[index].selected = !this.todoList[index].selected;
    return this.dataService.setLocalStorage('todo', this.todoList);
  }

  onDelete(index: number){
    let confirmation = confirm("delete?");
    if(confirmation){
      this.todoList.splice(index,1);
    }
    this.dataService.setLocalStorage('todoList', this.todoList);
  }
}
