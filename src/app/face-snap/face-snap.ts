import {Component, Input, OnInit} from '@angular/core';
import {FaceSnapModel} from '../models/face-snap-model';
import {
  DatePipe,
  NgClass,
  NgStyle,
  UpperCasePipe
} from '@angular/common';
import {FaceSnapsService} from '../services/face-snaps.service';

@Component({
  selector: 'app-face-snap',
  imports: [
    NgStyle,
    NgClass,
    UpperCasePipe,
    DatePipe,
  ],
  templateUrl: './face-snap.html',
  styleUrl: './face-snap.scss'
})
export class FaceSnap implements OnInit{
  @Input() faceSnapModel!: FaceSnapModel ;

  snapButtonText!: string;
  userHasSnapped!: boolean;

  constructor(private faceSnapsService: FaceSnapsService) {
  }

  ngOnInit() {

    this.snapButtonText = 'Oh Snap !';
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
    this.faceSnapsService.snapFaceSnapById(this.faceSnapModel.id, 'unsnap');
    this.snapButtonText = 'Oh Snap !';
    this.userHasSnapped = false;
  }

  snap(){
    this.faceSnapsService.snapFaceSnapById(this.faceSnapModel.id, 'snap');
    this.snapButtonText = 'Oops, unSnap !';
    this.userHasSnapped = true;
  }
}
