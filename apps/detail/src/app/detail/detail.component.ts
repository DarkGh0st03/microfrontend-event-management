import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Event } from '@progetto-tirocinio/models';
import {MatIconModule} from '@angular/material/icon';
import { EventService } from '@progetto-tirocinio/services';
import {ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { LOCALE_ID } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeIt from '@angular/common/locales/it';

registerLocaleData(localeIt);


@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule, NgFor, MatIconModule],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.css',
  providers: [{ provide: LOCALE_ID, useValue: 'it-IT' }]
})

export class DetailComponent implements OnInit {
  event: Event | undefined;
  iframeUrl: SafeResourceUrl | undefined;
  email: string = 'events@example.com';

  constructor(private route: ActivatedRoute, private eventService: EventService,private sanitizer: DomSanitizer) {
    
  }

  ngOnInit(): void {
    const eventId = this.route.snapshot.paramMap.get('id'); // Recupera l'ID dall'URL
    if (eventId) {
      this.eventService.getEventById(+eventId).subscribe((event) => {
        this.event = event;
        this.iframeUrl = this.getMapUrl(this.event.location);
      });
    }
  }

  getMapUrl(location: string): SafeResourceUrl {
    const encodedLocation = encodeURIComponent(location);
    const url = `https://maps.google.com/maps?q=${encodedLocation}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

}
