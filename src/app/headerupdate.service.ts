import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})

export class HeaderSharedService {

    private navbarMessageSource = new BehaviorSubject<string>('');


    currentMessage: Observable<string> = this.navbarMessageSource.asObservable();

    constructor() { }

    // Method to update the value in the service and notify all subscribers
    changeMessage(message: string) {
        this.navbarMessageSource.next(message);
    }
}