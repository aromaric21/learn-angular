import {Component, OnInit} from '@angular/core';
import {FaceSnapModel} from '../models/face-snap-model';
import {
  DatePipe,
  NgClass,
  NgStyle,
  UpperCasePipe
} from '@angular/common';
import {FaceSnapsService} from '../services/face-snaps.service';
import {ActivatedRoute, RouterLink} from '@angular/router';

@Component({
  selector: 'app-single-face-snap',
  imports: [
    NgStyle,
    NgClass,
    UpperCasePipe,
    DatePipe,
    RouterLink,
  ],
  templateUrl: './single-face-snap.html',
  styleUrl: './single-face-snap.scss'
})
export class SingleFaceSnap implements OnInit{

  faceSnapModel!: FaceSnapModel ;

  snapButtonText!: string;
  userHasSnapped!: boolean;

  constructor(private faceSnapsService: FaceSnapsService,
              private route: ActivatedRoute) {
  }

  ngOnInit() {

    this.prepareInterface();
    this.getFaceSnap();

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

  private prepareInterface(){
    this.snapButtonText = 'Oh Snap !';
    this.userHasSnapped = false;
  }

  private getFaceSnap(){
    const faceSnapId = this.route.snapshot.params['id'];
    this.faceSnapModel = this.faceSnapsService.getFaceSnapById(faceSnapId);
  }
}
