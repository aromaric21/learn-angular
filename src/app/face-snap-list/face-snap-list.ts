import {Component, OnInit} from '@angular/core';
import {FaceSnapModel} from '../models/face-snap-model';
import {FaceSnap} from '../face-snap/face-snap';
import {FaceSnapsService} from '../services/face-snaps.service';

@Component({
  selector: 'app-face-snap-list',
  imports: [
    FaceSnap
  ],
  templateUrl: './face-snap-list.html',
  styleUrl: './face-snap-list.scss'
})
export class FaceSnapList implements OnInit{

  faceSnaps! : FaceSnapModel[];

  constructor(private faceSnapsService: FaceSnapsService) {}

  ngOnInit() {

    this.faceSnaps = this.faceSnapsService.getFaceSnaps();
    //this.faceSnaps[1].setLocation('à la montagne');
  }

}
