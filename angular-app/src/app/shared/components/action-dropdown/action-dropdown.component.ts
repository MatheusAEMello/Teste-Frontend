import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface ActionItem {
  label: string;
  icon?: string;
  route?: (string | number)[];
  action?: () => void;
  className?: string;
}

@Component({
  selector: 'app-action-dropdown',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './action-dropdown.component.html',
  styleUrl: './action-dropdown.component.css'
})
export class ActionDropdownComponent {
  @Input() id!: string | number;
  @Input() actions: ActionItem[] = [];
  @Input() buttonClass: string = 'btn-outline-secondary';

  get dropdownId(): string {
    return `dropdownMenuButton${this.id}`;
  }

  onActionClick(action: ActionItem): void {
    if (action.action) {
      action.action();
    }
  }
}

