import { Component } from '@angular/core';
import { NgToastComponent, NgToastService, TOAST_POSITIONS, ToastPosition } from 'ng-angular-popup';
import { ApiService } from '../services/api';
import { HeaderSharedService } from '../headerupdate.service';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(private toast: NgToastService, private apiService: ApiService, private sharedService: HeaderSharedService,) {
    this.sharedService.changeMessage('');
  }

  ApiTest() {
    this.apiService.ApiTest().subscribe({
      next: (response) => {

        console.log('login successfulle', response);
      },
      error: (err) => {
        console.error('Login Failed', err)
        //  this.toast.danger('Login Failed', 'Error');
        return;
      }
    });
  };

  loginUser(uname: any, pass: any) {
    console.log(uname.value);
    console.log(pass.value);
    if (uname.value === "") {
      this.toast.danger('User Name Required', 'Error');
      return;
    }
    if (pass.value === "") {
      this.toast.danger('Password Required', 'Error');
      return;
    }
    uname.value = null;
    pass.value = null;

    this.showToast();

  }
  showToast() {
    this.toast.success('Operation successful!', 'Success');
  }

}
