import {
  environment
} from "./chunk-4ZV2UMLE.js";
import {
  DomSanitizer,
  HttpClient,
  HttpParams,
  RouterLink
} from "./chunk-YLD4XUHZ.js";
import {
  CommonModule,
  DecimalPipe,
  computed,
  inject,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeResourceUrl,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-R7QVGOXT.js";

// src/app/core/services/videos.service.ts
var VideosService = class _VideosService {
  constructor(http) {
    this.http = http;
    this.base = `${environment.apiUrl}/videos`;
  }
  getAll(params) {
    let p = new HttpParams();
    if (params?.courseId)
      p = p.set("courseId", params.courseId);
    return this.http.get(this.base, { params: p });
  }
  getById(id) {
    return this.http.get(`${this.base}/${id}`);
  }
  incrementView(id) {
    return this.http.post(`${this.base}/${id}/view`, {});
  }
  static {
    this.\u0275fac = function VideosService_Factory(t) {
      return new (t || _VideosService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _VideosService, factory: _VideosService.\u0275fac, providedIn: "root" });
  }
};

// src/app/features/videos/videos.component.ts
var _forTrack0 = ($index, $item) => $item.value;
var _forTrack1 = ($index, $item) => $item.id;
function VideosComponent_For_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function VideosComponent_For_14_Template_button_click_0_listener() {
      const cat_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.activeCategory.set(cat_r2.value));
    });
    \u0275\u0275element(1, "i");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.activeCategory() === cat_r2.value);
    \u0275\u0275advance();
    \u0275\u0275classMap(cat_r2.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cat_r2.label, " ");
  }
}
function VideosComponent_Conditional_15_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275element(1, "div", 12);
    \u0275\u0275elementStart(2, "div", 13);
    \u0275\u0275element(3, "div", 14)(4, "div", 15)(5, "div", 15);
    \u0275\u0275elementEnd()();
  }
}
function VideosComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275repeaterCreate(1, VideosComponent_Conditional_15_For_2_Template, 6, 0, "div", 11, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.skeletons);
  }
}
function VideosComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275element(1, "i", 17);
    \u0275\u0275elementStart(2, "h3");
    \u0275\u0275text(3, "No hay videos en esta categor\xEDa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, 'Selecciona otra categor\xEDa o vuelve a "Todos"');
    \u0275\u0275elementEnd()();
  }
}
function VideosComponent_Conditional_17_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 21);
  }
  if (rf & 2) {
    const video_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", video_r5.thumbnailUrl, \u0275\u0275sanitizeUrl)("alt", video_r5.title);
  }
}
function VideosComponent_Conditional_17_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275element(1, "i", 33);
    \u0275\u0275elementEnd();
  }
}
function VideosComponent_Conditional_17_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275text(1, "Gratis");
    \u0275\u0275elementEnd();
  }
}
function VideosComponent_Conditional_17_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275element(1, "i", 35);
    \u0275\u0275text(2, " Premium");
    \u0275\u0275elementEnd();
  }
}
function VideosComponent_Conditional_17_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275listener("click", function VideosComponent_Conditional_17_For_2_Template_div_click_0_listener() {
      const video_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openVideo(video_r5));
    });
    \u0275\u0275elementStart(1, "div", 20);
    \u0275\u0275template(2, VideosComponent_Conditional_17_For_2_Conditional_2_Template, 1, 2, "img", 21)(3, VideosComponent_Conditional_17_For_2_Conditional_3_Template, 2, 0);
    \u0275\u0275elementStart(4, "div", 22)(5, "div", 23);
    \u0275\u0275element(6, "i", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, VideosComponent_Conditional_17_For_2_Conditional_7_Template, 2, 0, "div", 25)(8, VideosComponent_Conditional_17_For_2_Conditional_8_Template, 3, 0);
    \u0275\u0275elementStart(9, "div", 26);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 27)(12, "div", 28);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "h3");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 29)(19, "span");
    \u0275\u0275element(20, "i", 30);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span");
    \u0275\u0275element(24, "i", 31);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const video_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(2, video_r5.thumbnailUrl ? 2 : 3);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(7, video_r5.isFree ? 7 : 8);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.formatDuration(video_r5.duration));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.categoryLabel(video_r5.category));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(video_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(video_r5.description);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 8, video_r5.viewCount), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", video_r5.courseName, "");
  }
}
function VideosComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275repeaterCreate(1, VideosComponent_Conditional_17_For_2_Template, 26, 10, "div", 18, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.filteredVideos());
  }
}
function VideosComponent_Conditional_18_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275element(1, "iframe", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const video_r7 = \u0275\u0275nextContext();
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r2.youtubeEmbedUrl(video_r7.youtubeId), \u0275\u0275sanitizeResourceUrl);
  }
}
function VideosComponent_Conditional_18_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275element(1, "i", 35);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5, "Este video es exclusivo para estudiantes inscritos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 44);
    \u0275\u0275text(7, "Ver Cursos");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const video_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(video_r7.title);
  }
}
function VideosComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275listener("click", function VideosComponent_Conditional_18_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeVideo());
    });
    \u0275\u0275elementStart(1, "div", 37);
    \u0275\u0275listener("click", function VideosComponent_Conditional_18_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "button", 38);
    \u0275\u0275listener("click", function VideosComponent_Conditional_18_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeVideo());
    });
    \u0275\u0275element(3, "i", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, VideosComponent_Conditional_18_Conditional_4_Template, 2, 1, "div", 40)(5, VideosComponent_Conditional_18_Conditional_5_Template, 8, 1);
    \u0275\u0275elementStart(6, "div", 41)(7, "h3");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const video_r7 = ctx;
    \u0275\u0275advance(4);
    \u0275\u0275conditional(4, video_r7.isFree ? 4 : 5);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(video_r7.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(video_r7.description);
  }
}
var VideosComponent = class _VideosComponent {
  constructor() {
    this.sanitizer = inject(DomSanitizer);
    this.videosService = inject(VideosService);
    this.allVideos = signal([]);
    this.loading = signal(true);
    this.activeVideo = signal(null);
    this.activeCategory = signal("all");
    this.categories = [
      { value: "all", label: "Todos", icon: "fas fa-th" },
      { value: "algebra", label: "\xC1lgebra", icon: "fas fa-superscript" },
      { value: "calculus", label: "C\xE1lculo", icon: "fas fa-infinity" },
      { value: "geometry", label: "Geometr\xEDa", icon: "fas fa-shapes" },
      { value: "statistics", label: "Estad\xEDstica", icon: "fas fa-chart-bar" },
      { value: "trigonometry", label: "Trigonometr\xEDa", icon: "fas fa-wave-square" }
    ];
    this.filteredVideos = computed(() => {
      const cat = this.activeCategory();
      const videos = this.allVideos();
      return cat === "all" ? videos : videos.filter((v) => v.category === cat);
    });
    this.skeletons = [1, 2, 3, 4, 5, 6];
  }
  ngOnInit() {
    this.videosService.getAll().subscribe({
      next: (res) => {
        this.allVideos.set(res.items ?? res);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }
  openVideo(video) {
    this.activeVideo.set(video);
    if (video.isFree) {
      this.videosService.incrementView(video.id).subscribe();
    }
  }
  closeVideo() {
    this.activeVideo.set(null);
  }
  youtubeEmbedUrl(youtubeId) {
    return this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`);
  }
  formatDuration(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  }
  categoryLabel(cat) {
    return this.categories.find((c) => c.value === cat)?.label || cat;
  }
  static {
    this.\u0275fac = function VideosComponent_Factory(t) {
      return new (t || _VideosComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VideosComponent, selectors: [["app-videos"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 19, vars: 2, consts: [[1, "videos-page"], [1, "page-hero"], [1, "container"], [1, "section-tag"], [1, "gradient-text"], [1, "container", "videos-body"], [1, "videos-categories"], [1, "cat-btn", 3, "active"], [1, "videos-grid"], [1, "video-modal"], [1, "cat-btn", 3, "click"], [1, "skeleton"], [1, "skeleton-thumb"], [1, "skeleton-body"], [1, "skeleton-line", "short"], [1, "skeleton-line"], [1, "empty-state"], [1, "fas", "fa-video-slash"], [1, "video-card"], [1, "video-card", 3, "click"], [1, "video-thumb"], ["loading", "lazy", 3, "src", "alt"], [1, "play-overlay"], [1, "play-btn"], [1, "fas", "fa-play"], [1, "badge-free"], [1, "video-duration"], [1, "video-info"], [1, "video-category"], [1, "video-meta"], [1, "fas", "fa-eye"], [1, "fas", "fa-graduation-cap"], [1, "thumb-fallback"], [1, "fas", "fa-calculator"], [1, "badge-premium"], [1, "fas", "fa-lock"], [1, "video-modal", 3, "click"], [1, "modal-content", 3, "click"], [1, "modal-close", 3, "click"], [1, "fas", "fa-times"], [1, "modal-player"], [1, "modal-info"], ["allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture", "allowfullscreen", "", 3, "src"], [1, "modal-locked"], ["routerLink", "/cursos", 1, "btn-unlock"]], template: function VideosComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
        \u0275\u0275text(4, "Videos Educativos");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1");
        \u0275\u0275text(6, "Aprende con ");
        \u0275\u0275elementStart(7, "span", 4);
        \u0275\u0275text(8, "Videos HD");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "p");
        \u0275\u0275text(10, "Explicaciones claras y detalladas con animaciones matem\xE1ticas");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(11, "div", 5)(12, "div", 6);
        \u0275\u0275repeaterCreate(13, VideosComponent_For_14_Template, 3, 5, "button", 7, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275template(15, VideosComponent_Conditional_15_Template, 3, 0, "div", 8)(16, VideosComponent_Conditional_16_Template, 6, 0)(17, VideosComponent_Conditional_17_Template, 3, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275template(18, VideosComponent_Conditional_18_Template, 11, 3, "div", 9);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_2_0;
        \u0275\u0275advance(13);
        \u0275\u0275repeater(ctx.categories);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(15, ctx.loading() ? 15 : ctx.filteredVideos().length === 0 ? 16 : 17);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(18, (tmp_2_0 = ctx.activeVideo()) ? 18 : -1, tmp_2_0);
      }
    }, dependencies: [CommonModule, DecimalPipe, RouterLink], styles: ["\n\n.videos-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n}\n.page-hero[_ngcontent-%COMP%] {\n  padding: 7rem 0 3rem;\n  text-align: center;\n  background:\n    radial-gradient(\n      ellipse at top,\n      rgba(139, 92, 246, 0.1) 0%,\n      transparent 60%);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.06);\n}\n.container[_ngcontent-%COMP%] {\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 0 1.5rem;\n}\n.section-tag[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: rgba(139, 92, 246, 0.15);\n  border: 1px solid rgba(139, 92, 246, 0.3);\n  color: #c4b5fd;\n  padding: 0.35rem 1rem;\n  border-radius: 100px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  margin-bottom: 1rem;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.page-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  font-weight: 900;\n  color: white;\n  margin-bottom: 0.75rem;\n}\n.page-hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n}\n.gradient-text[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6,\n      #06b6d4);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n.videos-body[_ngcontent-%COMP%] {\n  padding: 2.5rem 1.5rem 5rem;\n}\n.videos-categories[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n  margin-bottom: 2rem;\n}\n.cat-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  color: rgba(255, 255, 255, 0.7);\n  padding: 0.5rem 1.25rem;\n  border-radius: 100px;\n  cursor: pointer;\n  font-size: 0.875rem;\n  transition: all 0.2s;\n}\n.cat-btn.active[_ngcontent-%COMP%], .cat-btn[_ngcontent-%COMP%]:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  border-color: transparent;\n}\n.videos-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));\n  gap: 1.5rem;\n}\n.skeleton[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border-radius: 16px;\n  overflow: hidden;\n}\n.skeleton-thumb[_ngcontent-%COMP%] {\n  height: 190px;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(255, 255, 255, 0.04) 25%,\n      rgba(255, 255, 255, 0.08) 50%,\n      rgba(255, 255, 255, 0.04) 75%);\n  background-size: 200% 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.5s infinite;\n}\n.skeleton-body[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.skeleton-line[_ngcontent-%COMP%] {\n  height: 12px;\n  border-radius: 6px;\n  background: rgba(255, 255, 255, 0.06);\n}\n.skeleton-line.short[_ngcontent-%COMP%] {\n  width: 60%;\n}\n@keyframes _ngcontent-%COMP%_shimmer {\n  0% {\n    background-position: -200% 0;\n  }\n  100% {\n    background-position: 200% 0;\n  }\n}\n.video-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 16px;\n  overflow: hidden;\n  cursor: pointer;\n  transition: all 0.3s;\n}\n.video-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  border-color: rgba(99, 102, 241, 0.3);\n  box-shadow: 0 12px 40px rgba(99, 102, 241, 0.15);\n}\n.video-thumb[_ngcontent-%COMP%] {\n  position: relative;\n  height: 190px;\n  overflow: hidden;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(99, 102, 241, 0.35),\n      rgba(139, 92, 246, 0.25));\n}\n.video-thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n  transition: transform 0.3s;\n}\n.video-card[_ngcontent-%COMP%]:hover   .video-thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transform: scale(1.04);\n}\n.thumb-fallback[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 3rem;\n  color: rgba(255, 255, 255, 0.2);\n}\n.play-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(0, 0, 0, 0.3);\n  opacity: 0;\n  transition: opacity 0.2s;\n}\n.video-card[_ngcontent-%COMP%]:hover   .play-overlay[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.play-btn[_ngcontent-%COMP%] {\n  width: 54px;\n  height: 54px;\n  background: rgba(255, 255, 255, 0.92);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.25rem;\n  color: #6366f1;\n}\n.badge-free[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0.75rem;\n  left: 0.75rem;\n  background: rgba(16, 185, 129, 0.85);\n  color: white;\n  padding: 0.2rem 0.6rem;\n  border-radius: 100px;\n  font-size: 0.7rem;\n  font-weight: 700;\n}\n.badge-premium[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0.75rem;\n  left: 0.75rem;\n  background: rgba(99, 102, 241, 0.85);\n  color: white;\n  padding: 0.2rem 0.6rem;\n  border-radius: 100px;\n  font-size: 0.7rem;\n  font-weight: 700;\n}\n.video-duration[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0.75rem;\n  right: 0.75rem;\n  background: rgba(0, 0, 0, 0.75);\n  color: white;\n  padding: 0.2rem 0.5rem;\n  border-radius: 4px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.video-info[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.video-category[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: #a5b4fc;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.video-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 0.95rem;\n  font-weight: 700;\n  margin: 0;\n  line-height: 1.3;\n}\n.video-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.8rem;\n  margin: 0;\n  line-height: 1.5;\n}\n.video-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  font-size: 0.775rem;\n  color: rgba(255, 255, 255, 0.5);\n  padding-top: 0.25rem;\n}\n.video-meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 0.3rem;\n  color: #6366f1;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 4rem;\n  color: rgba(255, 255, 255, 0.4);\n}\n.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n  display: block;\n}\n.empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: white;\n  margin-bottom: 0.5rem;\n}\n.video-modal[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.88);\n  z-index: 2000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 1.5rem;\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n}\n.modal-content[_ngcontent-%COMP%] {\n  background: #0f0f28;\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 20px;\n  width: 100%;\n  max-width: 800px;\n  overflow: hidden;\n  position: relative;\n}\n.modal-close[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 1rem;\n  right: 1rem;\n  background: rgba(255, 255, 255, 0.1);\n  border: none;\n  color: white;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  cursor: pointer;\n  font-size: 1rem;\n  z-index: 10;\n  transition: background 0.2s;\n}\n.modal-close[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.2);\n}\n.modal-player[_ngcontent-%COMP%] {\n  width: 100%;\n  aspect-ratio: 16/9;\n  background: black;\n}\n.modal-player[_ngcontent-%COMP%]   iframe[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border: none;\n}\n.modal-locked[_ngcontent-%COMP%] {\n  aspect-ratio: 16/9;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 1rem;\n  background: rgba(255, 255, 255, 0.03);\n}\n.modal-locked[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  color: rgba(255, 255, 255, 0.15);\n}\n.modal-locked[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: white;\n  font-weight: 700;\n  font-size: 1.1rem;\n  margin: 0;\n}\n.modal-locked[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.4);\n}\n.btn-unlock[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  color: white;\n  border: none;\n  padding: 0.75rem 2rem;\n  border-radius: 10px;\n  font-weight: 700;\n  cursor: pointer;\n  font-size: 0.95rem;\n  margin-top: 0.5rem;\n}\n.modal-info[_ngcontent-%COMP%] {\n  padding: 1.25rem 1.5rem;\n}\n.modal-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 1.1rem;\n  font-weight: 700;\n  margin: 0 0 0.35rem;\n}\n.modal-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.875rem;\n  margin: 0;\n}\n@media (max-width: 768px) {\n  .videos-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=videos.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VideosComponent, { className: "VideosComponent", filePath: "src\\app\\features\\videos\\videos.component.ts", lineNumber: 82 });
})();
export {
  VideosComponent
};
//# sourceMappingURL=chunk-HLFYI7GD.js.map
