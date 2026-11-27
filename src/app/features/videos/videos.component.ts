import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { VideosService } from '../../core/services/videos.service';
import { Video } from '../../core/models/video.model';

@Component({
  selector: 'app-videos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './videos.component.html',
  styles: [`
    .videos-page { min-height: 100vh; }
    .page-hero { padding: 7rem 0 3rem; text-align: center; background: radial-gradient(ellipse at top, rgba(139,92,246,0.1) 0%, transparent 60%); border-bottom: 1px solid rgba(255,255,255,0.06); }
    .container { max-width: 1280px; margin: 0 auto; padding: 0 1.5rem; }
    .section-tag { display: inline-block; background: rgba(139,92,246,0.15); border: 1px solid rgba(139,92,246,0.3); color: #c4b5fd; padding: 0.35rem 1rem; border-radius: 100px; font-size: 0.8rem; font-weight: 600; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 0.05em; }
    .page-hero h1 { font-size: 2.5rem; font-weight: 900; color: white; margin-bottom: 0.75rem; }
    .page-hero p { color: rgba(255,255,255,0.6); }
    .gradient-text { background: linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }

    .videos-body { padding: 2.5rem 1.5rem 5rem; }
    .videos-categories { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2rem; }
    .cat-btn { display: flex; align-items: center; gap: 0.4rem; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); color: rgba(255,255,255,0.7); padding: 0.5rem 1.25rem; border-radius: 100px; cursor: pointer; font-size: 0.875rem; transition: all 0.2s; }
    .cat-btn.active, .cat-btn:hover { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; border-color: transparent; }

    .videos-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }

    .skeleton { background: rgba(255,255,255,0.04); border-radius: 16px; overflow: hidden; }
    .skeleton-thumb { height: 190px; background: linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; }
    .skeleton-body { padding: 1.25rem; display: flex; flex-direction: column; gap: 0.75rem; }
    .skeleton-line { height: 12px; border-radius: 6px; background: rgba(255,255,255,0.06); }
    .skeleton-line.short { width: 60%; }
    @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }

    .video-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; overflow: hidden; cursor: pointer; transition: all 0.3s; }
    .video-card:hover { transform: translateY(-4px); border-color: rgba(99,102,241,0.3); box-shadow: 0 12px 40px rgba(99,102,241,0.15); }

    .video-thumb { position: relative; height: 190px; overflow: hidden; background: linear-gradient(135deg, rgba(99,102,241,0.35), rgba(139,92,246,0.25)); }
    .video-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.3s; }
    .video-card:hover .video-thumb img { transform: scale(1.04); }
    .thumb-fallback { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 3rem; color: rgba(255,255,255,0.2); }

    .play-overlay { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.3); opacity: 0; transition: opacity 0.2s; }
    .video-card:hover .play-overlay { opacity: 1; }
    .play-btn { width: 54px; height: 54px; background: rgba(255,255,255,0.92); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.25rem; color: #6366f1; }

    .badge-free { position: absolute; top: 0.75rem; left: 0.75rem; background: rgba(16,185,129,0.85); color: white; padding: 0.2rem 0.6rem; border-radius: 100px; font-size: 0.7rem; font-weight: 700; }
    .badge-premium { position: absolute; top: 0.75rem; left: 0.75rem; background: rgba(99,102,241,0.85); color: white; padding: 0.2rem 0.6rem; border-radius: 100px; font-size: 0.7rem; font-weight: 700; }
    .video-duration { position: absolute; bottom: 0.75rem; right: 0.75rem; background: rgba(0,0,0,0.75); color: white; padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: 600; }

    .video-info { padding: 1.25rem; display: flex; flex-direction: column; gap: 0.5rem; }
    .video-category { font-size: 0.7rem; color: #a5b4fc; text-transform: uppercase; letter-spacing: 0.05em; }
    .video-info h3 { color: white; font-size: 0.95rem; font-weight: 700; margin: 0; line-height: 1.3; }
    .video-info p { color: rgba(255,255,255,0.6); font-size: 0.8rem; margin: 0; line-height: 1.5; }
    .video-meta { display: flex; gap: 1rem; font-size: 0.775rem; color: rgba(255,255,255,0.5); padding-top: 0.25rem; }
    .video-meta i { margin-right: 0.3rem; color: #6366f1; }

    .empty-state { text-align: center; padding: 4rem; color: rgba(255,255,255,0.4); }
    .empty-state i { font-size: 3rem; margin-bottom: 1rem; display: block; }
    .empty-state h3 { color: white; margin-bottom: 0.5rem; }

    /* Modal */
    .video-modal { position: fixed; inset: 0; background: rgba(0,0,0,0.88); z-index: 2000; display: flex; align-items: center; justify-content: center; padding: 1.5rem; backdrop-filter: blur(4px); }
    .modal-content { background: #0f0f28; border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; width: 100%; max-width: 800px; overflow: hidden; position: relative; }
    .modal-close { position: absolute; top: 1rem; right: 1rem; background: rgba(255,255,255,0.1); border: none; color: white; width: 36px; height: 36px; border-radius: 50%; cursor: pointer; font-size: 1rem; z-index: 10; transition: background 0.2s; }
    .modal-close:hover { background: rgba(255,255,255,0.2); }
    .modal-player { width: 100%; aspect-ratio: 16/9; background: black; }
    .modal-player iframe { width: 100%; height: 100%; border: none; }
    .modal-locked { aspect-ratio: 16/9; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; background: rgba(255,255,255,0.03); }
    .modal-locked i { font-size: 3.5rem; color: rgba(255,255,255,0.15); }
    .modal-locked p { color: white; font-weight: 700; font-size: 1.1rem; margin: 0; }
    .modal-locked small { color: rgba(255,255,255,0.4); }
    .btn-unlock { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; border: none; padding: 0.75rem 2rem; border-radius: 10px; font-weight: 700; cursor: pointer; font-size: 0.95rem; margin-top: 0.5rem; }
    .modal-info { padding: 1.25rem 1.5rem; }
    .modal-info h3 { color: white; font-size: 1.1rem; font-weight: 700; margin: 0 0 0.35rem; }
    .modal-info p { color: rgba(255,255,255,0.6); font-size: 0.875rem; margin: 0; }

    @media (max-width: 768px) { .videos-grid { grid-template-columns: 1fr; } }
  `],
})
export class VideosComponent implements OnInit {
  private sanitizer = inject(DomSanitizer);
  private videosService = inject(VideosService);

  allVideos   = signal<Video[]>([]);
  loading     = signal(true);
  activeVideo = signal<Video | null>(null);
  activeCategory = signal('all');

  categories = [
    { value: 'all',          label: 'Todos',         icon: 'fas fa-th' },
    { value: 'algebra',      label: 'Álgebra',       icon: 'fas fa-superscript' },
    { value: 'calculus',     label: 'Cálculo',       icon: 'fas fa-infinity' },
    { value: 'geometry',     label: 'Geometría',     icon: 'fas fa-shapes' },
    { value: 'statistics',   label: 'Estadística',   icon: 'fas fa-chart-bar' },
    { value: 'trigonometry', label: 'Trigonometría', icon: 'fas fa-wave-square' },
  ];

  filteredVideos = computed(() => {
    const cat = this.activeCategory();
    const videos = this.allVideos();
    return cat === 'all' ? videos : videos.filter(v => v.category === cat);
  });

  ngOnInit() {
    this.videosService.getAll().subscribe({
      next: res => {
        this.allVideos.set(res.items ?? (res as any));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }

  openVideo(video: Video) {
    this.activeVideo.set(video);
    if (video.isFree) {
      this.videosService.incrementView(video.id).subscribe();
    }
  }

  closeVideo() { this.activeVideo.set(null); }

  youtubeEmbedUrl(youtubeId: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`,
    );
  }

  formatDuration(seconds: number): string {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  categoryLabel(cat: string): string {
    return (this.categories.find(c => c.value === cat)?.label) || cat;
  }

  skeletons = [1, 2, 3, 4, 5, 6];
}
