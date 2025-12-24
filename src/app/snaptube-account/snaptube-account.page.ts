import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {  IonMenuButton,IonButtons, IonContent, IonHeader, IonTitle, IonToolbar,IonAvatar, IonLabel, IonList, IonItem, IonIcon, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonBackButton } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { shieldCheckmarkOutline, helpOutline, personOutline, notificationsOutline, homeOutline } from 'ionicons/icons';
import { personCircleOutline, logOutOutline, settingsOutline, informationCircleOutline } from 'ionicons/icons';


@Component({
  selector: 'app-snaptube-account',
  templateUrl: './snaptube-account.page.html',
  styleUrls: ['./snaptube-account.page.scss'],
  standalone: true,
  imports: [IonBackButton, IonCardContent, IonCardSubtitle, IonCardTitle, IonCardHeader, IonCard, IonButton,IonIcon,IonItem,IonList,IonLabel,IonAvatar,IonButtons,IonButtons,IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class SnaptubeAccountPage implements OnInit {

  constructor() { 
    addIcons({personOutline,notificationsOutline,shieldCheckmarkOutline,helpOutline,homeOutline,settingsOutline,personCircleOutline,informationCircleOutline,logOutOutline});
  }

  ngOnInit() {
  }

}
