
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import {
  IonApp,
  IonSplitPane,
  IonMenu,
  IonContent,
  IonList,
  IonItem,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonMenuToggle,
  IonHeader,
  IonToolbar,
  IonTitle
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  homeOutline,
  peopleOutline,
  calendarOutline,
  walletOutline,
  personOutline,
  settingsOutline,
  schoolOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [
    RouterLink,
    RouterLinkActive,
    IonApp,
    IonSplitPane,
    IonMenu,
    IonContent,
    IonList,
    IonItem,
    IonIcon,
    IonLabel,
    IonRouterOutlet,
    IonMenuToggle,
    IonHeader,
    IonToolbar,
    IonTitle
  ]
})
export class AppComponent {

  appPages = [
    { title: 'Dashboard', url: '/dashboard', icon: 'home' },
    { title: 'Students', url: '/students', icon: 'people' },
    { title: 'Attendance', url: '/attendance', icon: 'calendar' },
    { title: 'Fees', url: '/fees', icon: 'wallet' },
    { title: 'Profile', url: '/profile', icon: 'person' },
    { title: 'Settings', url: '/settings', icon: 'settings' }
  ];

  constructor() {
    addIcons({
      homeOutline,
      peopleOutline,
      calendarOutline,
      walletOutline,
      personOutline,
      settingsOutline,
      schoolOutline
    });
  }
}
