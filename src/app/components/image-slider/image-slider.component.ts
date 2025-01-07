import { AfterViewInit, Component, Input, OnDestroy } from '@angular/core';

declare var bootstrap: any; // Ensure Bootstrap is available globally

@Component({
  selector: 'app-image-slider',
  standalone: true,
  templateUrl: './image-slider.component.html',
  styleUrls: ['./image-slider.component.scss'],
})
export class ImageSliderComponent implements AfterViewInit, OnDestroy {
  private _imageFiles: File[] | string[] = [];
  public imageUrls: string[] = []; // Array to store generated image URLs
  carouselId = 'carousel-' + this.generateRandomID();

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
    this.imageUrls = []    
    if (this._imageFiles.length === 0) return;

    this.imageUrls = this._imageFiles.map(file =>
      file instanceof File ? URL.createObjectURL(file) : file
    );
  }

  // Initialize the Bootstrap carousel explicitly
  ngAfterViewInit(): void {
    const carouselElement = document.getElementById(this.carouselId);
    if (carouselElement) {
      new bootstrap.Carousel(carouselElement, {
        interval: 3000, // Slide interval (in ms)
        ride: 'carousel', // Start the carousel automatically
      });
    }
  }

  // Clean up object URLs when the component is destroyed
  ngOnDestroy() {
    this.imageUrls.forEach(url => URL.revokeObjectURL(url));
  }

  generateRandomID(): string {
    return Math.random().toString(36).substring(2);
  }
}
