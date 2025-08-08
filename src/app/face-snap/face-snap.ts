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

  snapButtonText!: string;
  userHasSnapped!: boolean;

  ngOnInit() {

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
