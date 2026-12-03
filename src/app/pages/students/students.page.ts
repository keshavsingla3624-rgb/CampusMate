
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonTitle,
  IonContent
} from '@ionic/angular';

@Component({
  selector: 'app-students',
  templateUrl: './students.page.html',
  styleUrls: ['./students.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonMenuButton,
    IonTitle,
    IonContent
  ]
})
export class StudentsPage {

  searchText = '';

  students = [
    { id: '101', name: 'Rahul Sharma', course: 'BCA', year: '3rd Year' },
    { id: '102', name: 'Priya Singh', course: 'BBA', year: '2nd Year' },
    { id: '103', name: 'Aman Kumar', course: 'BCA', year: '1st Year' },
    { id: '104', name: 'Neha Verma', course: 'BCA', year: '3rd Year' },
    { id: '105', name: 'Rohit Gupta', course: 'BBA', year: '2nd Year' }
  ];

  get filteredStudents() {
    return this.students.filter(student =>
      student.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
      student.id.includes(this.searchText)
    );
  }

}
