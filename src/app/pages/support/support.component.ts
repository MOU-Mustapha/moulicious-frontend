import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-support',
  imports: [],
  templateUrl: './support.component.html',
  styleUrl: './support.component.scss',
})
export class SupportComponent implements OnInit {
  constructor(private readonly titleService: Title) {}
  ngOnInit(): void {
    this.titleService.setTitle('MOULICIOUS - Help');
    window.scrollTo({ behavior: 'smooth', top: 0 });
  }
}
