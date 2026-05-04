import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import {MatToolbarModule} from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { NavbarComponent } from './navbar/navbar.component';
import { TrangchuComponent } from './trangchu/trangchu.component';

import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { balothietkeriengComponent } from './balothietkerieng/balothietkerieng.component';
import { LienheComponent } from './lienhe/lienhe.component';
import { baloComponent } from './balo/balo.component';
import { bstComponent } from './bst/bst.component';
import { balolaptopComponent } from './balo/balolaptop/balolaptop.component';
import { balodulichComponent } from './balo/balodulich/balodulich.component';
import { balodihocComponent } from './balo/balodihoc/balodihoc.component';
import { balothoitrangComponent } from './balo/balothoitrang/balothoitrangcomponent';
import { balochongnuocComponent } from './balo/balochongnuoc/balochongnuoc.component';
import { balocaocapComponent } from './bst/balocaocap/balocaocap.component';
import { balomoiveComponent } from './bst/balomoive/balomoive.component';
import { balobanchayComponent } from './bst/balobanchay/balobanchay.component';
import { SlideshowComponent } from './slideshow/slideshow.component';

import { HttpClientModule, provideHttpClient } from '@angular/common/http';
import { FooterComponent } from './footer/footer.component';
import { FilterPipe } from '../pipes/filter.pipe';
import { AllproductComponent } from './allproduct/allproduct.component';
import { AddproductComponent } from './addproduct/addproduct.component';
import { EditproductComponent } from './editproduct/editproduct.component';
import { CartComponent } from './cart/cart.component';
import { DetailproductComponent } from './detailproduct/detailproduct.component';
import { UserOrderComponent } from './admin/user-order/user-order.component';
import { NavbarTwoComponent } from './navbar-two/navbar-two.component';
import { LoginComponent } from './admin/login/login.component';
import { RegisterComponent } from './admin/register/register.component';



@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    TrangchuComponent,
    balothietkeriengComponent,
    LienheComponent,
    baloComponent,
    bstComponent,
    balolaptopComponent,
    balodulichComponent,
    balodihocComponent,
    balothoitrangComponent,
    balochongnuocComponent,
    balocaocapComponent,
    balomoiveComponent,
    balobanchayComponent,
    SlideshowComponent,
    FooterComponent,
    FilterPipe,
    AllproductComponent,
    AddproductComponent,
    EditproductComponent,
    CartComponent,
    DetailproductComponent,
    UserOrderComponent,
    NavbarTwoComponent,
    LoginComponent,
    RegisterComponent,
 
  ],
  imports: [
    BrowserModule,
    RouterModule, 
    CommonModule,
    MatMenuModule,
    AppRoutingModule,
    FormsModule,
    BrowserAnimationsModule, 
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    HttpClientModule
  ],
  providers: [provideHttpClient()], 
  bootstrap: [AppComponent]
})
export class AppModule { }
