import type { Video } from "@/data/types";
import { VideoPlayer } from "./VideoPlayer";

/**
 * Demo 6 "DikeyVideo" bileşeni. 9:16 kutu, object-fit: contain (kırpma/esnetme yok).
 * Kontroller Demo 6 video çubuğuyla aynı görünümde (sarı oynat dairesi, alt şerit, ilerleme,
 * süre, tam ekran); tarayıcının hazır kontrolleri kullanılmaz. preload="none": video yalnızca
 * oynatılınca indirilir. Bir video başlayınca sayfadaki diğer videolar durur.
 */
export function VerticalVideo({
  video,
  light = false,
  caption = true,
}: {
  video: Video;
  light?: boolean;
  /** false: başlık/açıklama gösterilmez (teyit edilmemiş metin, yayın build'i). */
  caption?: boolean;
}) {
  return (
    <div className="flex w-full flex-col gap-2.5">
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-video">
        {video.src ? (
          // Oynatıcıya yalnızca dosya bilgileri verilir: teyit edilmemiş başlık sayfa verisine girmez.
          <VideoPlayer
            src={video.src}
            poster={video.poster ?? undefined}
            width={video.width}
            height={video.height}
            label={caption ? video.title : "Video"}
          />
        ) : (
          <VideoPlaceholder />
        )}
      </div>
      {caption && (
        <div>
          <div className={`text-[15px] font-semibold ${light ? "text-bg" : "text-white"}`}>
            {video.title}
          </div>
          <div className={`mt-0.5 text-[13px] ${light ? "text-[#5b5c5e]" : "text-[#a7a9ab]"}`}>
            {video.description}
          </div>
        </div>
      )}
    </div>
  );
}

function VideoPlaceholder() {
  return (
    <>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3.5 bg-[repeating-linear-gradient(-45deg,#111213_0_14px,#17181a_14px_28px)] p-5 text-center">
        <div className="flex h-[60px] w-[60px] items-center justify-center rounded-full border-2 border-accent">
          <div className="ml-[5px] h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-accent" />
        </div>
        <div className="text-[12px] tracking-[.12em] text-fg-2 uppercase">
          9:16 dikey video alanı
        </div>
        <div className="text-[12px] text-[#7d7f81]">Video sonradan eklenecek</div>
      </div>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 bg-black/65 px-3 py-2.5 text-[12px] text-white"
      >
        <span className="text-accent">▶</span>
        <div className="h-[3px] flex-1 bg-[#3a3c3e]" />
        <span>0:00</span>
        <span className="border border-[#6f7173] px-[7px] py-[3px] text-[11px]">⛶</span>
      </div>
    </>
  );
}
