import {SnapType} from './snap-type.type';

export class FaceSnapModel {

  id: string;
  location?: string;

  constructor(public title: string,
              public description: string,
              public imageUrl: string,
              public createdAt: Date,
              public snaps: number) {
    this.id= crypto.randomUUID().substring(0, 10);
    console.log(this.id);
  }

  addSnap() {
    this.snaps++;
  }
  removeSnap() {
    this.snaps--;
  }

  snap(snapType:SnapType) {
    if (snapType === 'snap'){
      this.addSnap();
    }else if(snapType === 'unsnap'){
      this.removeSnap();
    }
  }

  setLocation(location: string){
    this.location = location;
  }
  withLocation(location: string): FaceSnapModel {
    this.setLocation(location);
    return this;
  }
}
