import {
  environment
} from "./chunk-4ZV2UMLE.js";
import {
  HttpClient,
  HttpParams
} from "./chunk-YLD4XUHZ.js";
import {
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-R7QVGOXT.js";

// src/app/core/services/courses.service.ts
var CoursesService = class _CoursesService {
  constructor(http) {
    this.http = http;
    this.base = `${environment.apiUrl}/courses`;
  }
  getAll(params) {
    let p = new HttpParams();
    if (params?.category)
      p = p.set("category", params.category);
    if (params?.featured)
      p = p.set("featured", "true");
    return this.http.get(this.base, { params: p });
  }
  getBySlug(slug) {
    return this.http.get(`${this.base}/slug/${slug}`);
  }
  getById(id) {
    return this.http.get(`${this.base}/${id}`);
  }
  getStats() {
    return this.http.get(`${this.base}/stats`);
  }
  static {
    this.\u0275fac = function CoursesService_Factory(t) {
      return new (t || _CoursesService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CoursesService, factory: _CoursesService.\u0275fac, providedIn: "root" });
  }
};

export {
  CoursesService
};
//# sourceMappingURL=chunk-ZLJFVK2N.js.map
