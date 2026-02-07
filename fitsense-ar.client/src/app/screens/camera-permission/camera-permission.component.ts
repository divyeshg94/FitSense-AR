import { Router } from '@angular/router';
import { Component } from '@angular/core';

@Component({
  selector: 'app-camera-permission',
  templateUrl: './camera-permission.component.html',
  styleUrls: ['./camera-permission.component.scss']
})
export class CameraPermissionComponent {
  error: string | null = null;

  constructor(private router: Router) {}

  requestCamera() {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(() => {
        this.router.navigate(['/products']);
      })
      .catch(() => {
        this.error = 'Camera access denied. You can use the sample model instead.';
      });
  }

  denyCamera() {
    this.error = 'Camera access denied. You can use the sample model instead.';
  }

  useSampleModel() {
    this.router.navigate(['/products']);
  }
}
