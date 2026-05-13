import { Routes } from '@angular/router';
import { Home } from './home/home';
import { VehicleMaster } from './vehicle-master/vehicle-master';
import { Login } from './login/login';
import { authGuard } from './guards/auth-guard';
import { LocationMaster } from './location-master/location-master';
import { BusinessPartner } from './business-partner/business-partner';
import { DocketEntry } from './docket-entry/docket-entry';
export const routes: Routes = [
    { path: 'home', component: Home },
    { path: 'vehiclemaster', component: VehicleMaster, canActivate: [authGuard] },
    { path: 'locationmaster', component: LocationMaster, canActivate: [authGuard] },
    { path: 'login', component: Login },
    { path: 'business-partner', component: BusinessPartner, canActivate: [authGuard] },
    { path: 'docketentry', component: DocketEntry, canActivate: [authGuard] },
    { path: '', redirectTo: '/login', pathMatch: 'full' }

];
