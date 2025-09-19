import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex justify-center items-center" [class]="containerClass">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      <span *ngIf="message" class="ml-3 text-gray-600">{{ message }}</span>
    </div>
  `
})
export class LoadingSpinner {
  @Input() message?: string;
  @Input() containerClass = 'p-4';
}