import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LayoutService } from '../../../core/services/layout.service';
import { Subscription } from 'rxjs';

export interface SidebarItem {
  label: string;
  icon?: string;
  route?: string;
  badge?: string | number;
  children?: SidebarItem[];
}

export interface SidebarSection {
  title?: string;
  items: SidebarItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit, OnDestroy {
  protected layoutService = inject(LayoutService);
  private subscription = new Subscription();
  
  isOpen = true;
  
  sections: SidebarSection[] = [
    {
      title: 'PRINCIPAL',
      items: [
        { label: 'Dashboard', icon: 'grid', route: '/' },
        { label: 'Usuários', icon: 'users', route: '/usuarios/listar' },
        { label: 'Postagens', icon: 'file-text', route: '/postagens/listar' }
      ]
    }
  ];

  ngOnInit(): void {
    this.subscription.add(
      this.layoutService.sidebarOpen$.subscribe(isOpen => {
        this.isOpen = isOpen;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  getIconClass(icon?: string): string {
    const iconMap: { [key: string]: string } = {
      'grid': 'bi-grid-3x3-gap',
      'users': 'bi-people',
      'file': 'bi-file-earmark',
      'file-text': 'bi-file-text',
      'bar-chart': 'bi-bar-chart',
      'folder': 'bi-folder',
      'bell': 'bi-bell',
      'settings': 'bi-gear',
      'help-circle': 'bi-question-circle'
    };
    return iconMap[icon || ''] || 'bi-circle';
  }

  closeSidebar(): void {
    this.layoutService.closeSidebar();
  }
}

