import {Component, OnDestroy, OnInit} from '@angular/core';
import {FaceSnapModel} from '../models/face-snap-model';
import {FaceSnap} from '../face-snap/face-snap';
import {FaceSnapsService} from '../services/face-snaps.service';
import {interval, Subject, takeUntil, tap} from 'rxjs';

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
  private destroy$!: Subject<boolean>;

  constructor(private faceSnapsService: FaceSnapsService) {}

  ngOnInit() {

    this.destroy$ = new Subject<boolean>();
    this.faceSnaps = this.faceSnapsService.getFaceSnaps();

    interval(1000).pipe(
      takeUntil(this.destroy$),
      tap(console.log)
    ).subscribe();
  }

  ngOnDestroy() {
    this.destroy$.next(true);
  }

}
