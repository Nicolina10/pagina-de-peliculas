import {Directive, ElementRef, HostListener, Renderer2} from '@angular/core';

@Directive({
  selector: '[appMoviePreview]'
})
export class MoviePreviewDirective {

  constructor(
    private element: ElementRef,
    private renderer: Renderer2
  ) {}

  @HostListener('mouseenter')
  onMouseEnter() {

    this.renderer.setStyle(
      this.element.nativeElement,
      'transform',
      'scale(1.06)'
    );

    this.renderer.setStyle(
      this.element.nativeElement,
      'transition',
      '0.3s ease'
    );

    this.renderer.setStyle(
      this.element.nativeElement,
      'box-shadow',
      '0 20px 45px rgba(124,58,237,.45)'
    );

    this.renderer.setStyle(
      this.element.nativeElement,
      'cursor',
      'pointer'
    );

  }

  @HostListener('mouseleave')
  onMouseLeave() {

    this.renderer.setStyle(
      this.element.nativeElement,
      'transform',
      'scale(1)'
    );

    this.renderer.removeStyle(
      this.element.nativeElement,
      'box-shadow'
    );

  }

}