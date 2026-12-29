import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { DEMO_NAMES, DEMO_PRODUCTS, DEMO_USER, demoBought, demoSold } from './demo-data';

const API = 'http://localhost:9999';

/**
 * Answers the app's API calls with sample data so the hosted build works without
 * the Spring Boot microservices. It only activates when environment.demoMode is
 * true (production build); local development still uses the real backend.
 */
@Injectable()
export class DemoBackendInterceptor implements HttpInterceptor {
  private products: any[] = DEMO_PRODUCTS.map(x => ({ ...x }));
  private bought = demoBought();
  private sold = demoSold();
  private nextId = 200;

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (!environment.demoMode || !req.url.startsWith(API)) {
      return next.handle(req);
    }
    const path = req.url.slice(API.length).split('?')[0].replace(/\/+$/, '');
    const body = this.route(req, path);
    return of(new HttpResponse({ status: 200, body })).pipe(delay(250));
  }

  private route(req: HttpRequest<any>, path: string): any {
    const m = req.method;
    const seg = path.split('/').filter(Boolean);
    const lower = path.toLowerCase();
    const num = (s: string) => parseFloat(s) || 0;
    const price = (x: any) => parseFloat(x.productPrice) || 0;
    const decode = (s: string) => decodeURIComponent(s || '');

    // Authentication
    if (lower === '/authentication/login' && m === 'POST') {
      return { token: 'demo-token' };
    }

    // Products
    if (seg[0] === 'product') {
      if (m === 'POST' && seg[1] === 'addProduct') {
        const item = { ...req.body, productId: `P${this.nextId++}`, sellerDetails: { ...DEMO_USER, userId: seg[2] || 'demo' } };
        this.products.unshift(item);
        return item;
      }
      if (lower === '/product/viewall') { return this.products; }
      if (lower === '/product/listcategories') { return Array.from(new Set(this.products.map(x => x.productCategory))); }
      if (lower === '/product/filtercategory') {
        const c = req.headers.get('categoryheader');
        return this.products.filter(x => x.productCategory === c);
      }
      if (seg[1] === 'category') {
        return this.products.filter(x => (x.productCategory || '').toLowerCase() === decode(seg[2]).toLowerCase());
      }
      if (seg[1] === 'name' || seg[1] === 'productName') {
        const q = decode(seg[2]).toLowerCase();
        return this.products.filter(x => (x.productName || '').toLowerCase().includes(q));
      }
      if (seg[1] === 'filterbyamountlessthan') { return this.products.filter(x => price(x) <= num(seg[2])); }
      if (seg[1] === 'filterbyamountmorethan') { return this.products.filter(x => price(x) >= num(seg[2])); }
      if (seg.length === 2) {
        return this.products.find(x => x.productId === seg[1]) || this.products[0];
      }
    }

    // Users and profile
    if (seg[0] === 'user') {
      if (lower === '/user/getallnames') { return DEMO_NAMES; }
      if (lower === '/user/adduser' || lower === '/user/add') { return req.body || {}; }
      if (lower === '/user/forgetpasswordmail' || lower === '/user/forgotpassword') { return {}; }
      if (m === 'PUT') { return req.body || {}; }
      if (m === 'GET' && seg.length === 2) {
        return { ...DEMO_USER, userId: sessionStorage.getItem('username') || 'demo' };
      }
      return {};
    }

    // Order history
    if (seg[0] === 'producthistory') {
      if (seg[1] === 'trackorders') { return this.bought; }
      if (seg[1] === 'soldorders') { return this.sold; }
      if (seg[1] === 'deleteorder') {
        this.bought = this.bought.filter(o => o.transaction_id !== seg[2]);
        this.sold = this.sold.filter(o => o.transaction_id !== seg[2]);
        return {};
      }
    }

    // Payment: no real gateway in the demo, so record the order as paid
    if (seg[0] === 'ps') {
      if (lower === '/ps/createorder') {
        const ids: string[] = (req.body && req.body.productId) || [];
        ids.forEach(id => {
          const prod = this.products.find(x => x.productId === id);
          if (prod) {
            this.bought.unshift({
              transaction_id: `TXN${this.nextId++}`, rentedProduct: prod, customer: { ...DEMO_USER },
              orderDate: new Date().toISOString().slice(0, 10), deliveryDate: new Date().toISOString().slice(0, 10), paymentId: 'pay_demo'
            });
          }
        });
        return { psName: 'razor2', razorpayOrderId: 'demo', secretId: 'demo', applicationFee: 0 };
      }
      return {};
    }

    // Blog, chat and anything else: empty but successful
    return m === 'GET' ? [] : {};
  }
}
