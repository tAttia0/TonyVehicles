import { Component, Input, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-image-slider',
  standalone: true,
  templateUrl: './image-slider.component.html',
  styleUrls: ['./image-slider.component.scss'],
  imports: [

  ]
})


export class ImageSliderComponent implements OnDestroy {

  private _imageFiles: File[] | string[] = [];
  public imageUrls: string[] = []; // Array to store generated image URLs
  carouselId = 'carousel-' + this.generateRandomID()
  
  @Input({ required: true })
  public get imageFiles(): File[] | string[] {
    return this._imageFiles;
  }

  public set imageFiles(value: File[] | string[]) {
    this._imageFiles = value;
    this.generateImageUrls();
  }

  // Generate image URLs from the File[] array
  private generateImageUrls(): void {
    if (this._imageFiles.length === 0) return;

    this.imageUrls = this._imageFiles.map(file =>
      file instanceof File ? URL.createObjectURL(file) : file
    );
  }

  // Clean up object URLs when the component is destroyed
  ngOnDestroy() {
    this.imageUrls.forEach(url => URL.revokeObjectURL(url));
  }

  generateRandomID(): string{
    return Math.random().toString(36).substring(2)
  }
}
