import { MatToolbar } from "@angular/material/toolbar";
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule} from '@angular/material/icon';
import { CommonModule } from "@angular/common";
import { MatChipsModule } from '@angular/material/chips';
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatListModule } from '@angular/material/list';
import { MatLabel } from "@angular/material/input";
import { MatSelectionList } from "@angular/material/list";
import { MatTableModule} from '@angular/material/table';
import { ToolbarComponent } from "../components/toolbar/toolbar.component";



export const SharedModuels = [
    MatToolbar,
    MatToolbarModule,
    MatButtonModule,
    MatCardModule,
    MatDialogModule,
    MatIconModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    MatChipsModule,
    MatSlideToggleModule,
    MatListModule,
    MatLabel,
    MatSelectionList,
    MatTableModule,
    ToolbarComponent
]