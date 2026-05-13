import { Component, ViewChild, ElementRef, inject } from '@angular/core';
import { NgToastService } from 'ng-angular-popup';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../auth';
import { error } from 'console';
@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private apiService = inject(AuthService);
  constructor(private toast: NgToastService, private router: Router, private currentRoute: ActivatedRoute) {

  }
  returnUrl: any;
  ngOnIt() {
    this.returnUrl = this.currentRoute.snapshot.queryParams['returnUrl'];

  }

  payload: any;
  @ViewChild('closebutton') closebutton!: ElementRef;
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

    this.payload = { "username": uname.value, "passwordHash": pass.value };

    this.apiService.login(this.payload).subscribe({
      next: (response) => {

        console.log('login successfulle', response.result);
      },
      error: (err) => {
        console.error('Login Failed', err)
        this.toast.danger('Login Failed', 'Error');
        return;
      }
    });
    uname.value = null;
    pass.value = null;
    this.closebutton.nativeElement.click();
    //if (this.returnUrl === "") {
    this.router.navigateByUrl('/home');
    // }
    // else {
    //   console.log(this.returnUrl);
    //   this.router.navigate(this.returnUrl);
    // }
  }

}

