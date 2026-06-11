import { DatePipe } from '@angular/common';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-product',
  imports: [DatePipe],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class Product {
  http : HttpClient;
  product : ProductDetails;
  pricesResponse : PricesResponse;
  sub : Subscription;
  pricesSub : Subscription;
  private routeSub: Subscription;
  productId : number;

  constructor(httpClient : HttpClient, private cd: ChangeDetectorRef, private route: ActivatedRoute) { 
    this.http = httpClient;
  }

  ngOnInit() {
    this.routeSub = this.route.params.subscribe(params => {
    this.productId = params['id'];
    this.getProduct();
    });
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
    this.routeSub.unsubscribe();
  }

  getProduct() {
    if (this.sub) this.sub.unsubscribe();
    this.sub = this.http.get<ProductDetails>(`https://api.casestudy.enterbridge.com/api/products/${this.productId}`).subscribe(r => {
      console.log(r);
      this.product = r;
      this.cd.detectChanges();
      this.getPrices(1);
    });
  }

  getPrices(pageNumber : number = 1) {
    if (this.pricesSub) this.pricesSub.unsubscribe();
    let params = new HttpParams()
      .append("PageNumber", pageNumber.toString())
      .append("productId", this.productId);
    this.pricesSub = this.http.get<PricesResponse>('https://api.casestudy.enterbridge.com/api/prices', { params: params }).subscribe(r => {
      console.log(r);
      this.pricesResponse = r;
      this.cd.detectChanges();
    });
  }

  gotoPrev() {
    this.getPrices(this.pricesResponse.pageNumber - 1);
  }
  gotoNext() {
    this.getPrices(this.pricesResponse.pageNumber + 1);
  }

}
