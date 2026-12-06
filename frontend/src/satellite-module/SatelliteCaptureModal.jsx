import React, { useState } from 'react';
import { Download, Copy, Check, X, ExternalLink, Camera, Image as ImageIcon } from 'lucide-react';
import { getGibsSnapshotUrl } from './gibsService';

export const SatelliteCaptureModal = ({
  station,
  layerId,
  date,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [imgError, setImgError] = useState(false);

  const snapshotUrl = getGibsSnapshotUrl({
    lat: station.lat,
    lng: station.lng,
    dateStr: date,
    layerId,
    boxDelta: 3.0,
    width: 900,
    height: 650,
  });

  const fileName = `ArcTos_${station.name.replace(/\s+/g, '_')}_${date}.png`;

  const handleDownload = async () => {
    setDownloading(true);
    try {
      // Fetch snapshot blob
      const res = await fetch(snapshotUrl);
      if (!res.ok) throw new Error('Snapshot fetch failed');
      const blob = await res.blob();

      // Create a canvas to apply the official watermark overlay
      const img = new Image();
      const blobUrl = URL.createObjectURL(blob);
      img.src = blobUrl;

      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');

        // Draw image
        ctx.drawImage(img, 0, 0);

        // Watermark Banner at bottom
        const bannerHeight = 50;
        ctx.fillStyle = 'rgba(9, 16, 23, 0.85)';
        ctx.fillRect(0, canvas.height - bannerHeight, canvas.width, bannerHeight);

        // Watermark typography
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 15px Inter, sans-serif';
        ctx.fillText(`ARCTOS P-EMS · ${station.name}`, 20, canvas.height - 20);

        ctx.fillStyle = '#1EADC1';
        ctx.font = '13px monospace';
        ctx.fillText(`${date} · ${layerId}`, canvas.width - 420, canvas.height - 20);

        ctx.fillStyle = '#839DB2';
        ctx.font = '12px Inter, sans-serif';
        ctx.fillText('Source: NASA GIBS', canvas.width - 150, canvas.height - 20);

        // Download via canvas
        canvas.toBlob((watermarkedBlob) => {
          const downloadUrl = URL.createObjectURL(watermarkedBlob);
          const a = document.createElement('a');
          a.href = downloadUrl;
          a.download = fileName;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(downloadUrl);
          URL.revokeObjectURL(blobUrl);
          setDownloading(false);
        }, 'image/png');
      };

      img.onerror = () => {
        // Direct download fallback
        const a = document.createElement('a');
        a.href = snapshotUrl;
        a.target = '_blank';
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setDownloading(false);
      };
    } catch (err) {
      // Fallback: Open snapshot link directly
      window.open(snapshotUrl, '_blank');
      setDownloading(false);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(snapshotUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl polar-card rounded-2xl border border-polar-200 dark:border-polar-750 shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 flex items-center justify-between border-b border-polar-100 dark:border-polar-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-cyanTeal/10 text-cyanTeal dark:text-cyanTeal-dark">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-polar-900 dark:text-polar-100">
                Satellite Imagery Snapshot
              </h3>
              <span className="text-xs text-polar-500 font-mono">
                {station.name} · {date}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-polar-400 hover:text-polar-700 dark:hover:text-polar-200 hover:bg-polar-100 dark:hover:bg-polar-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Preview Body */}
        <div className="relative p-4 sm:p-6 bg-polar-950 flex flex-col items-center justify-center min-h-[300px]">
          {!imgError ? (
            <div className="relative rounded-lg overflow-hidden border border-polar-800 shadow-xl max-h-[380px]">
              <img
                src={snapshotUrl}
                alt={`Satellite snapshot of ${station.name}`}
                onError={() => setImgError(true)}
                className="max-h-[380px] w-auto object-contain"
              />
              {/* Overlay Watermark Preview */}
              <div className="absolute bottom-0 inset-x-0 bg-polar-950/85 backdrop-blur-xs px-3 py-1.5 text-[11px] flex items-center justify-between text-polar-300 font-mono border-t border-polar-800">
                <span className="font-sans font-semibold text-white truncate max-w-[180px]">
                  {station.name}
                </span>
                <span className="text-cyanTeal-dark">{date}</span>
                <span className="text-polar-400 text-[10px]">Source: NASA GIBS</span>
              </div>
            </div>
          ) : (
            <div className="text-center p-6 text-polar-400 space-y-2">
              <ImageIcon className="w-10 h-10 mx-auto text-polar-600 mb-2" />
              <p className="text-xs text-polar-300">
                Direct image preview temporarily hindered by browser CORS restrictions.
              </p>
              <p className="text-[11px] text-polar-500">
                You can still download or open the official NASA GIBS snapshot directly:
              </p>
              <a
                href={snapshotUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-cyanTeal-dark font-medium underline mt-2"
              >
                <span>Open Snapshot in NASA Earthdata</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 border-t border-polar-100 dark:border-polar-800 bg-polar-50/50 dark:bg-polar-900/50">
          <span className="text-[11px] text-polar-500 font-mono truncate max-w-xs">
            {fileName}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-polar-100 dark:bg-polar-800 text-polar-700 dark:text-polar-300 hover:bg-polar-200 dark:hover:bg-polar-750 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Link Copied' : 'Copy Snapshot Link'}</span>
            </button>

            <button
              onClick={handleDownload}
              disabled={downloading}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-cyanTeal hover:bg-cyanTeal-hover text-white shadow-md transition-all cursor-pointer disabled:opacity-70"
            >
              <Download className="w-4 h-4" />
              <span>{downloading ? 'Downloading...' : 'Download Image'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
