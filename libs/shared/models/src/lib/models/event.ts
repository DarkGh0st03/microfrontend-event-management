export class Event {
  id:number;
  name: string;
  artist: string;
  genre: string;
  dateTime: Date;
  location: string;
  description: string;
  longDescription: string;
  price: number;
  eventImageUrl: string;

  constructor(
    id:number,
    name: string,
    artist: string,
    genre: string,
    dateTime: Date,
    location: string,
    description: string,
    longDescription: string,
    price: number,
    eventImageUrl: string,
  ) {
    this.id = id;
    this.name = name;
    this.artist = artist;
    this.genre = genre;
    this.dateTime = dateTime;
    this.location = location;
    this.description = description;
    this.longDescription = longDescription;
    this.price = price;
    this.eventImageUrl = eventImageUrl;
  }
}
