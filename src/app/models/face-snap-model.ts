export class FaceSnapModel {

  location?: string;

  constructor(public title: string,
              public description: string,
              public imageUrl: string,
              public createdAt: Date,
              public snaps: number) {}

  addSnap() {
    this.snaps++;
  }
  removeSnap() {
    this.snaps--;
  }

  setLocation(location: string){
    this.location = location;
  }
  withLocation(location: string): FaceSnapModel {
    this.setLocation(location);
    return this;
  }
}
