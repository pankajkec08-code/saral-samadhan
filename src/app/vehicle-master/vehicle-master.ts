import { Component, inject } from '@angular/core';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { FormControl, FormGroup, ReactiveFormsModule, RequiredValidator, Validators } from '@angular/forms';
import { HeaderSharedService } from '../headerupdate.service';
import { MatSelectModule } from '@angular/material/select';
import { OwnershipType } from '../DTOs/OwnershipType';
import { LookupResponse } from '../DTOs/LookupResponse';
import { ApiService } from '../services/api';

import {
  NgToastService

} from 'ng-angular-popup';




@Component({
  selector: 'app-vehicle-master',
  imports: [MatFormFieldModule,
    MatInputModule, MatDatepickerModule, ReactiveFormsModule, MatSelectModule],
  providers: [provideNativeDateAdapter()],
  templateUrl: './vehicle-master.html',
  styleUrls: ['./vehicle-master.css']
})


export class VehicleMaster {
  apiServices = inject(ApiService);

  chassis: any;

  locationList: LookupResponse[] = [];

  constructor(private toast: NgToastService, private sharedService: HeaderSharedService) {
    this.sharedService.changeMessage('Vehicle Master');
  };

  ngOnInit(): void {
    this.apiServices.getLocationList().subscribe(
      (data: LookupResponse[]) => {
        this.locationList = data;
        this.locationList.push({ id: 0, value: 'New Object' });
        // let newObject: LookupResponse[] = { id: 0, value: 'New Object' };
        //this.locationList.splice(0, 0, newObject);
      },
      (error) => {
        console.log('Error', error);
      });

  }


  ownershipType: OwnershipType[] = [
    { text: 'Own', value: 'O' },
    { text: 'Market', value: 'M' },
    { text: 'Supplier', value: 'S' },
  ];


  vehicleMasterFG = new FormGroup(
    {
      regisNumber: new FormControl('', Validators.required),
      chassisNumber: new FormControl('', Validators.required),
      engineNumber: new FormControl('', Validators.required),
      regisDate: new FormControl('', Validators.required),
      locationList: new FormControl('', Validators.required)
    });


  saveVehicleMaster() {
    this.chassis = this.vehicleMasterFG.get('chassisNumber')?.value;
    this.toast.danger(this.chassis, 'Chassis Number');
    console.log(this.vehicleMasterFG.get('chassisNumber')?.value);
  }


}


