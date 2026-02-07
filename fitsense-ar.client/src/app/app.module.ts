import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CameraPermissionComponent } from './screens/camera-permission/camera-permission.component';
import { LandingComponent } from './screens/landing/landing.component';
import { ProductGridComponent } from './screens/product-grid/product-grid.component';
import { RecommendationPanelComponent } from './screens/recommendation-panel/recommendation-panel.component';

@NgModule({
  declarations: [
    AppComponent,
    LandingComponent,
    CameraPermissionComponent,
    ProductGridComponent,
    RecommendationPanelComponent
  ],
  imports: [
    BrowserModule, HttpClientModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

