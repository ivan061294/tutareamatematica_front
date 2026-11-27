import {
  environment
} from "./chunk-4ZV2UMLE.js";
import {
  HttpClient,
  Router
} from "./chunk-YLD4XUHZ.js";
import {
  computed,
  signal,
  tap,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-R7QVGOXT.js";

// src/app/core/services/auth.service.ts
var AuthService = class _AuthService {
  constructor(http, router) {
    this.http = http;
    this.router = router;
    this.TOKEN_KEY = "mathpro_token";
    this.USER_KEY = "mathpro_user";
    this._user = signal(this.loadUser());
    this._token = signal(localStorage.getItem(this.TOKEN_KEY));
    this.user = this._user.asReadonly();
    this.isLoggedIn = computed(() => !!this._token());
    this.isAdmin = computed(() => this._user()?.role === "admin");
  }
  register(data) {
    return this.http.post(`${environment.apiUrl}/auth/register`, data).pipe(tap((res) => this.setSession(res)));
  }
  login(data) {
    return this.http.post(`${environment.apiUrl}/auth/login`, data).pipe(tap((res) => this.setSession(res)));
  }
  logout() {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this._token.set(null);
    this._user.set(null);
    this.router.navigate(["/"]);
  }
  getToken() {
    return this._token();
  }
  isEnrolled(courseId) {
    return this._user()?.enrolledCourses?.includes(courseId) ?? false;
  }
  setSession(res) {
    localStorage.setItem(this.TOKEN_KEY, res.accessToken);
    localStorage.setItem(this.USER_KEY, JSON.stringify(res.user));
    this._token.set(res.accessToken);
    this._user.set(res.user);
  }
  loadUser() {
    const raw = localStorage.getItem(this.USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }
  static {
    this.\u0275fac = function AuthService_Factory(t) {
      return new (t || _AuthService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(Router));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
  }
};

export {
  AuthService
};
//# sourceMappingURL=chunk-VRLSNVYE.js.map
