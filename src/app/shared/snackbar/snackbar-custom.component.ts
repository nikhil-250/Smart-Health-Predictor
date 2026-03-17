import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_SNACK_BAR_DATA, MatSnackBarRef } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

export interface SnackbarData {
  message: string;
  icon?: string;
}

@Component({
  selector: 'app-snackbar-custom',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  template: `
    <span class="snackbar-content">
      <mat-icon class="snackbar-icon">{{ data?.icon || 'info' }}</mat-icon>
      <span class="snackbar-message">{{ data?.message }}</span>
    </span>
    <button mat-icon-button (click)="close()" aria-label="Close">
      <mat-icon>close</mat-icon>
    </button>
  `,
  styles: [`
    :host {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 48px;
    }
    .snackbar-content {
      display: flex;
      align-items: center;
      gap: 10px;
      flex: 1;
    }
    .snackbar-icon {
      flex-shrink: 0;
      opacity: 0.95;
    }
    .snackbar-message {
      line-height: 1.4;
    }
  `],
})
export class SnackbarCustomComponent {
  constructor(
    public ref: MatSnackBarRef<SnackbarCustomComponent>,
    @Inject(MAT_SNACK_BAR_DATA) public data: SnackbarData
  ) {}

  close(): void {
    this.ref.dismiss();
  }
}
