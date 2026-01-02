import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  menuItems = [
  { name: 'Dashboard', icon: 'fa-solid fa-chart-line', route: '/dashboard' },
  { name: 'Wallet', icon: 'fa-solid fa-wallet', route: '/home' },
];

activities = [
  { name: 'Deposit Money', icon: 'fa-solid fa-wallet', route: '/home' },
  { name: 'Send Money', icon: 'fa-solid fa-paper-plane', route: '/home' },
  { name: 'Request Money', icon: 'fa-solid fa-hand-holding-usd', route: '/home' },
  { name: 'Exchange Money', icon: 'fa-solid fa-exchange-alt', route: '/home' },
  { name: 'Withdraw', icon: 'fa-solid fa-credit-card', route: '/home' },
  { name: 'Crypto Exchange', icon: 'fa-solid fa-coins', route: '/home' },
  { name: 'Investments', icon: 'fa-solid fa-chart-line', route: '/home' },
];

others = [
  { name: 'Disputes', icon: 'fa-solid fa-gavel', route: '/home' },
  { name: 'Tickets', icon: 'fa-solid fa-ticket-alt', route: '/home' },
  { name: 'Profile', icon: 'fa-solid fa-user-circle', route: '/profile' },
  { name: 'Verification', icon: 'fa-solid fa-id-card', route: '/home' },
];
}