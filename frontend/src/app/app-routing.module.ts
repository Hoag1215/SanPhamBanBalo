import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Import các component (bạn cần tạo trước đó)
import { TrangchuComponent } from './trangchu/trangchu.component';
import { balothietkeriengComponent} from './balothietkerieng/balothietkerieng.component';

import { balolaptopComponent} from './balo/balolaptop/balolaptop.component';
import { balodulichComponent} from './balo/balodulich/balodulich.component';
import { balodihocComponent} from './balo/balodihoc/balodihoc.component';
import { balochongnuocComponent} from './balo/balochongnuoc/balochongnuoc.component';
import { balothoitrangComponent} from './balo/balothoitrang/balothoitrangcomponent';

import { balocaocapComponent} from './bst/balocaocap/balocaocap.component';
import { balobanchayComponent} from './bst/balobanchay/balobanchay.component';
import { balomoiveComponent} from './bst/balomoive/balomoive.component';

import { LienheComponent} from './lienhe/lienhe.component';

import { AddproductComponent } from './addproduct/addproduct.component';
import { AllproductComponent } from './allproduct/allproduct.component';
import { EditproductComponent } from './editproduct/editproduct.component';
import { DetailproductComponent } from './detailproduct/detailproduct.component';
import { CartComponent } from './cart/cart.component';
import { UserOrderComponent } from './admin/user-order/user-order.component';
import { LoginComponent } from './admin/login/login.component';
import { RegisterComponent } from './admin/register/register.component';
import { NavbarTwoComponent } from './navbar-two/navbar-two.component';



const routes: Routes = [
  { path: '', redirectTo: '/trangchu', pathMatch: 'full' }, // Trang mặc định
  { path: 'trangchu', component: TrangchuComponent },          // Trang chủ
  { path: 'balothietkerieng', component: balothietkeriengComponent }, 
  { path: 'add-product', component: AddproductComponent }, 
  { path: 'lienhe', component: LienheComponent },
  {path: 'admin/login', component: LoginComponent},
  { path: 'balo/balolaptop', component: balolaptopComponent },
  { path: 'balo/balodulich', component: balodulichComponent },
  { path: 'balo/balodihoc', component: balodihocComponent },
  { path: 'balo/balochongnuoc', component: balochongnuocComponent },
  { path: 'balo/balothoitrang', component: balothoitrangComponent },
  { path: 'cart', component: CartComponent },
  { path: 'bst/balocaocap', component: balocaocapComponent },
  { path: 'bst/balobanchay', component: balobanchayComponent },
  { path: 'bst/balomoive', component: balomoiveComponent },
  { path: 'order', component: UserOrderComponent},
  { path: 'allproduct', component: AllproductComponent },
  { path: 'editproduct/:id', component: EditproductComponent },
  { path: 'detailproduct/:id', component: DetailproductComponent },  // thêm route cho trang chi tiết sản phẩm
  {path : 'admin/register', component: RegisterComponent},
  {path: 'admin', component: NavbarTwoComponent},

  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
