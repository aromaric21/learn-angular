import {Component, Input, OnInit} from '@angular/core';
import {FaceSnapModel} from '../models/face-snap-model';

@Component({
  selector: 'app-face-snap',
  imports: [],
  templateUrl: './face-snap.html',
  styleUrl: './face-snap.scss'
})
export class FaceSnap implements OnInit{
  @Input() faceSnapModel!: FaceSnapModel ;

  /*title!:string;
  description!:string;
  createdAt!: Date;
  snaps!: number;
  imageUrl!: string;*/

  snapButtonText!: string;
  userHasSnapped!: boolean;

  ngOnInit() {

    /*this.title = 'Archibald';
    this.description = 'Mon meilleur ami depuis toujours !';
    this.createdAt = new Date();
    this.snaps = 10;
    this.imageUrl = 'https://cdn.pixabay.com/photo/2015/05/31/16/03/teddy-bear-792273_1280.jpg';
    this.snapButtonText = 'Oh Snap !';*/

    this.userHasSnapped = false;
  }

  onSnap() {
    if (this.userHasSnapped) {
      this.unSnap()
    }else {
      this.snap();
    }
  }

  unSnap() {
    this.faceSnapModel.removeSnap();
    this.snapButtonText = 'Oh Snap !';
    this.userHasSnapped = false;
  }

  snap(){
    this.faceSnapModel.addSnap();
    this.snapButtonText = 'Oops, unSnap !';
    this.userHasSnapped = true;
  }
}
