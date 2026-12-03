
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
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonButtons,
    IonMenuButton,
    IonTitle,
    IonContent
  ]
})
export class SettingsPage {

  darkMode = false;
  notifications = true;

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
  }

  toggleNotifications() {
    this.notifications = !this.notifications;
  }

}
