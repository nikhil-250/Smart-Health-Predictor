import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CarouselComponent } from '../../shared/carousel/carousel.component';

const EXPLORE_CARDS = [
  { id: 1, title: 'Heart health', body: 'Learn about blood pressure, cholesterol, and heart attack risk factors.', icon: 'favorite', route: '/predict' },
  { id: 2, title: 'Diabetes awareness', body: 'Blood sugar, BMI, and lifestyle factors that affect diabetes risk.', icon: 'monitor_heart', route: '/predict' },
  { id: 3, title: 'Respiratory conditions', body: 'Asthma, flu, and COPD—symptoms and when to get checked.', icon: 'air', route: '/predict' },
  { id: 4, title: 'Mental wellness', body: 'Stress and anxiety indicators and resources for support.', icon: 'psychology', route: '/predict' },
  { id: 5, title: 'Digestive health', body: 'GERD, liver conditions, and gut health basics.', icon: 'biotech', route: '/predict' },
];

@Component({
  selector: 'app-explore',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, CarouselComponent],
  templateUrl: './explore.component.html',
  styleUrl: './explore.component.scss',
})
export class ExploreComponent {
  cards = EXPLORE_CARDS;
}
