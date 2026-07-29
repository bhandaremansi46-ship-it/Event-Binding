import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Event-Binding';

  productCount : number = 0;
  productMsg : string = `No Product is added in Cart`

  onProductAdd(){
    this.productCount++
  this.productMsg = `${this.productCount} products added in cart`


  }
  onProductRemove(){
    if(this.productCount >0){
 this.productCount--;
    this.productMsg = `${this.productCount} product removed from cart`
    }
  }

  // onProductSearch(ele: HTMLInputElement){
  //   console.log(ele.value)

  // }

  @ViewChild('productName') productName !: ElementRef

  // onProductSearch(){
  //   console.log(this.productName.nativeElement.value)
  //   this.productName.nativeElement.value =''
  // }

  onProductSearch(eve: Event){
    console.log((eve.target as HTMLInputElement).value)
  }
}
