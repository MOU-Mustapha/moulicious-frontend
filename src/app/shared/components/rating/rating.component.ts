import { Component, Input, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-rating',
  imports: [MatIconModule],
  templateUrl: './rating.component.html',
  styleUrl: './rating.component.scss',
})
export class RatingComponent implements OnInit {
  @Input() rating: number;
  constructor() {}
  ngOnInit(): void {
    this.rating = this.rating > 5 ? 5 : Math.floor(this.rating);
  }
}
