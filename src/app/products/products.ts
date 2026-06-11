import { HttpClient } from '@angular/common/http';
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
    this.sub = this.http.get<ProductsResponse>('https://api.casestudy.enterbridge.com/api/products').subscribe(r => {
      console.log(r);
      this.productsResponse = r;
      this.cd.detectChanges();
    });
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

}


