import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

export type SnackbarType = 'success' | 'warning' | 'danger';

@Injectable({ providedIn: 'root' })
export class SnackbarService {
  private readonly defaultDuration = 5000;

  constructor(private snackBar: MatSnackBar) {}

  success(message: string, duration = this.defaultDuration): void {
    this.open(message, 'success', duration, 'check_circle');
  }

  warning(message: string, duration = this.defaultDuration): void {
    this.open(message, 'warning', duration, 'warning');
  }

  danger(message: string, duration = 7000): void {
    this.open(message, 'danger', duration, 'error');
  }

  private open(
    message: string,
    type: SnackbarType,
    duration: number,
    icon: string
  ): void {
    const config: MatSnackBarConfig = {
      duration,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      panelClass: [`snackbar-${type}`, 'snackbar-with-icon'],
      data: { message, icon },
    };
    this.snackBar.open(message, 'Close', config);
  }
}
