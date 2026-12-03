import { ChangeDetectionStrategy, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import {
  MatDateRangePicker,
  MatDatepickerInput,
  MatDatepickerInputEvent,
  MatDatepickerModule,
} from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { SearchService } from '../search.service';
import { JsonPipe } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DateAdapter, MatNativeDateModule } from '@angular/material/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { EventService } from '@progetto-tirocinio/services';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
;
@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatDatepickerModule,
    MatFormFieldModule,
    JsonPipe,
    FormsModule,
    ReactiveFormsModule,
    MatNativeDateModule,
    MatSelectModule,
    MatButtonModule,
    MatInputModule
  ],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.css',
  providers: [provideNativeDateAdapter()],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavigationComponent implements OnInit {
  genres: string[] = [];
  selectedGenre = '';

  @ViewChild('startDate') startDateInput!: MatDatepickerInput<Date>;
  @ViewChild('endDate') endDateInput!: MatDatepickerInput<Date>;

  constructor(
    private eventService: EventService,
    private searchService: SearchService,
    private dateAdapter: DateAdapter<Date>
  ) {
    this.dateAdapter.setLocale('it');
  }
  ngOnInit(): void {
    this.getGenres();
  }

  onSearchEvent(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchService.updateSearchTermEvent(target?.value || '');
  }

  onSearchArtist(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchService.updateSearchTermArtist(target?.value || '');
  }

  getGenres(): void {
    this.eventService.getGenres().subscribe((genres) => {
      this.genres = genres;
    });
  }

  onGenreChange(genre: string): void {
    this.selectedGenre = genre;
    this.searchService.updateSelectedGenre(genre);
  }

  onStartDateChange(event: MatDatepickerInputEvent<Date>): void {
    {
      this.searchService.updateStartDate(event.value);
    }
  }

  onEndDateChange(event: MatDatepickerInputEvent<Date>): void {
    {
      this.searchService.updateEndDate(event.value);
    }
  }


}
