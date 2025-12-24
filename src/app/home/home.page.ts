import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonMenu, IonList, IonItem, IonLabel, IonButtons, IonMenuButton, IonSearchbar, IonChip, IonAvatar, IonImg, IonButton, IonIcon, IonModal, IonCardTitle, IonPopover, IonInput } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { playCircle } from 'ionicons/icons';
import { notificationsOutline, addOutline, playCircleOutline, ellipsisHorizontal, close, homeOutline, settingsOutline, informationCircleOutline, personOutline, logInOutline } from 'ionicons/icons';

interface Video {
  id: number;
  title: string;
  channel: string;
  views: string;
  uploadedAt: string;
  duration: string;
  path: string;
  channelAvatar: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonInput, IonPopover, FormsModule, CommonModule,IonModal, IonSearchbar, IonIcon, IonButton, IonImg, IonAvatar, IonChip, RouterLink, IonButtons, IonLabel, IonItem, IonList, IonHeader, IonToolbar, IonTitle, IonContent, IonMenu, IonMenuButton ],
})
export class HomePage {
  @ViewChild('videoModal') videoModal: IonModal | undefined;
  @ViewChild('videoPlayer') videoPlayer: any;

  isVideoModalOpen = false;
  selectedVideo: Video | null = null;

  videos: Video[] = [
    {
      id: 1,
      title: 'BEST PART - Daniel Caesar',
      channel: 'Daniel Caesar',
      views: '125K',
      uploadedAt: '2 days ago',
      duration: '14:34',
      path: 'assets/videos/BEST PART(Daniel Caesar).mp4',
      channelAvatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrc6qstCM44JTn1X9bj9AXRCRkxw8kfiixOdhhE5dr2XqBj0HGD-BT6htdr7tg_BnbBXAthH_aBv8tGhVevqiY8OC6Eq-G-ZsLmQOwcmI&s=10'
    },
    {
      id: 2,
      title: 'JerryRigEverything iPhone Air Durability Test',
      channel: 'JerryRigEverything',
      views: '2.3M',
      uploadedAt: '1 week ago',
      duration: '15:32',
      path: 'assets/videos/JerryRigEverything Iphone Air.mp4',
      channelAvatar: 'assets/photos/JerryRigEverything.jpg'
    },
    {
      id: 3,
      title: 'MULTIPOL - Cong TV Discussion',
      channel: 'Cong TV',
      views: '458K',
      uploadedAt: '3 days ago',
      duration: '22:15',
      path: 'assets/videos/MULTIPOL - Cong TV .mp4',
      channelAvatar: 'https://yt3.googleusercontent.com/ytc/AIdro_lU5D54Y0dz4mEx78Qqz_YL8UKoVehxhEl1PSFzJFKsK9E=s900-c-k-c0x00ffffff-no-rj'
    },
    {
      id: 4,
      title: 'Samsung Galaxy Z TriFold Unboxing! - Mrwhosetheboss',
      channel: 'Mrwhosetheboss',
      views: '5.2M',
      uploadedAt: '1 day ago',
      duration: '18:40',
      path: 'assets/videos/Samsung Galaxy Z TriFold Unboxing! - Mrwhosetheboss.mp4',
      channelAvatar: 'assets/photos/Mrwhosetheboss.jpg'
    },
    {
      id: 5,
      title: 'Cocomelon - Nursery Rhymes & Kids Songs',
      channel: 'Cocomelon',
      views: '5.2M',
      uploadedAt: '1 day ago',
      duration: '5:40',
      path: 'assets/videos/Cocomelon.mp4',
      channelAvatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtOIqn1ZKbkXejPLYhfnW2FxyZScIhIxisTA&s'
    },
    {
      id: 6,
      title: 'LISENSYA - Pinoy Animation',
      channel: 'Pinoy Animation Studios',
      views: '892K',
      uploadedAt: '5 days ago',
      duration: '25:12',
      path: 'assets/videos/LISENSYA _ Pinoy Animation.mp4',
      channelAvatar: 'https://yt3.ggpht.com/QfmHJCv7wJSyFtfm34ju4pHolhaort2V6lcOSA4-Y9gc1i68qIXrujODmN6vVni0AxVMfxlgVg=s68-c-k-c0x00ffffff-no-rj'
    },
    {
      id: 7,
      title: '8 Types Of Friends - Psych2Go',
      channel: 'Psych2Go',
      views: '1.2M',
      uploadedAt: '3 days ago',
      duration: '45:30',
      path: 'assets/videos/8 Types Of Friends Psych2Go.mp4',
      channelAvatar: 'https://yt3.googleusercontent.com/ytc/AIdro_kVF1X3R8Jvq5V8m0KfH8z9K8z9K8z9K8z9K8z9K8=s900-c-k-c0x00ffffff-no-rj'
    },
    {
      id: 8,
      title: 'BEST PART - Daniel Caesar (Revisited)',
      channel: 'Daniel Caesar',
      views: '3.1M',
      uploadedAt: '1 week ago',
      duration: '12:45',
      path: 'assets/videos/BEST PART(Daniel Caesar).mp4',
      channelAvatar: 'https://yt3.googleusercontent.com/ytc/AIdro_kVF1X3R8Jvq5V8m0KfH8z9K8z9K8z9K8z9K8z9K8=s900-c-k-c0x00ffffff-no-rj'
    },
    {
      id: 9,
      title: 'JerryRigEverything iPhone Air Durability Test (Extended)',
      channel: 'JerryRigEverything',
      views: '8.7M',
      uploadedAt: '2 weeks ago',
      duration: '8:25',
      path: 'assets/videos/JerryRigEverything Iphone Air.mp4',
      channelAvatar: 'https://yt3.googleusercontent.com/ytc/AIdro_kVF1X3R8Jvq5V8m0KfH8z9K8z9K8z9K8z9K8z9K8=s900-c-k-c0x00ffffff-no-rj'
    },
    {
      id: 10,
      title: 'MULTIPOL - Cong TV Discussion (Extended Analysis)',
      channel: 'Cong TV',
      views: '2.4M',
      uploadedAt: '4 days ago',
      duration: '10:15',
      path: 'assets/videos/MULTIPOL - Cong TV .mp4',
      channelAvatar: 'https://yt3.googleusercontent.com/ytc/AIdro_kVF1X3R8Jvq5V8m0KfH8z9K8z9K8z9K8z9K8z9K8=s900-c-k-c0x00ffffff-no-rj'
    },
    {
      id: 11,
      title: 'Samsung Galaxy Z TriFold Unboxing! - Mrwhosetheboss (Full Review)',
      channel: 'Mrwhosetheboss',
      views: '1.8M',
      uploadedAt: '6 days ago',
      duration: '10:00',
      path: 'assets/videos/Samsung Galaxy Z TriFold Unboxing! - Mrwhosetheboss.mp4',
      channelAvatar: 'https://yt3.googleusercontent.com/ytc/AIdro_kVF1X3R8Jvq5V8m0KfH8z9K8z9K8z9K8z9K8z9K8=s900-c-k-c0x00ffffff-no-rj'
    },
    {
      id: 12,
      title: 'Cocomelon - Nursery Rhymes & Kids Songs (Extended)',
      channel: 'Cocomelon',
      views: '4.5M',
      uploadedAt: '1 week ago',
      duration: '15:20',
      path: 'assets/videos/Cocomelon.mp4',
      channelAvatar: 'https://yt3.googleusercontent.com/ytc/AIdro_kVF1X3R8Jvq5V8m0KfH8z9K8z9K8z9K8z9K8z9K8=s900-c-k-c0x00ffffff-no-rj'
    }


  ];


  filteredVideos: Video[] = [];

  constructor() {
    addIcons({homeOutline,settingsOutline,informationCircleOutline,addOutline,notificationsOutline,personOutline,logInOutline,close,playCircle,ellipsisHorizontal,playCircleOutline});
    this.filteredVideos = [...this.videos]; 
  }


  searchVideo(event: any) {
    const value = event.target.value?.toLowerCase() || '';
    if (!value) {
      this.filteredVideos = [...this.videos]; 
    } else {
      this.filteredVideos = this.videos.filter(video =>
        video.title.toLowerCase().includes(value)
      );
    }
  }

  openVideoModal(video: Video) {
    this.selectedVideo = video;
    this.isVideoModalOpen = true;
  }

  playVideo(video: Video) {
    console.log('Playing video:', video.title);
  }

  async canDismiss(data?: undefined, role?: string) {
    return role !== 'gesture';
  }
  @ViewChild('loginModal') loginModal: IonModal | undefined;

// Login form variables
username: string = '';
password: string = '';
isLoggedIn: boolean = false;

// LOGIN FUNCTION
async login() {
  if (this.username === 'kenneth' && this.password === '12345') {
    this.isLoggedIn = true;
    alert('Login successful!');
    this.loginModal?.dismiss();
    this.username = '';
    this.password = '';
  } else {
    alert('Invalid username or password!');
  }
}
}