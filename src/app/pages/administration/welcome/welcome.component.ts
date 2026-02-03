import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { fadeDown, fadeUp } from '../../../shared/animations/fade';

@Component({
  selector: 'app-welcome',
  imports: [RouterModule],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.scss',
  animations: [fadeUp, fadeDown],
})
export class WelcomeComponent implements OnInit {
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
  }
}
