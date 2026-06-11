import { HttpClient, HttpParams } from '@angular/common/http';
import { ChangeDetectorRef, Component } from '@angular/core';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {
  http : HttpClient;
  productsResponse : ProductsResponse;
  sub : Subscription;


  constructor(httpClient : HttpClient, private cd: ChangeDetectorRef) { 
    this.http = httpClient;
  }
  

  ngOnInit() {
    this.getProducts(1);
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  gotoPrev() {
    this.getProducts(this.productsResponse.pageNumber - 1);
  }
  gotoNext() {
    this.getProducts(this.productsResponse.pageNumber + 1);
  }

  getProducts(pageNumber : number = 1) {
    if (this.sub) this.sub.unsubscribe();
    let params = new HttpParams().append("PageNumber", pageNumber.toString());
    this.sub = this.http.get<ProductsResponse>('https://api.casestudy.enterbridge.com/api/products', { params: params }).subscribe(r => {
      console.log(r);
      this.productsResponse = r;
      this.cd.detectChanges();
    });
  }

  addToCart(productId : number) {
    let cart : Cart;
    let cartString = localStorage.getItem("cart");
    if (cartString) cart = JSON.parse(cartString) as Cart;
    console.log(productId)
  }

}


