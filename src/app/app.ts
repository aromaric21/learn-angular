import {Component, OnInit} from '@angular/core';
import {FaceSnap} from './face-snap/face-snap';
import {FaceSnapModel} from './models/face-snap-model';

@Component({
  selector: 'app-root',
  imports: [
    FaceSnap
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit{
  mySnap!: FaceSnapModel;
  myOtherSnap!: FaceSnapModel;
  myLastSnap!: FaceSnapModel;

  ngOnInit() {
    this.mySnap = new FaceSnapModel(
      'Archibald',
      'Mon meilleur ami depuis toujours !',
      'https://cdn.pixabay.com/photo/2015/05/31/16/03/teddy-bear-792273_1280.jpg',
      new Date(),
      5
    );

    this.myOtherSnap = new FaceSnapModel(
      'Three Rock Mountain',
      'Un endroit magnifique pour les randonnées !',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Three_Rock_Mountain_Southern_Tor.jpg/1920px-Three_Rock_Mountain_Southern_Tor.jpg',
      new Date(),
      26
    );

    this.myLastSnap = new FaceSnapModel(
      'Un bon repas',
      'Mmmh que c\'est bon !',
      'https://wtop.com/wp-content/uploads/2020/06/HEALTHYFRESH.jpg',
    new Date(),
      256
      );

    this.myOtherSnap.setLocation('à la montagne');
  }
}
