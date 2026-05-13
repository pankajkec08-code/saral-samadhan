import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgToastComponent } from 'ng-angular-popup';
import { Menu } from "./menu/menu";
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { HeaderSharedService } from './headerupdate.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgToastComponent, Menu, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {



  message: string = '';
  protected readonly title = signal('saral-samadhan');
  screenWidth: number = 0;
  displaySize: string = '';

  showNavbar: boolean = true;
  showHeader: boolean = true;
  sidebarVisible: boolean = true;

  constructor(private router: Router, public headerService: HeaderSharedService) {
    this.headerService.currentMessage.subscribe(message => {
      this.message = message;
      this.showHeader = this.message.length > 0;
    });

    this.updateLayoutForRoute(this.router.url);
  }

  toggleSidebar() {
    this.sidebarVisible = !this.sidebarVisible;
  }

  hideSidebar() {
    this.sidebarVisible = false;
  }

  ngOnInit() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      const nav = event as NavigationEnd;
      this.updateLayoutForRoute(nav.urlAfterRedirects || nav.url);
    });
  }

  private updateLayoutForRoute(url: string) {
    const currentPath = url.split('?')[0].split('#')[0];
    const isLoginPage = currentPath === '/login';
    this.showNavbar = !isLoginPage;
    if (isLoginPage) {
      this.sidebarVisible = false;
    }
  }

}
