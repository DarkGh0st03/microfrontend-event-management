import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetailComponent } from "../detail/detail.component";

@Component({
  standalone: true,
  imports: [CommonModule, DetailComponent],
  selector: 'app-detail-entry',
  templateUrl: './entry.component.html',
  styleUrl: './entry.component.css'
})
export class RemoteEntryComponent {}
