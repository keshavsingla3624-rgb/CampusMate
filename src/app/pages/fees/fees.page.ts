
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  IonButton,
  IonList,
  IonItem,
  IonLabel
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  walletOutline,
  checkmarkCircleOutline,
  timeOutline,
  receiptOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-fees',
  templateUrl: './fees.page.html',
  styleUrls: ['./fees.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonMenuButton,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonIcon,
    IonButton,
    IonList,
    IonItem,
    IonLabel
  ]
})
export class FeesPage {

  totalFees = 50000;
  paidFees = 35000;

  get pendingFees(): number {
    return this.totalFees - this.paidFees;
  }

  get paidPercentage(): number {
    return (this.paidFees / this.totalFees) * 100;
  }

  installments = [
    {
      name: 'First Installment',
      amount: 20000,
      status: 'Paid',
      date: '10 January 2026'
    },
    {
      name: 'Second Installment',
      amount: 15000,
      status: 'Paid',
      date: '10 April 2026'
    },
    {
      name: 'Third Installment',
      amount: 15000,
      status: 'Pending',
      date: '10 December 2026'
    }
  ];

  constructor() {
    addIcons({
      walletOutline,
      checkmarkCircleOutline,
      timeOutline,
      receiptOutline
    });
  }

}
