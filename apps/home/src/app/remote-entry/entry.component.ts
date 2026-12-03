import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventsComponent } from '../events/events.component';
import {NavigationComponent} from '../navigation/navigation.component';
import {MatPaginatorIntl, MatPaginatorModule} from '@angular/material/paginator';

@Component({
  standalone: true,
  imports: [CommonModule, EventsComponent, NavigationComponent, MatPaginatorModule],
  selector: 'app-home-entry',
  templateUrl: './entry.component.html',
  styleUrl: './entry.component.css'
})
export class RemoteEntryComponent {

}


