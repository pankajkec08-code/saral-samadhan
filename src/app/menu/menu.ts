import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";

import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-menu',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  @Input() collapsed = false;
  @Output() menuItemClicked = new EventEmitter<void>();
  homeOpen = false;
  masterOpen = false;
  transactionOpen = false;

  onMenuItemClick() {
    this.menuItemClicked.emit();
  }

  toggleHome() {
    const nextState = !this.homeOpen;
    this.homeOpen = nextState;
    this.masterOpen = false;
    this.transactionOpen = false;
  }

  toggleMaster() {
    const nextState = !this.masterOpen;
    this.masterOpen = nextState;
    this.homeOpen = false;
    this.transactionOpen = false;
  }

  toggleTransaction() {
    const nextState = !this.transactionOpen;
    this.transactionOpen = nextState;
    this.homeOpen = false;
    this.masterOpen = false;
  }
}
