import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonList, IonItem, IonLabel, IonIcon, IonToggle, IonNote, IonMenu, IonMenuButton, IonChip, IonAvatar } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { informationCircle } from 'ionicons/icons';
import { homeOutline, settingsOutline, informationCircleOutline, personCircle, chevronForward, notifications, notificationsOutline, playCircle, hardwareChip, eyeOff, trash, documentText } from 'ionicons/icons';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: true,
  imports: [IonIcon, IonList, IonItem, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonList, IonItem, IonLabel, IonIcon, IonToggle, IonNote, IonBackButton]
})
export class SettingsPage implements OnInit {


  notificationsSubscriptions = true;
  notificationsRecommended = true;
  playbackAutoplay = true;
  pauseHistory = false;
  appVersion = '1.0.0';

  constructor() { 
    addIcons({personCircle,chevronForward,notifications,notificationsOutline,playCircle,hardwareChip,eyeOff,trash,documentText,informationCircle,homeOutline,settingsOutline,informationCircleOutline});
   }

  ngOnInit() {
  }

  open(name: string) {
    console.log('Open settings section:', name);
  }

  clearHistory() {
    console.log('Clearing history...');
    // placeholder: integrate actual clearing logic
    this.pauseHistory = false;
  }

}
