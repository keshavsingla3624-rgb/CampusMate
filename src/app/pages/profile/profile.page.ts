
import { Component } from '@angular/core';

import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonTitle,
  IonContent
} from '@ionic/angular';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonButtons,
    IonMenuButton,
    IonTitle,
    IonContent
  ]
})
export class ProfilePage {

  student = {
    name: 'Rahul Sharma',
    id: '101',
    course: 'Bachelor of Computer Applications',
    year: '3rd Year',
    email: 'rahul@example.com',
    phone: '+91 9876543210',
    college: 'Lovely Professional University'
  };

}
