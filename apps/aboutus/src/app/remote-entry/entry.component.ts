import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WhoWeAreComponent } from '../who-we-are/who-we-are.component'
import { WhatWeDoComponent } from '../what-we-do/what-we-do.component'
import { WhereWeDoItComponent } from '../where-we-do-it/where-we-do-it.component'
import { OurArtistComponent } from '../our-artist/our-artist.component'

@Component({
  standalone: true,
  imports: [CommonModule, WhoWeAreComponent, WhatWeDoComponent, WhereWeDoItComponent, OurArtistComponent],
  selector: 'app-aboutus-entry',
  templateUrl: './entry.component.html',
  styleUrl: './entry.component.css'
})
export class RemoteEntryComponent {}
