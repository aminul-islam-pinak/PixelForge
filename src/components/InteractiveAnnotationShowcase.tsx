import React, { useState } from 'react';
import { ServiceItem } from '../types/api';

type AnnotationMode =
  | 'bounding-box'
  | 'polygon'
  | 'semantic'
  | 'instance'
  | 'keypoints';

interface DetectedObject {
  id: string;
  label: string;
  category: string;
  bbox: [number, number, number, number]; // x, y, w, h in 1600x900
  polygon: string;
  color: string;
  jsonPreview: string;
}

const SAMPLE_OBJECTS: DetectedObject[] = [
  {
    id: 'sedan',
    label: 'Vehicle · Sedan',
    category: 'vehicle.car',
    bbox: [454, 515, 320, 195],
    polygon: '460,655 462,590 505,532 615,518 712,535 768,582 772,665 738,708 468,696',
    color: '#A9B8C6',
    jsonPreview: `{
  "object_id": "obj_01",
  "class": "vehicle.car",
  "bbox_xywh": [454, 515, 320, 195],
  "attributes": {
    "occlusion": "none",
    "orientation": "rear-quarter"
  }
}`,
  },
  {
    id: 'cyclist',
    label: 'Cyclist · Active Lane',
    category: 'human.cyclist',
    bbox: [956, 488, 84, 232],
    polygon: '986,490 1012,494 1024,548 1036,598 1016,650 1004,718 986,718 972,646 958,596 972,538',
    color: '#A9B4A1',
    jsonPreview: `{
  "object_id": "obj_02",
  "class": "human.cyclist",
  "bbox_xywh": [956, 488, 84, 232],
  "attributes": {
    "helmet": true,
    "lane": "cycle_track"
  }
}`,
  },
  {
    id: 'pedestrian',
    label: 'Pedestrian · Sidewalk',
    category: 'human.pedestrian',
    bbox: [1246, 486, 118, 276],
    polygon: '1295,488 1326,495 1338,548 1360,608 1334,672 1358,742 1338,760 1280,758 1266,682 1248,608 1272,542',
    color: '#A58B72',
    jsonPreview: `{
  "object_id": "obj_03",
  "class": "human.pedestrian",
  "bbox_xywh": [1246, 486, 118, 276],
  "attributes": {
    "posture": "walking",
    "visibility": "full"
  }
}`,
  },
];

const MODES: Array<{ id: AnnotationMode; label: string; description: string }> = [
  {
    id: 'bounding-box',
    label: 'Bounding Box',
    description:
      'Tight rectangular bounds isolating target objects cleanly with zero excessive background margin.',
  },
  {
    id: 'polygon',
    label: 'Polygon',
    description:
      'Multi-vertex contour paths hugging exact silhouettes for irregular or angled objects.',
  },
  {
    id: 'semantic',
    label: 'Semantic Segmentation',
    description:
      'Class-level pixel region overlays separating roadway, trees, vehicles, and vulnerable road users.',
  },
  {
    id: 'instance',
    label: 'Instance Segmentation',
    description:
      'Individual per-object pixel masks assigning distinct IDs to each vehicle, cyclist, and pedestrian.',
  },
  {
    id: 'keypoints',
    label: 'Detection & Keypoints',
    description:
      'Object detection crosshairs paired with anatomical skeletal keypoints for pose and heading estimation.',
  },
];

export function InteractiveAnnotationShowcase(_props: { services?: ServiceItem[] }) {
  const [mode, setMode] = useState<AnnotationMode>('bounding-box');
  const [selectedId, setSelectedId] = useState<string>('sedan');

  const activeObject =
    SAMPLE_OBJECTS.find((obj) => obj.id === selectedId) || SAMPLE_OBJECTS[0];
  const activeModeInfo = MODES.find((m) => m.id === mode) || MODES[0];

  return (
    <section
      id="annotation-showcase"
      className="bg-[#FAF9F6] py-20 lg:py-24 border-b border-[#E5E1D9]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72] mb-3">
              Interactive Specimen
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#292720] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Inspect Computer Vision Annotation Layers.
            </h2>
            <p className="mt-3 text-base text-[#777166] leading-relaxed">
              Switch annotation modes and select any labeled target below to examine PixelForge&apos;s
              edge precision, class taxonomy, and COCO JSON export schema.
            </p>
          </div>

          <p className="text-xs text-[#777166] bg-[#F0EDE6] border border-[#E5E1D9] px-3.5 py-2 rounded-sm self-start lg:self-auto">
            Sample Dataset · Ground-Truth Preview
          </p>
        </div>

        {/* Mode Switcher Controls */}
        <div
          role="tablist"
          aria-label="Annotation demonstration mode"
          className="flex flex-wrap items-center gap-2 mb-6"
        >
          {MODES.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(m.id)}
                className={`px-4 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#292720] text-[#FAF9F6] border-[#292720]'
                    : 'bg-[#FFFFFF] text-[#777166] border-[#E5E1D9] hover:border-[#A58B72] hover:text-[#292720]'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive SVG Canvas */}
          <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#E5E1D9] p-3 rounded-sm">
            <div className="relative overflow-hidden bg-[#F0EDE6] aspect-video">
              <img
                src="/src/assets/images/annotation_street_scene_1796183710788.jpg"
                alt="Daylight European urban street scene used for interactive computer vision annotation demonstration"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover select-none"
              />

              <svg
                viewBox="0 0 1600 900"
                className="absolute inset-0 w-full h-full"
                role="img"
                aria-label={`Interactive ${activeModeInfo.label} overlay on street demonstration image`}
              >
                {/* Semantic Background Regions */}
                {mode === 'semantic' && (
                  <g>
                    {/* Roadway class */}
                    <polygon
                      points="0,615 860,570 1150,900 0,900"
                      fill="#A9B8C6"
                      fillOpacity="0.32"
                      stroke="#A9B8C6"
                      strokeWidth="2"
                    />
                    {/* Foliage / Tree canopy */}
                    <polygon
                      points="1008,0 1390,0 1375,465 1005,455"
                      fill="#A9B4A1"
                      fillOpacity="0.34"
                      stroke="#A9B4A1"
                      strokeWidth="2"
                    />
                    {/* Sidewalk */}
                    <polygon
                      points="1150,900 1190,565 1600,590 1600,900"
                      fill="#E5DED2"
                      fillOpacity="0.4"
                      stroke="#A58B72"
                      strokeWidth="2"
                    />
                  </g>
                )}

                {/* Per-Object Interactive Annotations */}
                {SAMPLE_OBJECTS.map((obj) => {
                  const [x, y, w, h] = obj.bbox;
                  const isSelected = obj.id === selectedId;
                  const strokeColor = isSelected ? '#292720' : obj.color;

                  return (
                    <g
                      key={obj.id}
                      onClick={() => setSelectedId(obj.id)}
                      className="cursor-pointer"
                    >
                      {(mode === 'bounding-box' || mode === 'keypoints') && (
                        <>
                          <rect
                            x={x}
                            y={y}
                            width={w}
                            height={h}
                            fill={obj.color}
                            fillOpacity={isSelected ? 0.16 : 0.08}
                            stroke={strokeColor}
                            strokeWidth={isSelected ? 3 : 2}
                          />
                          {/* Corner anchor ticks */}
                          <rect x={x - 3} y={y - 3} width="7" height="7" fill="#FFFFFF" stroke={strokeColor} strokeWidth="1.5" />
                          <rect x={x + w - 4} y={y + h - 4} width="7" height="7" fill="#FFFFFF" stroke={strokeColor} strokeWidth="1.5" />
                        </>
                      )}

                      {mode === 'polygon' && (
                        <polygon
                          points={obj.polygon}
                          fill={obj.color}
                          fillOpacity={isSelected ? 0.22 : 0.12}
                          stroke={strokeColor}
                          strokeWidth={isSelected ? 3 : 2}
                        />
                      )}

                      {(mode === 'semantic' || mode === 'instance') && (
                        <polygon
                          points={obj.polygon}
                          fill={obj.color}
                          fillOpacity={mode === 'instance' ? 0.48 : 0.42}
                          stroke={isSelected ? '#FFFFFF' : strokeColor}
                          strokeWidth={isSelected ? 3 : 2}
                        />
                      )}

                      {/* Object Detection Crosshairs & Keypoints */}
                      {mode === 'keypoints' && (
                        <g>
                          <circle
                            cx={x + w / 2}
                            cy={y + h / 2}
                            r="8"
                            fill="none"
                            stroke="#292720"
                            strokeWidth="2"
                          />
                          <line
                            x1={x + w / 2 - 14}
                            y1={y + h / 2}
                            x2={x + w / 2 + 14}
                            y2={y + h / 2}
                            stroke="#292720"
                            strokeWidth="1.5"
                          />
                          <line
                            x1={x + w / 2}
                            y1={y + h / 2 - 14}
                            x2={x + w / 2}
                            y2={y + h / 2 + 14}
                            stroke="#292720"
                            strokeWidth="1.5"
                          />
                          {obj.id === 'cyclist' && (
                            <g stroke="#FAF9F6" strokeWidth="2.5">
                              <line x1="998" y1="512" x2="998" y2="552" />
                              <line x1="998" y1="552" x2="972" y2="594" />
                              <line x1="998" y1="552" x2="1024" y2="594" />
                              <line x1="998" y1="552" x2="996" y2="616" />
                              {[
                                [998, 512],
                                [998, 552],
                                [972, 594],
                                [1024, 594],
                                [996, 616],
                              ].map(([kx, ky], i) => (
                                <circle
                                  key={i}
                                  cx={kx}
                                  cy={ky}
                                  r="5"
                                  fill="#A58B72"
                                  stroke="#FFFFFF"
                                  strokeWidth="1.8"
                                />
                              ))}
                            </g>
                          )}
                          {obj.id === 'pedestrian' && (
                            <g stroke="#FAF9F6" strokeWidth="2.5">
                              <line x1="1308" y1="508" x2="1312" y2="554" />
                              <line x1="1312" y1="554" x2="1272" y2="612" />
                              <line x1="1312" y1="554" x2="1318" y2="646" />
                              <line x1="1318" y1="646" x2="1294" y2="742" />
                              <line x1="1318" y1="646" x2="1348" y2="736" />
                              {[
                                [1308, 508],
                                [1312, 554],
                                [1272, 612],
                                [1318, 646],
                                [1294, 742],
                                [1348, 736],
                              ].map(([kx, ky], i) => (
                                <circle
                                  key={i}
                                  cx={kx}
                                  cy={ky}
                                  r="5"
                                  fill="#A9B4A1"
                                  stroke="#FFFFFF"
                                  strokeWidth="1.8"
                                />
                              ))}
                            </g>
                          )}
                        </g>
                      )}

                      {/* Compact Label Tag */}
                      <g transform={`translate(${x}, ${Math.max(y - 30, 8)})`}>
                        <rect
                          x="0"
                          y="0"
                          width="195"
                          height="26"
                          rx="2"
                          fill={isSelected ? '#292720' : '#FAF9F6'}
                          stroke={strokeColor}
                          strokeWidth="1.5"
                        />
                        <text
                          x="10"
                          y="17"
                          fontSize="13"
                          fontFamily="JetBrains Mono, monospace"
                          fill={isSelected ? '#FAF9F6' : '#292720'}
                        >
                          {mode === 'instance' ? `#${obj.id.toUpperCase()} · ${obj.category}` : obj.label}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Side Specimen Inspector */}
          <div className="lg:col-span-4 bg-[#FFFFFF] border border-[#E5E1D9] p-6 rounded-sm flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#A58B72]">
                Active Specimen View
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#292720] mt-1">
                {activeModeInfo.label}
              </h3>
              <p className="mt-2 text-sm text-[#777166] leading-relaxed">
                {activeModeInfo.description}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E5E1D9]">
                <p className="text-xs font-medium text-[#292720] mb-3">
                  Select Annotated Object:
                </p>
                <div className="flex flex-col gap-2">
                  {SAMPLE_OBJECTS.map((obj) => {
                    const active = obj.id === selectedId;
                    return (
                      <button
                        key={obj.id}
                        type="button"
                        onClick={() => setSelectedId(obj.id)}
                        className={`flex items-center justify-between px-3.5 py-2.5 text-xs rounded-sm border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#F0EDE6] border-[#A58B72] text-[#292720] font-semibold'
                            : 'bg-[#FAF9F6] border-[#E5E1D9] text-[#777166] hover:text-[#292720]'
                        }`}
                      >
                        <span>{obj.label}</span>
                        <span className="font-mono text-[11px] tabular-nums">{obj.category}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-medium text-[#292720] mb-2">
                  Structured Export Schema Preview
                </p>
                <pre className="bg-[#FAF9F6] border border-[#E5E1D9] p-3.5 rounded-sm font-mono text-[11px] leading-relaxed text-[#292720] overflow-x-auto tabular-nums">
                  {activeObject.jsonPreview}
                </pre>
              </div>
            </div>

            <p className="mt-5 pt-4 border-t border-[#E5E1D9] text-[11px] text-[#777166]">
              Demonstration specimen illustrating COCO/JSON schema structure and visual boundary
              discipline.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
