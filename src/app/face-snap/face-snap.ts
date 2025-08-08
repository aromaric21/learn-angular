import {Component, Input, OnInit} from '@angular/core';
import {FaceSnapModel} from '../models/face-snap-model';
import {
  CurrencyPipe,
  DatePipe,
  DecimalPipe,
  LowerCasePipe,
  NgClass,
  NgStyle,
  PercentPipe,
  TitleCasePipe,
  UpperCasePipe
} from '@angular/common';

@Component({
  selector: 'app-face-snap',
  imports: [
    NgStyle,
    NgClass,
    UpperCasePipe,
    LowerCasePipe,
    TitleCasePipe,
    DatePipe,
    DecimalPipe,
    PercentPipe,
    CurrencyPipe
  ],
  templateUrl: './face-snap.html',
  styleUrl: './face-snap.scss'
})
export class FaceSnap implements OnInit{
  @Input() faceSnapModel!: FaceSnapModel ;

  snapButtonText!: string;
  userHasSnapped!: boolean;
  myPrice= 336.75;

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
