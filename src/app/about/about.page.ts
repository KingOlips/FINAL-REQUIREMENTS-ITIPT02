import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonFooter, IonMenu, IonChip, IonAvatar, IonLabel, IonList, IonItem, IonIcon, IonMenuButton, IonBackButton } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { people, share, bulb, mail } from 'ionicons/icons';

@Component({
  selector: 'app-about',
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
  standalone: true,
  imports: [IonBackButton, IonButtons, IonFooter, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class AboutPage implements OnInit {

  stats = {
    totalVideos: '6+',
    totalUsers: '3+',
    totalViews: '100+',
    countries: '1'
  };

  companyInfo = {
    founded: '2025',
    headquarters: 'Nueva Ecija, Philippines',
    employees: '3'
  };

  constructor() {
    addIcons({ people, share, bulb, mail });
  }

  ngOnInit() {
  }

}
