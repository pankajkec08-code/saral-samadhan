import { Component } from '@angular/core';
import { HeaderSharedService } from '../headerupdate.service';
import { NgToastService } from 'ng-angular-popup';
@Component({
  selector: 'app-location-master',
  imports: [],
  templateUrl: './location-master.html',
  styleUrl: './location-master.css',
})
export class LocationMaster {

  constructor(private toast: NgToastService, private sharedService: HeaderSharedService) {
    this.sharedService.changeMessage('Vehicle Master');
  };
}
