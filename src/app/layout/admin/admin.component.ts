import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SideBarComponent } from './side-bar/side-bar.component';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-admin',
  imports: [RouterModule, SideBarComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
})
export class AdminComponent implements OnInit {
  constructor(private readonly titleService: Title) {}
  ngOnInit(): void {
    this.titleService.setTitle('MOULICIOUS - Administration Dashboard');
  }
}
