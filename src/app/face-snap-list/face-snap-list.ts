import {Component, OnDestroy, OnInit} from '@angular/core';
import {FaceSnapModel} from '../models/face-snap-model';
import {FaceSnap} from '../face-snap/face-snap';
import {FaceSnapsService} from '../services/face-snaps.service';
import {interval, take, tap} from 'rxjs';

@Component({
  selector: 'app-face-snap-list',
  imports: [
    FaceSnap
  ],
  templateUrl: './face-snap-list.html',
  styleUrl: './face-snap-list.scss'
})
export class FaceSnapList implements OnInit, OnDestroy{

  faceSnaps! : FaceSnapModel[];

  constructor(private faceSnapsService: FaceSnapsService) {}

  ngOnInit() {

    this.faceSnaps = this.faceSnapsService.getFaceSnaps();

    interval(1000).pipe(
      take(3),
      tap(console.log)
    ).subscribe();
  }

  ngOnDestroy() {

  }

}
