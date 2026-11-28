'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Crop,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  RotateCw,
  Move,
  Check,
  X,
  Maximize2,
  Minimize2,
} from 'lucide-react';

type AspectPreset = 'auto' | '1:1' | '4:3' | '3:4';

interface PhotoCropModalProps {
  isOpen: boolean;
  imageSrc: string;
  title?: string;
  onClose: () => void;
  onApplyCrop: (croppedDataUrl: string) => void;
}

export default function PhotoCropModal({
  isOpen,
  imageSrc,
  title = 'Crop & Align Photo',
  onClose,
  onApplyCrop,
}: PhotoCropModalProps) {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);
  const [aspectPreset, setAspectPreset] = useState<AspectPreset>('3:4');
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [naturalSize, setNaturalSize] = useState({ w: 0, h: 0 });
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setZoom(1);
      setOffset({ x: 0, y: 0 });
      setRotation(0);
      setAspectPreset('3:4');
      if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
        setNaturalSize({
          w: imgRef.current.naturalWidth,
          h: imgRef.current.naturalHeight,
        });
      }
    }
  }, [isOpen, imageSrc]);

  if (!isOpen || !imageSrc) return null;

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
    }
  };

  // Compute target aspect ratio (width / height)
  const imgAspect =
    naturalSize.w > 0 && naturalSize.h > 0 ? naturalSize.w / naturalSize.h : 1;

  const targetAspect = (() => {
    if (aspectPreset === '1:1') return 1;
    if (aspectPreset === '4:3') return 4 / 3;
    if (aspectPreset === '3:4') return 3 / 4;
    // 'auto': optimize to uploaded photo's natural ratio (clamped between 0.6 and 1.75)
    return Math.min(1.75, Math.max(0.6, imgAspect));
  })();

  // Fit viewport cleanly within responsive box (smaller on narrow mobile screens) while preserving exact targetAspect
  const isNarrowMobile = typeof window !== 'undefined' && window.innerWidth < 420;
  const MAX_W = isNarrowMobile ? 245 : 320;
  const MAX_H = isNarrowMobile ? 235 : 300;
  let viewportW = MAX_W;
  let viewportH = Math.round(MAX_W / targetAspect);
  if (viewportH > MAX_H) {
    viewportH = MAX_H;
    viewportW = Math.round(MAX_H * targetAspect);
  }

  // Base cover dimensions so the photo fills viewportW x viewportH edge-to-edge at zoom = 1
  const previewBaseW =
    imgAspect > targetAspect ? viewportH * imgAspect : viewportW;
  const previewBaseH =
    imgAspect > targetAspect ? viewportH : viewportW / imgAspect;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setIsDragging(false);
    }
  };

  const alignPreset = (
    preset: 'center' | 'top' | 'bottom' | 'left' | 'right' | 'fit' | 'fill'
  ) => {
    if (preset === 'center') {
      setOffset({ x: 0, y: 0 });
    } else if (preset === 'top') {
      setOffset((prev) => ({ ...prev, y: 55 }));
    } else if (preset === 'bottom') {
      setOffset((prev) => ({ ...prev, y: -55 }));
    } else if (preset === 'left') {
      setOffset((prev) => ({ ...prev, x: 55 }));
    } else if (preset === 'right') {
      setOffset((prev) => ({ ...prev, x: -55 }));
    } else if (preset === 'fit') {
      setZoom(0.9);
      setOffset({ x: 0, y: 0 });
    } else if (preset === 'fill') {
      setZoom(1.25);
      setOffset({ x: 0, y: 0 });
    }
  };

  const handleApply = () => {
    const img = imgRef.current;
    if (!img || !naturalSize.w || !naturalSize.h) return;

    const outputScale = 800 / Math.max(viewportW, viewportH);
    const outW = Math.round(viewportW * outputScale);
    const outH = Math.round(viewportH * outputScale);

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, outW, outH);

    ctx.save();
    ctx.translate(
      outW / 2 + offset.x * outputScale,
      outH / 2 + offset.y * outputScale
    );
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(zoom * outputScale, zoom * outputScale);
    ctx.drawImage(
      img,
      -previewBaseW / 2,
      -previewBaseH / 2,
      previewBaseW,
      previewBaseH
    );
    ctx.restore();

    const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.92);
    onApplyCrop(croppedDataUrl);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-[#E9EAF2] space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#E9EAF2]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#F6F5FF] text-[#5665F5] flex items-center justify-center">
              <Crop className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-[#172033]">{title}</h3>
              <p className="text-[11px] text-[#737B91]">
                Drag photo to align • Ratio auto-optimized for your photo
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F6F5FF] hover:bg-gray-200 flex items-center justify-center text-[#737B91] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Aspect Ratio Selector */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-[#172033]">Crop Ratio:</span>
          <div className="flex items-center gap-1 bg-[#F6F5FF] p-1 rounded-xl border border-[#E9EAF2]">
            {(
              [
                { id: 'auto', label: 'Auto (Photo)' },
                { id: '1:1', label: '1:1' },
                { id: '4:3', label: '4:3 Card' },
                { id: '3:4', label: '3:4' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setAspectPreset(opt.id);
                  setOffset({ x: 0, y: 0 });
                }}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                  aspectPreset === opt.id
                    ? 'bg-[#5665F5] text-white shadow-xs'
                    : 'text-[#737B91] hover:text-[#172033]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Crop Viewport */}
        <div className="flex flex-col items-center justify-center min-h-[260px]">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            style={{ width: viewportW, height: viewportH }}
            className={`relative rounded-2xl overflow-hidden bg-slate-100 border-2 border-[#5665F5] shadow-inner select-none touch-none transition-all duration-200 ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            <img
              ref={imgRef}
              src={imageSrc}
              alt="Crop preview"
              onLoad={handleImageLoad}
              draggable={false}
              style={{
                width: previewBaseW,
                height: previewBaseH,
                maxWidth: 'none',
                maxHeight: 'none',
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px)) rotate(${rotation}deg) scale(${zoom})`,
                transformOrigin: 'center center',
              }}
              className="pointer-events-none select-none"
            />

            {/* Rule of Thirds Crop Grid */}
            <div className="absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-3">
              {Array.from({ length: 9 }).map((_, idx) => (
                <div key={idx} className="border border-white/25" />
              ))}
            </div>

            <div className="absolute top-2 left-2 px-2 py-0.5 rounded-lg bg-black/50 text-white text-[10px] font-semibold flex items-center gap-1 pointer-events-none">
              <Move className="w-3 h-3" />
              <span>Drag to Align</span>
            </div>
          </div>
        </div>

        {/* Size (Minimize / Maximize) Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#172033]">
            <span>Photo Size (Minimize / Maximize)</span>
            <span className="text-[#5665F5] tabular-nums">{Math.round(zoom * 100)}%</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F6F5FF] border border-[#E9EAF2]">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.5, Math.round((z - 0.1) * 100) / 100))}
              title="Minimize"
              className="w-7 h-7 rounded-lg bg-white border border-[#E9EAF2] hover:border-[#5665F5] text-[#172033] hover:text-[#5665F5] flex items-center justify-center shrink-0 cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.05"
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              className="flex-1 accent-[#5665F5] cursor-pointer"
            />
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(3, Math.round((z + 0.1) * 100) / 100))}
              title="Maximize"
              className="w-7 h-7 rounded-lg bg-white border border-[#E9EAF2] hover:border-[#5665F5] text-[#172033] hover:text-[#5665F5] flex items-center justify-center shrink-0 cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setRotation((r) => (r + 90) % 360)}
              title="Rotate 90°"
              className="w-7 h-7 rounded-lg bg-white border border-[#E9EAF2] hover:border-[#5665F5] text-[#737B91] hover:text-[#5665F5] flex items-center justify-center shrink-0 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Alignment & Fit Presets */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold text-[#172033]">Quick Alignment &amp; Fit</div>
          <div className="flex flex-wrap gap-1.5">
            {(['top', 'center', 'bottom', 'left', 'right'] as const).map((pos) => (
              <button
                key={pos}
                type="button"
                onClick={() => alignPreset(pos)}
                className="px-2.5 py-1 rounded-lg bg-[#F6F5FF] hover:bg-[#5665F5] text-[#172033] hover:text-white text-[11px] font-bold capitalize transition-colors cursor-pointer"
              >
                {pos}
              </button>
            ))}
            <button
              type="button"
              onClick={() => alignPreset('fit')}
              className="px-2.5 py-1 rounded-lg bg-white border border-[#E9EAF2] hover:border-[#5665F5] text-[#172033] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
            >
              <Minimize2 className="w-3 h-3 text-[#5665F5]" />
              <span>Fit</span>
            </button>
            <button
              type="button"
              onClick={() => alignPreset('fill')}
              className="px-2.5 py-1 rounded-lg bg-white border border-[#E9EAF2] hover:border-[#5665F5] text-[#172033] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
            >
              <Maximize2 className="w-3 h-3 text-[#5665F5]" />
              <span>Fill</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setOffset({ x: 0, y: 0 });
                setRotation(0);
                setAspectPreset('auto');
              }}
              className="px-2.5 py-1 rounded-lg bg-white border border-[#E9EAF2] hover:border-[#5665F5] text-[#737B91] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-[#E9EAF2]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-[#E9EAF2] text-xs font-bold text-[#737B91] hover:bg-gray-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#5665F5] to-[#7C66F5] text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-[#5665F5]/25 hover:opacity-95 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>Apply Crop &amp; Save</span>
          </button>
        </div>
      </div>
    </div>
  );
}
