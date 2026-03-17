import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

const CAROUSEL_IMAGES = [
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1920&q=80',
  'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1920&q=80',
  'https://images.unsplash.com/photo-1571019614242-7bf49613dd08?w=1920&q=80',
  'https://images.unsplash.com/photo-1544367567-0f2fcb009e0d?w=1920&q=80',
  'https://images.unsplash.com/photo-1506126613408-eca67ce4cd5f?w=1920&q=80',
  'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1920&q=80',
  'https://images.unsplash.com/photo-1576671081837-49000212a370?w=1920&q=80',
  'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1920&q=80',
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&q=80',
  'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=1920&q=80',
  'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1920&q=80',
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&q=80',
  'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=1920&q=80',
  'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=1920&q=80',
  'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=1920&q=80',
  'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1920&q=80',
  'https://images.unsplash.com/photo-1532384552488-8e9c0e0b42e2?w=1920&q=80',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1920&q=80',
  'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=1920&q=80',
  'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=1920&q=80',
  'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=1920&q=80',
];

@Component({
  selector: 'app-background-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './background-carousel.component.html',
  styleUrl: './background-carousel.component.scss',
})
export class BackgroundCarouselComponent implements OnInit, OnDestroy {
  readonly images = CAROUSEL_IMAGES;
  currentIndex = 0;
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private readonly intervalMs = 5000;
  private readonly transitionMs = 2000;

  ngOnInit(): void {
    this.intervalId = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
    }, this.intervalMs);
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  isActive(i: number): boolean {
    return i === this.currentIndex;
  }
}
