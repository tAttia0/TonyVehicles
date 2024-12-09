import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-image-slider',
  standalone: true,
  templateUrl: './image-slider.component.html',
  styleUrls: ['./image-slider.component.scss'],
  imports: [

  ]
})


export class ImageSliderComponent {

  private _imageFiles: File[] = [];
  public imageUrls: string[] = []; // Array to store generated image URLs

  @Input({ required: true })
  public get imageFiles(): File[] {
    return this._imageFiles;
  }

  public set imageFiles(value: File[]) {
    this._imageFiles = value;
    this.generateImageUrls();
  }

  // Generate image URLs from the File[] array
  private generateImageUrls(): void {
    this.imageUrls = this._imageFiles.map(file => URL.createObjectURL(file));
  }
}
