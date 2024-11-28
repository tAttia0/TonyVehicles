import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { detailRouteName } from 'src/app/shared/app-router-name';
@Component({
  selector: 'app-image-slider',
  standalone: true,
  templateUrl: './image-slider.component.html',
  styleUrls: ['./image-slider.component.scss'],
  imports: [
  ]
})
export class ImageSliderComponent implements OnInit {

  router = inject(Router)
  
  onCLick() {
    this.router.navigate([detailRouteName])
  }


  imageObject: Array<object> = [
    {
      image: 'assets/democars/BMW/1.jpeg',
      thumbImage: 'assets/democars/BMW/1.jpeg',
    },
    {
      image: 'assets/democars/BMW/2.jpeg',
      thumbImage: 'assets/democars/BMW/2.jpeg',
    },
    {
      image: 'assets/democars/BMW/3.jpeg',
      thumbImage: 'assets/democars/BMW/3.jpeg',
    },
    {
      image: 'assets/democars/BMW/4.jpeg',
      thumbImage: 'assets/democars/BMW/4.jpeg',
    },
    {
      image: 'assets/democars/BMW/5.jpeg',
      thumbImage: 'assets/democars/BMW/5.jpeg',
    },
    {
      image: 'assets/democars/BMW/6.jpeg',
      thumbImage: 'assets/democars/BMW/6.jpeg',
    },
    {
      image: 'assets/democars/BMW/7.jpeg',
      thumbImage: 'assets/democars/BMW/7.jpeg',
    },
    {
      image: 'assets/democars/BMW/8.jpeg',
      thumbImage: 'assets/democars/BMW/8.jpeg',
    },
    {
      image: 'assets/democars/BMW/9.jpeg',
      thumbImage: 'assets/democars/BMW/9.jpeg',
    },

  ];

  ngOnInit() { }

}
