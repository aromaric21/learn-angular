import {Component, Input} from '@angular/core';
import {FaceSnapModel} from '../models/face-snap-model';
import {
  NgClass,
  UpperCasePipe
} from '@angular/common';
import {Router} from '@angular/router';

@Component({
  selector: 'app-face-snap',
  imports: [
    NgClass,
    UpperCasePipe,
  ],
  templateUrl: './face-snap.html',
  styleUrl: './face-snap.scss'
})
export class FaceSnap{

  @Input() faceSnapModel!: FaceSnapModel ;

  constructor(private router: Router) {
  }

  onViewFaceSnap() {
    this.router.navigateByUrl(`facesnaps/${this.faceSnapModel.id}`);
  }
}
