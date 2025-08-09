import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {map, Observable} from 'rxjs';
import {FaceSnapModel} from '../models/face-snap-model';
import {AsyncPipe, DatePipe, NgIf, UpperCasePipe} from '@angular/common';

@Component({
  selector: 'app-new-face-snap',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    DatePipe,
    UpperCasePipe,
    AsyncPipe,
    NgIf,
  ],
  templateUrl: './new-face-snap.html',
  styleUrl: './new-face-snap.scss'
})
export class NewFaceSnap implements OnInit{

  snapForm!: FormGroup;
  faceSnapPreview$!: Observable<FaceSnapModel>;

  constructor(private formBuilder: FormBuilder) {
  }

  ngOnInit() {
    this.snapForm = this.formBuilder.group({
      title: [null],
      description: [null],
      imageUrl: [null],
      location: [null]
    });
    this.faceSnapPreview$ = this.snapForm.valueChanges.pipe(
      map(formValue =>({
        ...formValue,
        createdAt: new Date(),
        id:0,
        snaps: 0
      }))
    );
  }

  onSubmitForm(){
    console.log(this.snapForm.value);
  }

}
