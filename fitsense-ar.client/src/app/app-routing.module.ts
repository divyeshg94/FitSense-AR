import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingComponent } from './screens/landing/landing.component';
import { CameraPermissionComponent } from './screens/camera-permission/camera-permission.component';
import { ProductGridComponent } from './screens/product-grid/product-grid.component';
import { RecommendationPanelComponent } from './screens/recommendation-panel/recommendation-panel.component';

const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'camera-permission', component: CameraPermissionComponent },
  { path: 'products', component: ProductGridComponent },
  { path: 'recommendation', component: RecommendationPanelComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
