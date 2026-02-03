import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements OnInit {
  constructor(private readonly titleService: Title) {}
  ngOnInit(): void {
    this.titleService.setTitle('MOULICIOUS - About');
    window.scrollTo({ behavior: 'smooth', top: 0 });
  }
}
