import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderSharedService } from '../headerupdate.service';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { FloatLabelModule } from 'primeng/floatlabel';
import { MatCardModule } from '@angular/material/card';
import { IftaLabelModule } from 'primeng/iftalabel';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { LookupResponse } from '../DTOs/LookupResponse';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { CommonConstants } from '../Constants/CommonConstant';
import { Businesspartnerservices } from '../services/businesspartnerservices';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { BusinessPartnerRequest } from '../DTOs/BusinessPartnerRequest';

@Component({
  selector: 'app-business-partner',
  imports: [
    ButtonModule,
    CardModule,
    ReactiveFormsModule,
    FloatLabelModule,
    InputTextModule,
    CommonModule,
    FormsModule,
    SelectModule,
    IftaLabelModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatSelectModule,
    MatCardModule,
    MatTableModule,
    MatIconModule
  ],
  templateUrl: './business-partner.html',
  styleUrl: './business-partner.css',
})
export class BusinessPartner implements OnInit {

  readonly commonConstants = CommonConstants;

  BpTypeList: LookupResponse[] = [];
  companyTypeList: LookupResponse[] = [];
  dealWithTypeList: LookupResponse[] = [];
  serviceTypeList: LookupResponse[] = [];
  iDTypeList: LookupResponse[] = [];
  docTypeList: LookupResponse[] = [];
  BankNameList: LookupResponse[] = [];

  IdentityFG!: FormGroup;

  bpFg = new FormGroup({
    companyName: new FormControl('', Validators.required),
    divisionCode: new FormControl('', Validators.required),
    pANNumber: new FormControl('', Validators.required),
    pANName: new FormControl('', Validators.required),
    bpName: new FormControl('', Validators.required),
    bpType: new FormControl(0, Validators.required),
    companyType: new FormControl(0, Validators.required),
    RegistrationNumber: new FormControl('', Validators.required),
    TANNumber: new FormControl('', Validators.required),
    DealsWith: new FormControl(0, Validators.required),
    ServiceType: new FormControl(0, Validators.required),
    creditDays: new FormControl(0),
    status: new FormControl(1),
    closeDate: new FormControl(''),
    identityRows: new FormArray([]),
    documentValidityRows: new FormArray([]),
    bankDetailsRows: new FormArray([]),
  });

  readonly maxIdentityRows = 6;
  readonly maxDocumentValidityRows = 6;
  readonly maxBankDetailsRows = 2;
  readonly minBankDetailsRows = 1;
  readonly minDocumentValidityRows = 1;
  readonly minIdentityRows = 1;

  identityDisplayedColumns: string[] = ['SrNo', 'IDType', 'IDNumber', 'actions'];
  identityDataSource = new MatTableDataSource<any>();


  saveRequest: BusinessPartnerRequest = {
    businessPartnerType: 0,
    pANNumber: '',
    pANName: '',
    RegistrationNumber: '',
    TANNumber: '',
    bpName: '',
    companyType: 0,
    dealsWith: 0,
    serviceType: 0,
    identityRows: [],
    documentValidityRows: [],
    bankDetailsRows: [],
    creditDays: 0,
    status: 0,
    closeDate: ''
  };



  constructor(
    private sharedService: HeaderSharedService,
    private businessPartnerService: Businesspartnerservices,
    private identityFb: FormBuilder,
    private cdRef: ChangeDetectorRef
  ) {
    this.sharedService.changeMessage('Business Partner');

    this.IdentityFG = this.identityFb.group({
      identityRows: this.identityFb.array([]),
    });
  }

  ngOnInit() {

    if (this.identityRows.length === 0) {
      this.addIdentityRow();
    }

    if (this.documentValidityRows.length === 0) {
      this.addDocumentValidityRow();
    }

    if (this.bankDetailsRows.length === 0) {
      this.addBankDetailsRow();
    }

    this.updateIdentityDataSource();

    this.businessPartnerService.getLocationList().subscribe((data) => {
      this.BpTypeList = data?.bpType || [];
      this.companyTypeList = data?.companyType || [];
      this.serviceTypeList = data?.serviceType || [];
      this.iDTypeList = data?.identityType || [];
      this.BankNameList = data?.bankMaster || [];
      this.dealWithTypeList = data?.dealsWith || [];
      this.docTypeList = data?.docType || [];

      this.cdRef.detectChanges();
    });
  }

  get identityRows() {
    return this.IdentityFG.get('identityRows') as FormArray;
  }

  get documentValidityRows() {
    return this.bpFg.get('documentValidityRows') as FormArray;
  }

  get bankDetailsRows() {
    return this.bpFg.get('bankDetailsRows') as FormArray;
  }

  private createDocumentValidityRow() {
    return this.identityFb.group({
      documentType: ['', Validators.required],
      validFrom: ['', Validators.required],
      validTo: ['', Validators.required],
    });
  }

  private createBankDetailsRow() {
    return this.identityFb.group({
      bankName: ['', Validators.required],
      accountHolderName: ['', Validators.required],
      accountNumber: ['', Validators.required],
      ifscCode: ['', Validators.required],
    });
  }

  addIdentityRow() {
    if (!this.canAddIdentityRow() || this.identityRows.length >= this.maxIdentityRows) return;

    const row = this.identityFb.group({
      identityType: ['', Validators.required],
      identityNumber: ['', Validators.required]
    });

    this.identityRows.push(row);
    this.updateIdentityDataSource();
  }

  addDocumentValidityRow() {
    if (!this.canAddDocumentValidityRow() || this.documentValidityRows.length >= this.maxDocumentValidityRows) return;
    this.documentValidityRows.push(this.createDocumentValidityRow());
  }

  addBankDetailsRow() {
    if (!this.canAddBankDetailsRow() || this.bankDetailsRows.length >= this.maxBankDetailsRows) return;
    this.bankDetailsRows.push(this.createBankDetailsRow());
  }

  canAddDocumentValidityRow() {
    return this.documentValidityRows.length === 0 || this.lastDocumentValidityRow.valid;
  }

  canAddIdentityRow() {
    return this.identityRows.length === 0 || this.lastIdentityRow.valid;
  }

  private get lastIdentityRow() {
    return this.identityRows.at(this.identityRows.length - 1) as FormGroup;
  }

  private get lastDocumentValidityRow() {
    return this.documentValidityRows.at(this.documentValidityRows.length - 1) as FormGroup;
  }




  removeIdentityRow(index: number) {
    this.identityRows.removeAt(index);
    this.updateIdentityDataSource();
  }

  removeDocumentValidityRow(index: number) {
    this.documentValidityRows.removeAt(index);
  }

  removeBankDetailsRow(index: number) {
    this.bankDetailsRows.removeAt(index);
  }

  updateIdentityDataSource() {
    this.identityDataSource.data = this.identityRows.controls;
  }

  private get lastBankDetailsRow() {
    return this.bankDetailsRows.at(this.bankDetailsRows.length - 1) as FormGroup;
  }


  canAddBankDetailsRow() {
    return this.bankDetailsRows.length === 0 || this.lastBankDetailsRow.valid;
  }


  saveBusinessPartner() {

    const formValue = this.bpFg.value;

    this.saveRequest = {
      businessPartnerType: formValue.bpType ?? 0,
      pANNumber: formValue.pANNumber ?? '',
      pANName: formValue.pANName ?? '',
      RegistrationNumber: formValue.RegistrationNumber ?? '',
      TANNumber: formValue.TANNumber ?? '',
      bpName: formValue.bpName ?? '',
      companyType: formValue.companyType ?? 0,
      dealsWith: formValue.DealsWith ?? 0,
      serviceType: formValue.ServiceType ?? 0,
      identityRows: this.identityRows.value.map((row: any) => ({
        idType: row.identityType ?? null,
        identityNumber: row.identityNumber ?? ''
      })),
      documentValidityRows: this.documentValidityRows.value.map((row: any) => ({
        documentType: row.documentType ?? null,
        validFrom: row.validFrom ?? '',
        validTo: row.validTo ?? ''
      })),
      bankDetailsRows: this.bankDetailsRows.value.map((row: any) => ({
        bankName: row.bankName ?? null,
        accountHolderName: row.accountHolderName ?? '',
        accountNumber: row.accountNumber ?? '',
        ifscCode: row.ifscCode ?? ''
      })),
      creditDays: formValue.creditDays ?? null,
      status: formValue.status ?? null,
      closeDate: formValue.closeDate ?? ''
    };

    console.log('Business Partner Save Request:', this.saveRequest);

    this.businessPartnerService.saveBusinessPartner(this.saveRequest).subscribe(
      response => {
        console.log('Business Partner saved successfully:', response);
        // Handle success, e.g., show a success message or navigate to another page
      },
      error => {
        console.error('Error saving Business Partner:', error);
        // Handle error, e.g., show an error message
      }
    );
    // Here you can call your service to save the business partner using this.saveRequest object      
  }


}