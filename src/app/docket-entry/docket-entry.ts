import { Component } from '@angular/core';
import { NgToastService } from 'ng-angular-popup';
import { HeaderSharedService } from '../headerupdate.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { OwnershipType } from '../DTOs/OwnershipType';
import { LookupResponse } from '../DTOs/LookupResponse';
import { ApiService } from '../services/api';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { CommonConstants } from '../Constants/CommonConstant';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { MatRadioModule } from "@angular/material/radio";
@Component({
  selector: 'app-docket-entry',
  imports: [MatFormFieldModule,
    MatInputModule, MatDatepickerModule, ReactiveFormsModule, MatSelectModule, MatTableModule, MatCardModule, MatIconModule, MatButtonModule, MatNativeDateModule, MatRadioModule],
  templateUrl: './docket-entry.html',
  styleUrls: ['./docket-entry.css'],
})
export class DocketEntry {

  readonly commonConstants = CommonConstants;



  docketEntryFG!: FormGroup;

  ewbFormGroup!: FormGroup;

  chargeCodeFG!: FormGroup;



  displayedColumns: string[] = ['EWBNo', 'EWBDate', 'EWBValidUpto', 'InvoiceNo', 'InvoiceDate', 'actions'];
  dataSource = new MatTableDataSource<any>();



  chargeCodeDisplayedColumns: string[] = ['ChargeCode', 'ChargeAmount', 'ChargeCodeActions'];
  chargeCodeDataSource = new MatTableDataSource<any>();




  constructor(private fb: FormBuilder, private chargefb: FormBuilder, private ewbfb: FormBuilder, private toast: NgToastService, private sharedService: HeaderSharedService) {
    this.sharedService.changeMessage('Docket Entry');
    this.docketEntryFG = this.fb.group({
      rows: this.fb.array([]),
    });


    this.ewbFormGroup = this.ewbfb.group({
      ewbAvailable: ['No'],
      ewbRows: this.ewbfb.array([]),
    });

    this.chargeCodeFG = this.chargefb.group({
      chargeCodeRows: this.chargefb.array([]),
    });

    this.updateDataSource();
    this.updateChargeCodeDataSource();

    // Subscribe to ewbAvailable changes to clear rows when set to 'No'
    this.ewbFormGroup.get('ewbAvailable')?.valueChanges.subscribe(value => {
      if (value === 'No') {
        this.clearAllRows();
      }
    });
  };


  get rowForms() {
    return this.ewbFormGroup.get('ewbRows') as FormArray;
  }

  get isAddRowEnabled(): boolean {
    return this.ewbFormGroup.get('ewbAvailable')?.value === 'Yes';
  }

  addRow() {
    const row = this.ewbfb.group({
      ewbNo: new FormControl(''),
      ewbDate: new FormControl(''),
      ewbValidUpto: new FormControl(''),
      invoiceNumber: new FormControl(''),
      invoiceDate: new FormControl('')
    });
    this.rowForms.push(row);
    this.updateDataSource();
  }


  get chargecoderowForms() {
    return this.chargeCodeFG.get('chargeCodeRows') as FormArray;
  }

  addChargeCodeRow() {
    const row = this.chargefb.group({
      chargeCode: [''],
      chargeAmount: ['']
    });
    this.chargecoderowForms.push(row);
    this.updateChargeCodeDataSource();
  }



  createRow(): FormGroup {
    return this.ewbfb.group({
      ewbNo: new FormControl(''),
      ewbDate: new FormControl(''),
      ewbValidUpto: new FormControl(''),
      invoiceNumber: new FormControl(''),
      invoiceDate: new FormControl(''),
    });
  }


  removeRow(index: number) {
    this.rowForms.removeAt(index);
    this.updateDataSource();
  }

  clearAllRows() {
    while (this.rowForms.length > 0) {
      this.rowForms.removeAt(0);
    }
    this.updateDataSource();
  }

  updateDataSource() {
    this.dataSource.data = this.rowForms.controls;
  }

  removeChargeCodeRow(index: number) {
    this.chargecoderowForms.removeAt(index);
    this.updateChargeCodeDataSource();
  }

  updateChargeCodeDataSource() {
    this.chargeCodeDataSource.data = this.chargecoderowForms.controls;
  }

  SaveData() {
    console.log('Docket Entry Form Data:', this.docketEntryFG.value);
    console.log('Charge Code Form Data:', this.chargeCodeFG.value);
    console.log('EWB Form Data:', this.ewbFormGroup.value);
  }

  // addRow() {
  //   //const newRow = { id: this.dataSource.data.length + 1, EWBNo: '', EWBDate: '', EWBValidUpto: '', InvoiceNo: '', InvoiceDate: '' };
  //   // Update the data array
  //   const data = this.dataSource.data;
  //   data.push(this.createRow().value); // Add the new row's form values
  //   this.dataSource.data = data; // Re-assigning triggers the table update
  // }


  // // 2. Logic to remove the row
  // removeRow(index: number) {
  //   const data = this.dataSource.data;
  //   data.splice(index, 1);
  //   this.dataSource.data = [...data]; // Trigger table refresh
  // }

}
