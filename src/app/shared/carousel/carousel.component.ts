import { Component, Input, signal, computed, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

function toIndices(n: number): number[] {
  return Array.from({ length: Math.max(0, n) }, (_, i) => i);
}

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="carousel-wrap" [class.carousel-wrap--dark]="theme === 'dark'">
      <button type="button" class="carousel-btn prev" (click)="prev()" aria-label="Previous slide">
        <span class="arrow">‹</span>
      </button>
      <div class="carousel-viewport">
        <div
          class="carousel-track"
          [class.carousel-track--no-transition]="noTransition()"
          [style.--item-w.px]="itemWidth"
          [style.--gap.px]="gap"
          [style.transform]="'translateX(' + offset() + 'px)'"
          (transitionend)="onTransitionEnd()"
        >
          <ng-content></ng-content>
        </div>
      </div>
      <button type="button" class="carousel-btn next" (click)="next()" aria-label="Next slide">
        <span class="arrow">›</span>
      </button>
      @if (showDots && dotCount > 1) {
        <div class="carousel-dots">
          @for (i of dotIndices; track i) {
            <button type="button" class="dot" [class.active]="effectiveIndex() === i" (click)="goTo(i)" [attr.aria-label]="'Go to slide ' + (i + 1)"></button>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .carousel-wrap {
      position: relative;
      overflow: hidden;
      border-radius: 1.25rem;
    }
    .carousel-viewport {
      overflow: hidden;
    }
    .carousel-track {
      display: flex;
      gap: var(--gap, 24px);
      transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      padding: 0.5rem 0;
    }
    .carousel-track--no-transition {
      transition: none !important;
    }
    .carousel-track ::ng-deep > * {
      flex: 0 0 var(--item-w, 320px);
      min-width: var(--item-w, 320px);
    }
    .carousel-btn {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: none;
      background: rgba(255,255,255,0.95);
      box-shadow: 0 4px 20px rgba(0,0,0,0.12);
      cursor: pointer;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
    }
    .carousel-btn:hover {
      transform: translateY(-50%) scale(1.08);
      box-shadow: 0 6px 24px rgba(0,0,0,0.18);
    }
    .carousel-btn:active {
      transform: translateY(-50%) scale(0.98);
    }
    .carousel-btn.prev { left: 12px; }
    .carousel-btn.next { right: 12px; }
    .arrow { font-size: 1.75rem; color: #0d9488; font-weight: 300; line-height: 1; }
    .carousel-wrap--dark .carousel-btn {
      background: rgba(26, 26, 26, 0.9);
      border: 1px solid rgba(255,255,255,0.1);
      box-shadow: 0 4px 24px rgba(0,0,0,0.4);
    }
    .carousel-wrap--dark .carousel-btn:hover {
      background: rgba(38, 38, 38, 0.95);
      border-color: rgba(234, 179, 8, 0.4);
      box-shadow: 0 6px 28px rgba(0,0,0,0.5);
    }
    .carousel-wrap--dark .arrow {
      color: #eab308;
    }
    .carousel-dots {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin-top: 1.25rem;
      padding-bottom: 0.25rem;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      border: none;
      background: rgba(13, 148, 136, 0.3);
      cursor: pointer;
      transition: background 0.25s, transform 0.25s;
    }
    .dot:hover, .dot.active {
      background: #0d9488;
      transform: scale(1.25);
    }
    .carousel-wrap--dark .dot {
      background: rgba(255,255,255,0.2);
    }
    .carousel-wrap--dark .dot:hover,
    .carousel-wrap--dark .dot.active {
      background: #eab308;
      transform: scale(1.25);
    }
  `],
})
export class CarouselComponent implements OnInit, OnDestroy {
  @Input() slideCount = 1;
  /** When set, carousel loops infinitely; parent should render duplicate slides (e.g. 4 tips twice = 8 slides). */
  @Input() loopSize = 0;
  @Input() itemWidth = 320;
  @Input() gap = 24;
  @Input() showDots = true;
  @Input() theme: 'light' | 'dark' = 'light';
  @Input() autoPlayMs = 0;

  currentIndex = signal(0);
  noTransition = signal(false);
  offset = computed(() => -this.currentIndex() * (this.itemWidth + this.gap));
  /** For dots: show only loopSize dots when looping, else slideCount. */
  get dotCount(): number {
    return this.loopSize > 0 ? this.loopSize : this.slideCount;
  }
  get dotIndices(): number[] {
    return toIndices(this.dotCount);
  }
  /** Active dot index (0..dotCount-1). */
  effectiveIndex = computed(() => {
    const i = this.currentIndex();
    return this.loopSize > 0 ? i % this.loopSize : i;
  });

  private autoPlayId: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    if (this.autoPlayMs > 0 && this.slideCount > 1) {
      this.autoPlayId = setInterval(() => this.next(), this.autoPlayMs);
    }
  }

  ngOnDestroy(): void {
    if (this.autoPlayId) clearInterval(this.autoPlayId);
  }

  onTransitionEnd(): void {
    if (this.loopSize > 0 && this.currentIndex() === this.loopSize) {
      this.noTransition.set(true);
      this.currentIndex.set(0);
      setTimeout(() => this.noTransition.set(false), 0);
    }
  }

  next(): void {
    const n = this.slideCount;
    if (n <= 0) return;
    if (this.loopSize > 0) {
      const i = this.currentIndex();
      if (i === this.loopSize - 1) {
        this.currentIndex.set(this.loopSize);
      } else {
        this.currentIndex.update((idx) => idx + 1);
      }
    } else {
      this.currentIndex.update((i) => (i + 1) % n);
    }
  }

  prev(): void {
    const n = this.slideCount;
    if (n <= 0) return;
    if (this.loopSize > 0) {
      const i = this.currentIndex();
      if (i === 0) {
        this.currentIndex.set(this.loopSize - 1);
      } else {
        this.currentIndex.update((idx) => idx - 1);
      }
    } else {
      this.currentIndex.update((i) => (i - 1 + n) % n);
    }
  }

  goTo(i: number): void {
    const target = Math.max(0, Math.min(i, this.dotCount - 1));
    this.currentIndex.set(target);
  }
}
