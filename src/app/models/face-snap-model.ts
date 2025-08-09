import {SnapType} from './snap-type.type';

export class FaceSnapModel {

  id!: number;
  title!: string;
  description!: string;
  imageUrl!: string;
  createdDate!: Date;
  snaps!: number;
  location?: string;
}
