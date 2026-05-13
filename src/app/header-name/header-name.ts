import { Component } from '@angular/core';
import { HeaderSharedService } from '../headerupdate.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header-name',
  imports: [CommonModule],
  templateUrl: './header-name.html',
  styleUrl: './header-name.css',
})
export class HeaderName {
  isHeaderAvailable: boolean = true;
  message: string = '';
  constructor(private sharedService: HeaderSharedService) { }
  ngOnInit() {
    this.sharedService.currentMessage.subscribe(message => {
      this.message = message;

    });

  }
}