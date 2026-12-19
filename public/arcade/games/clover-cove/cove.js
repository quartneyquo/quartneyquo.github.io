window.startCove=function(){
window.shapes={
  "Mail": "<rect x='2' y='4' width='20' height='16' rx='3'/><path d='m3 6 9 7 9-7'/>",
  "X": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>",
  "Check": "<path d=\"M20 6 9 17l-5-5\"/>",
  "Plus": "<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>",
  "ArrowLeft": "<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>",
  "ArrowRight": "<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>",
  "ChevronRight": "<path d=\"m9 18 6-6-6-6\"/>",
  "ChevronDown": "<path d=\"m6 9 6 6 6-6\"/>",
  "ChevronUp": "<path d=\"m18 15-6-6-6 6\"/>",
  "Pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>",
  "Trash2": "<path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>",
  "Settings": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
  "Music2": "<circle cx=\"8\" cy=\"18\" r=\"4\"/><path d=\"M12 18V2l7 4\"/>",
  "Volume2": "<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/><path d=\"M16 9a5 5 0 0 1 0 6\"/><path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\"/>",
  "VolumeX": "<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/><line x1=\"22\" x2=\"16\" y1=\"9\" y2=\"15\"/><line x1=\"16\" x2=\"22\" y1=\"9\" y2=\"15\"/>",
  "Gift": "<path d=\"M12 7v14\"/><path d=\"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\"/><path d=\"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5\"/><rect x=\"3\" y=\"7\" width=\"18\" height=\"4\" rx=\"1\"/>",
  "Heart": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\"/>",
  "Sparkles": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/><path d=\"M20 2v4\"/><path d=\"M22 4h-4\"/><circle cx=\"4\" cy=\"20\" r=\"2\"/>",
  "Footprints": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\"/><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\"/><path d=\"M16 17h4\"/><path d=\"M4 13h4\"/>",
  "MapPin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>",
  "HelpCircle": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><path d=\"M12 17h.01\"/>",
  "Move": "<path d=\"M12 2v20\"/><path d=\"m15 19-3 3-3-3\"/><path d=\"m19 9 3 3-3 3\"/><path d=\"M2 12h20\"/><path d=\"m5 9-3 3 3 3\"/><path d=\"m9 5 3-3 3 3\"/>",
  "MousePointer2": "<path d=\"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z\"/>",
  "Hand": "<path d=\"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2\"/><path d=\"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2\"/><path d=\"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8\"/><path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\"/>",
  "Coins": "<path d=\"M13.744 17.736a6 6 0 1 1-7.48-7.48\"/><path d=\"M15 6h1v4\"/><path d=\"m6.134 14.768.866-.5 2 3.464\"/><circle cx=\"16\" cy=\"8\" r=\"6\"/>",
  "CircleCheck": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>",
  "CalendarDays": "<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>",
  "Flower2": "<path d=\"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1\"/><circle cx=\"12\" cy=\"8\" r=\"2\"/><path d=\"M12 10v12\"/><path d=\"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z\"/><path d=\"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z\"/>",
  "ShoppingBag": "<path d=\"M16 10a4 4 0 0 1-8 0\"/><path d=\"M3.103 6.034h17.794\"/><path d=\"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z\"/>",
  "Sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>",
  "Sunrise": "<path d=\"M12 2v8\"/><path d=\"m4.93 10.93 1.41 1.41\"/><path d=\"M2 18h2\"/><path d=\"M20 18h2\"/><path d=\"m19.07 10.93-1.41 1.41\"/><path d=\"M22 22H2\"/><path d=\"m8 6 4-4 4 4\"/><path d=\"M16 18a4 4 0 0 0-8 0\"/>",
  "Moon": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>",
  "ListChecks": "<path d=\"M13 5h8\"/><path d=\"M13 12h8\"/><path d=\"M13 19h8\"/><path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/>",
  "RotateCcw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>",
  "MessageCircleMore": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/><path d=\"M8 12h.01\"/><path d=\"M12 12h.01\"/><path d=\"M16 12h.01\"/>",
  "Speech": "<path d=\"M8.8 20v-4.1l1.9.2a2.3 2.3 0 0 0 2.164-2.1V8.3A5.37 5.37 0 0 0 2 8.25c0 2.8.656 3.054 1 4.55a5.77 5.77 0 0 1 .029 2.758L2 20\"/><path d=\"M19.8 17.8a7.5 7.5 0 0 0 .003-10.603\"/><path d=\"M17 15a3.5 3.5 0 0 0-.025-4.975\"/>",
  "BookOpen": "<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>",
  "House": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>",
  "Home": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>",
  "PawPrint": "<circle cx=\"11\" cy=\"4\" r=\"2\"/><circle cx=\"18\" cy=\"8\" r=\"2\"/><circle cx=\"20\" cy=\"16\" r=\"2\"/><path d=\"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z\"/>",
  "Star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\"/>",
  "Sprout": "<path d=\"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3\"/><path d=\"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4\"/><path d=\"M5 21h14\"/>",
  "Repeat": "<path d=\"m17 2 4 4-4 4\"/><path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"/><path d=\"m7 22-4-4 4-4\"/><path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>",
  "ArrowUpRight": "<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>",
  "Package": "<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\"/><path d=\"M12 22V12\"/><polyline points=\"3.29 7 12 12 20.71 7\"/><path d=\"m7.5 4.27 9 5.15\"/>",
  "PackageOpen": "<path d=\"M12 22v-9\"/><path d=\"M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z\"/><path d=\"M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13\"/><path d=\"M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z\"/>",
  "CheckCheck": "<path d=\"M18 6 7 17l-5-5\"/><path d=\"m22 10-7.5 7.5L13 16\"/>",
  "CircleHelp": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><path d=\"M12 17h.01\"/>",
  "Menu": "<path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/>",
  "CalendarCheck": "<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"m9 16 2 2 4-4\"/>",
  "Clock3": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6h4\"/>",
  "Store": "<path d=\"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5\"/><path d=\"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244\"/><path d=\"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05\"/>",
  "UserRound": "<circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/>",
  "Smile": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M8 14s1.5 2 4 2 4-2 4-2\"/><line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\"/><line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\"/>",
  "Headphones": "<path d=\"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3\"/>",
  "Music": "<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>",
  "ClipboardCheck": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>",
  "Gamepad2": "<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\"/><line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\"/><line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\"/><line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\"/><path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\"/>",
  "Palette": "<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\"/><circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>",
  "Minus": "<path d=\"M5 12h14\"/>",
  "CloudSun": "<path d=\"M12 2v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"M20 12h2\"/><path d=\"m19.07 4.93-1.41 1.41\"/><path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\"/><path d=\"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z\"/>",
  "Backpack": "<path d=\"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"/><path d=\"M8 10h8\"/><path d=\"M8 18h8\"/><path d=\"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6\"/><path d=\"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2\"/>"
};
window.shapes.Mail='<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>'
window.shapes.Shirt='<path d="M8 3a4 4 0 0 0 8 0l6 3-2 6-3-1v10H7V11l-3 1-2-6Z"/>'

;
// A little 6/8 meadow waltz and the village's sound effects.
window.MeadowAudio = (() => {
  const step = 60 / 76 / 3
  const chords = {
    G:  [43, 55, 59, 62, 67], G6: [43, 59, 62, 64, 67],
    GB: [47, 55, 59, 62, 67], GD: [50, 55, 59, 62, 67],
    G7: [43, 55, 59, 62, 65], C:  [48, 55, 60, 64, 67],
    Cm: [48, 57, 60, 63, 67], D:  [50, 57, 62, 66, 69],
    DF: [42, 57, 62, 66, 69], D7: [50, 57, 60, 62, 66],
    Em: [40, 55, 59, 62, 64], Am: [45, 55, 60, 64, 69],
    Bm: [47, 57, 59, 62, 66], F:  [41, 57, 60, 64, 65]
  }

  // Chord, then the tune in eighth notes. A zero lets the previous note ring.
  const score = [
    ['G6', 71, 0, 74, 76, 0, 74], ['DF', 69, 0, 0, 0, 0, 66],
    ['Em', 67, 0, 71, 74, 0, 76], ['D', 74],
    ['C', 0, 72, 76, 79, 0, 76],  ['GB', 74, 0, 0, 71, 0, 67],
    ['Am', 69, 0, 72, 71, 0, 69], ['D7', 66, 0, 0, 0, 0, 69],
    ['G6', 71, 0, 74, 76, 0, 74], ['Bm', 78, 0, 0, 0, 74, 71],
    ['Em', 67, 0, 71, 74, 0, 76], ['DF', 69],
    ['C', 0, 72, 76, 79, 0, 76],  ['Cm', 75, 0, 0, 72, 0, 69],
    ['GD', 71, 0, 74, 67],         ['D7', 0, 0, 0, 0, 66, 69],
    ['Em', 71, 0, 0, 67],          ['Bm', 0, 66, 69, 74],
    ['C', 0, 0, 0, 72, 71, 69],   ['G', 67],
    ['Am', 72, 0, 0, 69],          ['Em', 0, 67, 71, 76],
    ['F', 0, 0, 0, 77, 76, 72],   ['D', 69, 0, 0, 0, 0, 74],
    ['C', 76, 0, 79, 76, 0, 72],  ['Bm', 74, 0, 0, 71, 0, 69],
    ['Em', 67, 0, 71, 74, 0, 76], ['G7', 77, 0, 0, 74],
    ['C', 76, 0, 72, 67, 0, 64],  ['D', 66, 0, 69, 74, 0, 69],
    ['G', 67],                     ['D7', 0, 0, 0, 0, 62, 69]
  ]

  const effects = {
    // pitches, spacing, decay, volume, pitch glide in semitones
    open:   [[67, 74], .067, .23, .070, 1],
    close:  [[71, 64], .064, .20, .055, -1],
    tap:    [[72], .01, .095, .063, -5],
    coin:   [[83, 88], .090, .40, .050],
    done:   [[72, 76, 79, 84], .105, .54, .069],
    buy:    [[74, 71, 79, 83], .085, .41, .064],
    talk:   [[67, 71, 69], .092, .13, .060, 3],
    day:    [[67, 71, 74, 79, 81, 86], .140, .72, .065],
    pickup: [[76, 83], .065, .28, .055, 2]
  }
  // Each voice has its own vowel harmonics and rhythm. Each syllable
  // specifies a MIDI pitch, bend in semitones, length and optional pause (ms).
  const voices = {
    mallow:  { tone:[.10,.05,.02], level:.030, phrase:[[67,1,120,52],[71,-2,165]] },
    miso:    { tone:[.54,.19,.09], level:.038, phrase:[[62,-1,176,42],[59,-4,144]] },
    sprig:   { tone:[.25,.45,.13], level:.034, phrase:[[62,3,92],[67,3,78],[71,5,72],[76,-6,132]] },
    pip:     { tone:[.48,.10,.16], level:.037, phrase:[[69,1,76],[69,1,76,28],[74,-1,80],[71,-2,86]] },
    biscuit: { tone:[.16,.08,.03], level:.029, phrase:[[74,2,80],[78,-2,93,25],[74,2,80],[78,3,108]] },
    poppy:   { tone:[.30,.17,.06], level:.032, phrase:[[67,3,95],[71,3,95],[76,-4,212]] },
    mochi:   { tone:[.09,.19,.04], level:.028, phrase:[[64,-1,120],[62,1,94,64],[59,2,138]] },
    fern:    { tone:[.18,.26,.08], level:.035, phrase:[[64,0,84],[66,0,84],[67,0,84,32],[71,4,114]] },
    sunny:   { tone:[.80,.44,.24], level:.038, phrase:[[69,-3,71],[69,-3,71],[74,3,83],[74,-4,128]] },
    hazel:   { tone:[.24,.28,.12], level:.042, phrase:[[55,1,124],[62,-1,100,20],[55,-1,157]] }
  }
  const timbres = {}
  let speaking
  let ctx, master, keys, strings, timer, pauseTimer, enabled = false
  let bar = 0, next = 0

  function init() {
    const Audio = window.AudioContext || window.webkitAudioContext
    if (!Audio) return
    ctx = new Audio()
    master = ctx.createGain()
    master.gain.value = 0
    master.connect(ctx.destination)
    const wave = harmonics => ctx.createPeriodicWave(new Float32Array(harmonics.length), new Float32Array(harmonics))
    keys = wave([0, 1, .19, .055, .035])
    strings = wave([0, 1, .31, .14, .07, .03, .02])
    for (const [id, voice] of Object.entries(voices)) timbres[id] = wave([0, 1, ...voice.tone])
    const echo = ctx.createDelay()
    const wet = ctx.createGain()
    echo.delayTime.value = 1.5 * step
    wet.gain.value = .105
    master.connect(echo).connect(wet).connect(ctx.destination)
  }

  function note(pitch, time, decay, volume, wave, glide = 0) {
    const osc = ctx.createOscillator()
    const env = ctx.createGain()
    const frequency = 440 * 2 ** ((pitch - 69) / 12)
    if (wave) osc.setPeriodicWave(wave)
    osc.frequency.setValueAtTime(frequency, time)
    if (glide) osc.frequency.exponentialRampToValueAtTime(frequency * 2 ** (glide / 12), time + decay * .5)
    env.gain.setValueAtTime(0, time)
    env.gain.linearRampToValueAtTime(volume, time + Math.min(.025, decay * .06))
    env.gain.exponentialRampToValueAtTime(.00001, time + decay)
    osc.connect(env).connect(master)
    osc.start(time)
    osc.stop(time + decay)
  }

  function hush() {
    if (!speaking) return
    const now = ctx.currentTime
    speaking.gain.gain.setTargetAtTime(0, now, .003)
    for (const osc of speaking.notes) osc.stop(now + .015)
    speaking = null
  }
  function speak(id) {
    if (!enabled || !ctx || document.hidden || !Object.hasOwn(voices, id)) return
    if (ctx.state !== 'running') ctx.resume().catch(() => {})
    hush()
    const { phrase, level } = voices[id]
    // Keep dialogue out of the music delay so a fast reply never echoes.
    const voice = speaking = { gain:ctx.createGain(), notes:[] }
    voice.gain.connect(ctx.destination)
    let time = ctx.currentTime + .009
    const hz = pitch => 440 * 2 ** ((pitch - 69) / 12)
    for (const [pitch, bend, length, pause = 6] of phrase) {
      const duration = length / 1000
      const osc = ctx.createOscillator()
      osc.setPeriodicWave(timbres[id])
      osc.frequency.setValueAtTime(hz(pitch - bend * .4), time)
      osc.frequency.exponentialRampToValueAtTime(hz(pitch), time + duration * .24)
      osc.frequency.exponentialRampToValueAtTime(hz(pitch + bend), time + duration * .78)
      const env = ctx.createGain()
      env.gain.setValueAtTime(0, time)
      env.gain.linearRampToValueAtTime(level, time + duration * .16)
      env.gain.linearRampToValueAtTime(level * .72, time + duration * .58)
      env.gain.exponentialRampToValueAtTime(.00001, time + duration)
      osc.connect(env).connect(voice.gain)
      osc.start(time)
      osc.stop(time + duration)
      voice.notes.push(osc)
      time += duration + pause / 1000
    }
    voice.notes.at(-1).onended = () => {
      voice.gain.disconnect()
      if (speaking === voice) speaking = null
    }
  }

  function schedule() {
    // Skip missed beats after a sleeping device wakes up.
    if (next < ctx.currentTime) next = ctx.currentTime + .03
    while (next < ctx.currentTime + .65) {
      const [symbol, ...tune] = score[bar]
      const chord = chords[symbol]
      const bridge = bar >= 16 && bar < 24
      note(chord[0], next, 1.78, .048, keys)
      const pattern = bridge ? [0, 2, 3, 4] : bar % 2 ? [0, 2, 4, 1, 3] : [0, 1, 3, 2, 4, 3]
      pattern.forEach((index, beat) => {
        if (index) note(chord[index], next + beat * step + .012, 1.14, beat === 3 ? .034 : .026, strings)
      })
      tune.forEach((pitch, beat) => {
        if (pitch) note(pitch, next + beat * step, tune[beat + 1] ? .71 : 1.55, beat % 3 ? .042 : .053, bridge ? strings : keys)
      })
      next += step * 6
      bar = (bar + 1) % score.length
    }
  }

  function sync() {
    clearTimeout(pauseTimer)
    clearInterval(timer)
    if (!ctx) return
    if (enabled && !document.hidden) {
      ctx.resume().catch(() => {})
      master.gain.setTargetAtTime(.8, ctx.currentTime, .016)
      schedule()
      timer = setInterval(schedule, 180)
    } else {
      hush()
      master.gain.setTargetAtTime(0, ctx.currentTime, .012)
      pauseTimer = setTimeout(() => ctx.suspend().catch(() => {}), 90)
    }
  }
  function setEnabled(value) {
    enabled = Boolean(value)
    if (enabled && !ctx) init()
    sync()
  }
  function play(name) {
    if (!enabled || !ctx || document.hidden || !Object.hasOwn(effects, name)) return
    if (ctx.state !== 'running') ctx.resume().catch(() => {})
    const [pitches, spacing, decay, volume, glide] = effects[name]
    const start = ctx.currentTime + .006
    pitches.forEach((pitch, i) => note(pitch, start + i * spacing, decay, volume, keys, glide))
  }
  document.addEventListener('visibilitychange', sync)
  return Object.freeze({ setEnabled, play, speak })
})();

;
// The order is also the order of the two sprite sheets.
// Each response has the player's words, the immediate reply, and a later memory.
function question(line,...choices){
 return {line,choices:choices.map(([label,reply,memory])=>({label,reply,memory}))}
}
window.villagers={
 mallow:{
  name:'Mallow',kind:'Alpaca',color:'#f9d7d6',accent:'#a94263',role:'Shy knitter',symbol:'Heart',
  scenes:[
   question('Um… I knitted a very long scarf for a very small friend. Biscuit keeps tripping over it. Could you help?',
    ['Make two little scarves','Oh! If I give him the other one for his teddy, they can match. Could you hold this end?','Biscuit tucked me in with the teddy’s scarf. It covered one ear. I slept beautifully.'],
    ['Turn it into a blanket','If I fold it here… yes! I’ll sew a pocket for his hooves. They get cold at night.','Biscuit asked if the blanket could have a pocket for me, too. I’m working on it.']),
   question('Pip offered me a shelf in his shop. I’ve never let a stranger see my stitches. What if they look too closely?',
    ['I’ll come with you','Could you? I can do the talking if you do the bit where we open the door.','I got through the shop door on my own today. I still looked over my shoulder for you.'],
    ['Leave a little note','Maybe… “Made slowly, with clean hooves.” Oh dear. Does that sound like me?','Someone wrote back on my little note! Just a heart. I’ve pinned it above my chair.'])
  ],
  small:['There’s room beside me. We can just listen to the needles if talking feels like a lot.','I found a pink petal in my wool. I think I’ll leave it there until spring.','I can tell which stitches I made when you were here. They’re a little looser.'],
  tasks:['When a row looks too long, I cover it with my hoof and do the first stitch.','You’ve made a start. Would it help if I sat with you for the next bit?','All finished? Here, put your feet up. I’ll get the soft blanket.']
 },
 miso:{
  name:'Miso',kind:'Calico cat',color:'#ffe0ac',accent:'#934721',role:'Nap critic',symbol:'Moon',
  scenes:[
   question('I review sleeping spots for the village paper. My editor wants a second opinion. Where should I conduct today’s research?',
    ['The sunny windowsill','Excellent light. Unobstructed view of lunch. One star deducted for the existence of windows.','That windowsill got four stars. I’ve been asked to test it again. A terrible burden.'],
    ['Pip’s empty delivery box','Crisp corners. Subtle notes of apple. Please close the lid on your way out.','Pip tried to recycle our award-winning box. There has been a strongly worded sit-in.']),
   question('Mochi wants to start a book club. I’ll attend on one condition. You may negotiate on my behalf.',
    ['Snacks at every meeting','Make it two snacks. One for the beginning and one for surviving the beginning.','The book club snacks were exquisite. Apparently there was a book.'],
    ['No assigned reading','Deal. I’ll bring a very thick novel. They make the best pillows.','Our book club has finished three novels this week. All quite supportive of the neck.'])
  ],
  small:['I see you made the bed. Charming. I’ve restored the dent.','Pip asked if I’d seen the milk. I reminded him I’m a critic, not a witness.','You may scratch behind my left ear. This offer expires the moment I enjoy it.'],
  tasks:['My professional advice? Start with whatever gets you back to the sofa fastest.','Progress. An ideal occasion for a small, ceremonial stretch.','Your list is empty. My afternoon is free. I believe you see where this is going.']
 },
 sprig:{
  name:'Sprig',kind:'Little dragon',color:'#c2eddc',accent:'#19765a',role:'Fearless rookie pilot',symbol:'Star',
  scenes:[
   question('Co-pilot! I’ve got wings, goggles and exactly one successful landing. Where are we flying first?',
    ['Over the bridge!','RIVER RUN! Keep your toes up. The fish still talk about my last flyby.','The fish gave our bridge run a ten! Or they were opening their mouths for crumbs. Ten it is.'],
    ['Loop the apple trees!','Bank left at the red apple! Wait. They’re ALL red. Improvise!','Remember our orchard loop? Pip found my goggles in the apple crate. He found two left socks, too.']),
   question('The flight school says I need a safer way to land. I have a sketch. The sketch is mostly arrows.',
    ['Try a haystack','Genius! Soft, tall and delicious if you’re Mallow. We’ll need a guard.','The haystack landing worked! Only problem is Mallow followed me home for the straw in my scales.'],
    ['Practice tiny hops','Flight number one, from THIS pebble to THAT pebble. Requesting clearance!','Made it across six pebbles without crashing. You’re getting a medal, co-pilot!'])
  ],
  small:['I can breathe fire for half a second. Long enough to toast one side of a marshmallow!','I named a cloud after you. It’s the fast one!','Sometimes my knees knock before takeoff. I tell everyone it’s the engine starting.'],
  tasks:['Pick a teeny mission first, co-pilot. We need a runway!','We have liftoff! Look how small that first task looks from up here!','Mission complete! Coming in for a high five. Brace yourself!']
 },
 pip:{
  name:'Pip',kind:'Red panda',color:'#ffd2b4',accent:'#9d4627',role:'Meticulous shopkeeper',symbol:'ShoppingBag',
  scenes:[
   question('Quick inventory check. Twelve apples, eleven price tags, one very persuasive duck. What shall I do with the spare apple?',
    ['Give Sunny a sample','Complimentary tasting, one customer. I’ll cut it in half so I can supervise the quality.','Sunny sent a thank-you note for that sample. I’ve filed it under Excellent Decisions.'],
    ['Make a display','A pyramid! Four, three, two, one… oh, good grief, hold the bottom row!','Our apple pyramid lasted seven whole minutes. New shop record.']),
   question('I’ve balanced the till twice. There’s an extra button in it. Pink, four holes. Do we accept buttons now?',
    ['Ask Mallow','Of course. She paid for thread yesterday. I’ll put it in a little envelope.','Mallow collected her button. My accounts balance and her cardigan closes. Splendid.'],
    ['Keep it for good luck','One lucky button, value unknown. At last, an excuse to use the gold ink.','The lucky button worked. I sold out of flowerpots! I’ve promoted it to assistant manager.'])
  ],
  small:['Opening time is whenever I’ve finished counting the peaches. Closing time depends on the peaches.','A little secret between us. I keep one shelf empty so a good idea has somewhere to go.','I found three ladybugs in the tulips. I’ve waived the usual delivery fee.'],
  tasks:['One task earns twenty coins. I’ve sharpened my pencil in anticipation.','I like the sound those coins make. Shall I put something nice in the window?','Every box ticked. Balanced to the last coin! An immaculate piece of bookkeeping.']
 },
 biscuit:{
  name:'Biscuit',kind:'Baby alpaca',color:'#ffe7a6',accent:'#92521e',role:'Little copycat',symbol:'Footprints',
  scenes:[
   question('You go step step. I go step step. What noise do we make on the bridge?',
    ['Clippity-clop!','Clippy cloppy CLOP! Oh. My back feet are still on clippy.','Clippy clop! All four feet did it that time! Did you hear?'],
    ['Tiptoe, very quietly','Shhh. I made my hooves whisper. Can the fish hear whispers?','I tiptoed past a fish. It tiptoed back. With its face.']),
   question('I found a teeny stone. It looks like a teeny me. What do we call it?',
    ['Crumb','Hi, Crumb! You can ride in my scarf. Don’t eat the scarf. I tried.','Crumb slept in my scarf. He stayed SO still. Best stone ever.'],
    ['Captain Pebble','Aye aye, Captain! Where to? …He’s thinking.','Captain Pebble says to follow you. I said I was doing that already!'])
  ],
  small:['I jumped in your footprint. Both of my feet fit!','Mallow says I’m growing. I looked down and the ground IS farther away.','You’re my best big friend. I said it quiet so little friends don’t get sad.'],
  tasks:['You pick a thing! I’ll pick the same thing!','You did one! I did a hop! Wanna see again?','All done all done ALL DONE! My tail is doing it too!']
 },
 poppy:{
  name:'Poppy',kind:'Bunny',color:'#ffd7de',accent:'#aa396c',role:'Theatrical florist',symbol:'Flower2',
  scenes:[
   question('Darling, a secret admirer ordered a bouquet for the village bench. The BENCH! What says “I adore your support”?',
    ['Tall, proud sunflowers','Glorious! A standing ovation for a piece of furniture that’s been sitting down its entire life.','The sunflowers got a round of applause! Well, the leaves rustled. I know applause when I hear it.'],
    ['A shy bunch of violets','Oh, how tender. I’ll tie them under the seat, where only the bench knows they’re there.','A violet took root beneath the bench. Our little love story has a second act!']),
   question('Curtain in five! I’ve cast a daisy as the moon in my play. Who gets the part of the sun?',
    ['Sunny, obviously','Of course! That entrance! That voice! We may have to ask her to rise a little later.','Sunny rose right on cue. So did the entire audience. She is LOUD.'],
    ['You should play it','Me? Oh, I couldn’t possibly… Is this side my good side? Quick, I need a golden cape!','I wore the golden cape you inspired. Even Miso stayed awake until sunset!'])
  ],
  small:['A single tulip on a windowsill. A whole romance in one glass of water.','I told Fern the roses were pining for rain. She gave me a chart of soil moisture. I kept it.','Sometimes I lock the flower shop and dance with the broom. It never steps on my toes.'],
  tasks:['Let’s give the smallest task the opening scene. Even a daisy deserves a spotlight.','Oh, the suspense! I’m saving the best flowers for your finale.','Bravo! Encore! Actually, no encore. Sit down and let me throw petals at you.']
 },
 mochi:{
  name:'Mochi',kind:'Tabby cat',color:'#eedcca',accent:'#795086',role:'Quiet mystery writer',symbol:'BookOpen',
  scenes:[
   question('Keep your voice down. Chapter one. A pie cools by an open window. A minute later, only the tin remains. Our first clue?',
    ['A trail of crumbs','Too obvious… unless the crumbs lead IN. Someone brought a second pie to the scene.','I followed your crumbs. Two pies, one tin. I think we’re dealing with twins.'],
    ['A perfectly clean spoon','Oh, that’s good. A thief in a hurry wouldn’t stop to wash up. Someone planned this.','That spotless spoon cracked the case. Pip is the only one here who polishes cutlery by size.']),
   question('I need a hiding place for a letter that nobody finds for fifty years. Somewhere ordinary. Any ideas?',
    ['Inside a library book','Page 212. That’s where I always abandon the village tax history. Perfect.','Someone borrowed the tax history. I had to change fifty years to twenty minutes. Much better pacing.'],
    ['Under a floorboard','One nail that shines a bit brighter than the others. That’s how the reader will know.','Hazel lent me a real floorboard so I could hear it creak. The letter scene is done.'])
  ],
  small:['I write best when everyone’s asleep. Even the punctuation gets quieter.','Miso read my draft. There’s a paw print on the last page. I think that means she finished it.','I put you in chapter four. You’re the only one the detective trusts.'],
  tasks:['An empty checkbox. A nearby pencil. I think we know how this chapter starts.','A few clues are falling into place. I won’t spoil the ending.','The last loose end, tied up. I’m going to sit here a little longer and enjoy that.']
 },
 fern:{
  name:'Fern',kind:'Triceratops',color:'#d3edd7',accent:'#397344',role:'Curious field scientist',symbol:'Sprout',
  scenes:[
   question('Observation 47. My fern leans toward the window. Does it like sunlight, or is it watching Sunny practice her dives? We need a test.',
    ['Turn the pot around','A controlled rotation! I’ll mark north with a dot. Could you stand very still and be south?','Our fern turned back toward the light. You were an exceptionally reliable south.'],
    ['Move Sunny to the shade','Excellent. One variable at a time. I’ll ask her to keep the splashes exactly the same size.','The fern ignored Sunny in the shade. A fascinating result. Sunny has requested a rematch.']),
   question('I counted six different bird calls by the bridge. The seventh sounded like my own sneeze. How should I record it?',
    ['An unknown species','Provisional name, the lesser spotted achoo. I’ll keep a page free for a sketch.','The lesser spotted achoo is a real bird! Well, a duck. Sunny learned to imitate me.'],
    ['Try sneezing back','Good idea. I have pollen, a stopwatch, and one thoroughly uncooperative nose.','I sneezed back. Three ducks answered. I may have accidentally joined their flock.'])
  ],
  small:['I named my plant Fern. My labels now read “Fern, in pot” and “Fern, holding pencil.”','A ladybug took 83 steps across my horn. I counted twice. She was remarkably patient.','I used to erase mistakes in my notebook. Now I circle them. That’s where the interesting bits start.'],
  tasks:['Shall we try a tiny experiment? Pick the easiest task and see how you feel afterward.','Your list has fewer empty circles than before. A measurable improvement!','Zero unfinished tasks. I checked twice. This calls for a very large gold star.']
 },
 sunny:{
  name:'Sunny',kind:'Duck',color:'#ffecb1',accent:'#96560f',role:'Competitive commentator',symbol:'Sun',
  scenes:[
   question('We’re LIVE from the bridge for the annual leaf race! In one corner, a sleek maple. In the other, a scrappy little oak. Who’s your pick?',
    ['Team Maple!','Maple takes the bend! A splash! A spin! Oh, that’s my foot. We’re going to need a replay!','Team Maple won by a stem! I’ve interviewed the champion. Very humble. Hardly a word.'],
    ['Go, little Oak!','Oak is LAST! But wait! A gust from the west! The crowd goes QUACK!','Your oak made the comeback of the season! I saved it in my scrapbook. It’s sticking out a bit.']),
   question('Ten seconds left in warm-ups! I need a signature dive for the pond finals. Give me a name and I’ll make up the rest!',
    ['The Pancake','Flat wings! Flat feet! Absolutely ENORMOUS splash! Somebody check on the judges!','The Pancake scored a perfect ten for splash and a zero for keeping the scorecards dry!'],
    ['The Feather Tornado','One spin! Two spins! Three… which way is the water?!','Nailed the Feather Tornado! My feet are still turning left at random!'])
  ],
  small:['And here comes our favorite walker! A strong start! Incredible balance! BOTH SHOES STILL ON!','Sprig beat me to the bridge by a nose. Next time we measure from the beak.','Sometimes I sit by the pond after everybody leaves. The ripples clap all the way to the bank.'],
  tasks:['On your marks… get set… pick whichever feels good! You set the pace, champ!','Look at that form! A box ticked clean through the middle!','AND THAT’S THE FINISH! The crowd is on its feet! I am the crowd!']
 },
 hazel:{
  name:'Hazel',kind:'Alpaca',color:'#ffd6b5',accent:'#855232',role:'Practical carpenter',symbol:'House',
  scenes:[
   question('I’ve got one cedar offcut left from your cottage. Too nice to burn. What shall we make for the lane?',
    ['A seat for tired feet','Good. I’ll round the corners. Sit down a minute so I can measure where your knees bend.','The little cedar seat fits you just right. I caught Miso trying to order six more.'],
    ['A little birdhouse','Fine choice. Pass the short nails. No one wants a sharp point in their front room.','Two wrens inspected our birdhouse this morning. Picky tenants. They’re bringing their own moss.']),
   question('Hear that squeak on the bridge? Third plank from the left. I’ve got oil and a spare hinge. What’s your verdict?',
    ['Fix it before supper','Right. Hold the lantern steady. There. Hear that? Exactly.','Bridge is still quiet. Now I can hear the frogs again. Thanks for holding the light.'],
    ['Keep the squeak','I was hoping you’d say that. It’s how I know Biscuit’s on his way home.','That squeaky plank played a whole tune this morning. Biscuit was practicing his hops.'])
  ],
  small:['Measure twice. Then check which end of the ruler you started from. Learned that one the expensive way.','I built the bench on the lane a bit too wide. Figured somebody might want company.','I keep my first crooked stool in the workshop. Still holds a cup of tea just fine.'],
  tasks:['You don’t have to build the whole house today. Pick up one tool.','That’s good work. Put the kettle on before you start the next bit.','Tools down. You’ve done enough for today. I mean it.']
 }
}
window.catalog = {
  tulips: {name: 'Tulip planter', price: 60},
  bench: {name: 'Garden bench', price: 100},
  mushroom: {name: 'Fairy cottage', price: 140},
  birdhouse: {name: 'Birdhouse', price: 80},
  lantern: {name: 'Garden lamp', price: 120},
  fountain: {name: 'Fountain', price: 200}
}

;
// The clock and all routine schedules use the player's local calendar.
window.GameSave = (() => {
  const account = window.coveAccount
  const key = 'meadow.save.v1'
  const periods = ['Morning', 'Afternoon', 'Evening']
  const everyDay = [0, 1, 2, 3, 4, 5, 6]
  const examples = ['Drink water', 'Make the bed', 'Take a walk', 'Tidy up', 'Brush teeth', 'Read a book']
  let persistent = true

  function localDate(now) {
    const pad = n => String(n).padStart(2, '0')
    return [now.getFullYear(), pad(now.getMonth() + 1), pad(now.getDate())].join('-')
  }

  function routine(id, title, period, days) {
    if (typeof title !== 'string' || !title.trim() || !periods.includes(period) || !Array.isArray(days)) return null
    const schedule = everyDay.filter(d => days.includes(d))
    return schedule.length ? { id, title: title.trim(), period, days: schedule } : null
  }

  function validId(id) {
    return typeof id === 'string' && /^[a-zA-Z0-9_.-]{1,128}$/.test(id)
  }

  function validDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
    const [y,m,d] = value.split('-').map(Number)
    const leap = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)
    return d >= 1 && d <= [0,31,leap ? 29 : 28,31,30,31,30,31,31,30,31,30,31][m]
  }

  // Copy only the fields the journal needs. Never persist message bodies.
  function suggestion(item) {
    if (!item || !validId(item.id) || !['gmail','calendar'].includes(item.source) ||
      !validDate(item.date)) return null
    const task = routine(item.id, item.title, item.period, everyDay)
    if (!task || task.title.length > 180) return null
    if (item.time != null) {
      if (typeof item.time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(item.time)) return null
      task.time = item.time
    }
    return { ...task, source:item.source, date:item.date }
  }

  function read() {
    const fresh = {
      date: localDate(new Date()), coins: 100, name: '', sound: false,
      tasks: examples.map((title, i) => routine('t' + i, title, periods[Math.floor(i / 2)], everyDay)),
      done: [], earned: [], claimed: false, friendship: {}, talked: [],
      owned: [], placed: {}
    }
    try {
      const data = JSON.parse(account ? account.snapshot : window.localStorage.getItem(key))
      if (!data || !Object.keys(fresh).every(k => data[k] != null &&
        typeof data[k] === typeof fresh[k] && Array.isArray(data[k]) === Array.isArray(fresh[k]))) return fresh
      if (!data.tasks.every(t => typeof t.id === 'string' && routine(t.id, t.title, t.period, t.days))) return fresh
      return data
    } catch {
      // Local files and private browsing can restrict storage. Play in memory.
      return fresh
    }
  }
  const state = read()
  // Older saves have no suggestion history. Preserve their routines and rewards.
  const history = ids => Array.isArray(ids) ? ids.filter(validId) : []
  state.imported = [...new Set([...history(state.imported), ...state.tasks.filter(t => t.source).map(t => t.id)])]
  state.dismissed = [...new Set(history(state.dismissed))].filter(id => !state.imported.includes(id))

  // Work is cumulative. Only the price of the step being built is spent.
  // Keep these fields outside read()'s required keys for existing villages.
  const stages = [
    { days: 1, planks: 2, hearts: 1, price: 40 },
    { days: 3, planks: 8, hearts: 3, price: 100 },
    { days: 6, planks: 18, hearts: 6, price: 180 }
  ]
  const goal = stages[stages.length - 1]
  const house = state.house ??= {
    phase:0, wall:0, roof:0, owned:['bed','rug','plant','plush'], inside:{}, spot:9
  }
  function newProject(phase) {
    const previous = stages[phase - 1]
    return {
      phase, wall:house.wall, roof:house.roof, stamps:[],
      days:previous?.days ?? 0, planks:previous?.planks ?? 0, hearts:previous?.hearts ?? 0
    }
  }
  function contribute(planks, hearts) {
    const p = house.project
    if (!p) return
    if (planks && p.days < goal.days && !p.stamps.includes(state.date)) {
      p.stamps.push(state.date)
      p.days++
    }
    p.planks = Math.min(goal.planks, p.planks + planks)
    p.hearts = Math.min(goal.hearts, p.hearts + hearts)
  }
  if (house.phase < 3 && !house.project) {
    // Credit the old village's existing work once, even if the last session
    // ended before midnight and the daily counters are about to roll over.
    house.project = newProject(house.phase)
    contribute(state.earned.length + (state.claimed ? 2 : 0), state.talked.length)
  }
  function startRenovation() {
    checkDay()
    if (house.phase !== 3 || house.project || house.owned.includes('wardrobe')) return false
    house.project = newProject(0)
    contribute(state.earned.length + (state.claimed ? 2 : 0), state.talked.length)
    write()
    return true
  }
  function readyToBuild() {
    const p = house.project, step = stages[p?.phase]
    return !!step && state.coins >= step.price && p.days >= step.days &&
      p.planks >= step.planks && p.hearts >= step.hearts
  }
  const validFinish = n => Number.isInteger(n) && n >= 0 && n <= 2
  function construct(phase, wall, roof) {
    checkDay()
    if (!validFinish(wall) || !validFinish(roof)) return false
    if (phase === 3 && house.phase === 3) {
      Object.assign(house, {wall, roof})
      write()
      return true
    }
    const p = house.project
    if (!p || phase !== p.phase || !readyToBuild()) return false
    state.coins -= stages[phase].price
    if (phase === 1) p.wall = wall
    if (phase === 2) p.roof = roof
    p.phase++
    // A renovation leaves the original room and its contents usable until
    // the new roof is ready. Never replace a player's own arrangement.
    const renovation = house.phase === 3
    if (!renovation || p.phase === 3) {
      Object.assign(house, {phase:p.phase, wall:p.wall, roof:p.roof})
    }
    if (p.phase === 3) {
      if (renovation) {
        if (!house.owned.includes('wardrobe')) house.owned.push('wardrobe')
      } else if (!house.planned && !Object.keys(house.inside).length) {
        house.inside = {bed:0, plush:2, plant:3, rug:5}
      }
      delete house.project
    }
    write()
    return true
  }

  function write() {
    try {
      if (account) account.save(JSON.stringify(state))
      else window.localStorage.setItem(key, JSON.stringify(state))
      persistent = true
    } catch {
      persistent = false
    }
  }

  function rollover(now) {
    const date = localDate(now)
    if (date === state.date) return false
    // Keep the IDs after expiring completed mail and past events so a stale feed
    // can't bring them back. Allow checks to be undone until midnight.
    state.tasks = state.tasks.filter(t => t.source === 'calendar' ? t.date >= date :
      t.source !== 'gmail' || !state.done.includes(t.id))
    Object.assign(state, { date, done: [], earned: [], claimed: false, talked: [] })
    return true
  }
  function save() {
    rollover(new Date())
    write()
    return persistent
  }
  function checkDay(now = new Date()) {
    if (!rollover(now)) return false
    write()
    return true
  }
  function today() {
    const now = new Date()
    checkDay(now)
    return state.tasks.filter(t => t.source === 'calendar' ? t.date === state.date :
      t.source === 'gmail' ? t.date <= state.date : t.days.includes(now.getDay()))
  }

  function accept(item) {
    checkDay()
    const task = suggestion(item)
    if (!task || (task.source === 'calendar' && task.date < state.date) ||
      state.imported.includes(task.id) || state.dismissed.includes(task.id) ||
      state.tasks.some(t => t.id === task.id)) return false
    state.imported.push(task.id)
    state.tasks.push(task)
    write()
    return true
  }
  function dismiss(id) {
    checkDay()
    if (!validId(id) || state.imported.includes(id) || state.dismissed.includes(id) ||
      state.tasks.some(t => t.id === id)) return false
    state.dismissed.push(id)
    write()
    return true
  }
  function restore(id) {
    checkDay()
    if (!validId(id) || !state.dismissed.includes(id)) return false
    state.dismissed = state.dismissed.filter(t => t !== id)
    write()
    return true
  }

  function add(title, period, days = everyDay) {
    checkDay()
    const id = 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
    const task = routine(id, title, period, days)
    if (!task) return false
    state.tasks.push(task)
    write()
    return id
  }
  function edit(id, title, period, days) {
    checkDay()
    const task = state.tasks.find(t => t.id === id)
    if (!task) return false
    const changes = task.source ? suggestion({...task, title, period}) : routine(id, title, period, days ?? task.days)
    if (!changes) return false
    Object.assign(task, changes)
    write()
    return true
  }
  function remove(id) {
    checkDay()
    const index = state.tasks.findIndex(t => t.id === id)
    if (index < 0) return false
    const [removed] = state.tasks.splice(index, 1)
    state.done = state.done.filter(t => t !== id)
    if (removed.source) {
      state.imported = state.imported.filter(t => t !== id)
      state.dismissed.push(id)
      // Keep today's payout record in case this suggestion is restored.
    } else state.earned = state.earned.filter(t => t !== id)
    write()
    return true
  }

  function toggle(id) {
    if (!today().some(t => t.id === id)) return 0
    let reward = 0
    if (state.done.includes(id)) {
      state.done = state.done.filter(t => t !== id)
    } else {
      state.done.push(id)
      // Undoing a check leaves earned coins and the reward record intact.
      if (!state.earned.includes(id)) {
        state.earned.push(id)
        reward = 20
        state.coins += reward
        contribute(1, 0)
      }
    }
    write()
    return reward
  }
  function claim() {
    const tasks = today()
    if (!tasks.length || state.claimed || !tasks.every(t => state.done.includes(t.id))) return false
    state.claimed = true
    state.biscuit = true
    state.coins += 50
    contribute(2, 0)
    write()
    return true
  }
  function talk(id) {
    checkDay()
    if (state.talked.includes(id)) return false
    state.talked.push(id)
    state.friendship[id] = (state.friendship[id] || 0) + 1
    contribute(0, 1)
    write()
    return true
  }
  function buy(id, price) {
    checkDay()
    if (!Number.isSafeInteger(price) || price < 0 || price > state.coins || state.owned.includes(id)) return false
    state.coins -= price
    state.owned.push(id)
    write()
    return true
  }
  function place(id, x, y) {
    checkDay()
    if (!state.owned.includes(id) || !Number.isFinite(x) || !Number.isFinite(y)) return false
    state.placed[id] = { x, y }
    write()
    return true
  }
  function store(id) {
    checkDay()
    if (!Object.hasOwn(state.placed, id)) return false
    delete state.placed[id]
    write()
    return true
  }

  save()
  return {
    state, get persistent() { return persistent },
    save, checkDay, today, add, edit, remove, toggle, claim, talk, buy, place, store,
    accept, dismiss, restore, stages, readyToBuild, construct, startRenovation
  }
})()

;
// Only the private preview loads the suggestion feed. The game has no account credentials.
const taskInbox=(()=>{
 const online=false
 const zone='America/Los_Angeles'
 const fmt=new Intl.DateTimeFormat('en-US',{timeZone:zone,month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})
 const dayLabel=new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric'})
 let items=[], updated=0, busy=false, failed=false, skipped=false
 function visible(item){
  return item.source==='gmail'||item.date>=state.date
 }
 function pending(){return items.filter(x=>visible(x)&&!state.dismissed.includes(x.id)&&!state.imported.includes(x.id))}
 function sourceLabel(x){
  if(x.source==='gmail')return 'Gmail'
  let d=x.date===state.date?'Today':dayLabel.format(new Date(x.date+'T12:00:00'))
  if(!x.time)return d+' · All day'
  const [h,m]=x.time.split(':')
  return d+' · '+(+h%12||12)+':'+m+(+h<12?' AM':' PM')+' PT'
 }
 function safeLink(x){
  const link=items.find(t=>t.id===x.id)?.link
  if(typeof link!=='string')return ''
  const ok=x.source==='gmail'?/^https:\/\/mail\.google\.com\/mail\/#all\/[0-9a-fA-F]{10,32}$/:/^https:\/\/calendar\.google\.com\/calendar\/event\?eid=[a-zA-Z0-9_=%-]+$/
  if(!ok.test(link))return ''
  return '<a class="sourceLink" href="'+esc(link)+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Open '+(x.source==='gmail'?'Gmail':'Calendar')+icon('ArrowUpRight',15)+'</a>'
 }
 function info(x){
  const email=x.source==='gmail'
  return '<div class="tile stack connected"><span class="meta">'+icon(email?'Mail':'CalendarDays',17)+esc(sourceLabel(x))+'</span><p class="sub">'+
   (email?'This stays on your list until you check it off.':'This task appears only on the event date.')+
   ' Changes here only affect your game.</p>'+safeLink(x)+'</div>'
 }
 function inboxButton(){
  if(!online)return ''
  const n=pending().length
  return btn('tab:inbox',icon('Mail',21)+(n?'<span class="mailCount">'+n+'</span>':''),'round mailbox','Task inbox, '+n+' suggestions')
 }
 function tabs(today,tasks){
  const n=pending().length
  return '<div class="tabs journalTabs">'+btn('tab:today','Today'+(today?' · '+count(tasks)+'/'+tasks.length:''),today?'on':'')+
   btn('tab:routines','Routines',tab==='routines'?'on':'')+
   (online?btn('tab:inbox','Inbox'+(n?' ('+n+')':''),tab==='inbox'?'on':''):'')+'</div>'
 }
 function card(item,mode){
  const mail=item.source==='gmail',title=esc(item.title)
  let label=mail?'Gmail request':sourceLabel(item)
  if(item.pending)label+=' · Invited'
  let actions=mode==='added'?btn('edit:'+item.id,'Edit','action light','Edit '+item.title)
    :mode==='skipped'?btn('restore:'+item.id,'Restore','action light','Restore '+item.title)
    :btn('skip:'+item.id,'Skip','skip link','Skip '+item.title)+btn('accept:'+item.id,icon('Plus',15)+' Add','action','Add '+item.title)
  return '<article class="inboxCard '+(mail?'email':'event')+'"><div class="meta">'+icon(mail?'Mail':'CalendarDays',16)+esc(label)+'</div><b>'+title+'</b><div class="row mailActions"><div class="grow">'+safeLink(item)+'</div>'+actions+'</div></article>'
 }
 function contents(){
  const available=pending()
  const dismissed=items.filter(x=>visible(x)&&state.dismissed.includes(x.id))
  const accepted=state.tasks.filter(x=>x.source)
  const stale=updated&&Date.now()-updated>36*3600000
  let status=updated?'Updated '+fmt.format(new Date(updated))+' PT':''
  if(busy)status='Loading suggestions…'
  else if(failed)status=updated?'Couldn’t reload. '+status:'Couldn’t load your suggestions.'
  else if(stale)status='Last update '+fmt.format(new Date(updated))+' PT'
  let out='<div class="mailIntro"><h3>Gmail &amp; Google Calendar</h3><p class="sub">Checked around 8 AM Pacific. Add only the tasks you want in your journal.</p>'+
   '<div class="row"><span class="sub grow">'+esc(status)+'</span>'+btn('reload',icon('RotateCcw',15)+' Reload','link','Reload saved suggestions')+'</div></div>'
  if(!available.length&&!busy&&!failed)out+='<div class="row tile"><span>'+icon('CheckCheck')+'</span><p class="sub">No new suggestions right now.</p></div>'
  out+=available.map(x=>card(x,'new')).join('')
  if(accepted.length)out+='<h3 class="mailHeading">Added to your journal</h3>'+accepted.map(x=>card(x,'added')).join('')
  if(dismissed.length)out+=btn('skipped',(skipped?'Hide':'Show')+' skipped ('+dismissed.length+')','link mailHeading')+(skipped?dismissed.map(x=>card(x,'skipped')).join(''):'')
  out+='<p class="sub mailHeading">Read-only suggestions from the past week of mail and today’s and tomorrow’s primary calendar. Checking off a task won’t send a reply or RSVP.</p>'
  return out
 }
 function refresh(){
  hud()
  if(view==='tasks')journal(true)
 }
 async function reload(force=false){
  if(!online||busy)return
  busy=true
  if(force)refresh()
  try{
   const res=await fetch('disabled',{cache:'no-store',mode:'same-origin',signal:AbortSignal.timeout(12000)})
   if(!res.ok)throw Error()
   const data=await res.json()
   if(!data||!Array.isArray(data.items)||!Number.isFinite(Date.parse(data.updated)))throw Error()
   const next=data.items.filter(x=>x&&typeof x.id==='string'&&/^(calendar|gmail)-[a-f0-9]{24}$/.test(x.id)&&
    typeof x.title==='string'&&x.title.trim()&&['gmail','calendar'].includes(x.source)&&periods.includes(x.period)&&
    typeof x.date==='string'&&/^\d{4}-\d\d-\d\d$/.test(x.date)&&Number.isFinite(Date.parse(x.date))&&
    (!x.time||/^([01]\d|2[0-3]):[0-5]\d$/.test(x.time)))
   items=next;updated=Date.parse(data.updated);failed=false
  }catch{failed=true}
  finally{busy=false;refresh()}
 }
 function act(action,id){
  if(action==='reload'){reload(true);return}
  if(action==='skipped'){skipped=!skipped;journal(true);return}
  const item=items.find(x=>x.id===id)
  if(!item)return
  if(action==='accept'&&G.accept(item)){
   audio.play('pickup')
   flash(item.date>state.date?'Added for '+sourceLabel(item):'Added to today’s tasks!')
  }else if(action==='skip'){
   G.dismiss(id);audio.play('tap')
  }else if(action==='restore'){
   G.restore(id);audio.play('tap')
  }
  refresh()
 }
 function start(){
  if(!online)return
  reload()
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)reload()})
  setInterval(()=>{if(!document.hidden)reload()},5*60*1000)
 }
 return {start,tabs,contents,act,info,sourceLabel,inboxButton}
})()

;
// A drag from the playfield moves the pad under the player's thumb. A short tap
// remains a normal destination, building or conversation click.
function makeSteering(startSteering,disabled){
 const stage=$('#village'),pad=$('#stick'),thumb=$('#thumb')
 const input={x:0,y:0,power:0,reset}
 let drag=null,ignoreClick=false
 function reset(){
  if(!drag)return
  const {owner,id,active}=drag
  drag=null
  if(active)ignoreClick=true
  input.x=input.y=input.power=0
  if(owner.hasPointerCapture(id))owner.releasePointerCapture(id)
  pad.classList.remove('steering','floating')
  pad.removeAttribute('style')
  thumb.style.transform=''
 }
 function steer(e){
  if(!drag||drag.id!==e.pointerId)return
  if(disabled())return reset()
  let x=e.clientX-drag.x,y=e.clientY-drag.y
  const d=Math.hypot(x,y)
  if(!drag.active){
   if(d<10&&!drag.fixed)return
   startSteering()
   drag.active=true
   pad.classList.add('steering')
   if(!drag.fixed)pad.classList.add('floating')
  }
  const radius=drag.radius
  const factor=d?Math.min(1,radius/d):1
  if(!drag.fixed){
   // Slide the floating origin when dragging well past the ring. Reversing
   // direction needs only a short motion, even after a long swipe.
   if(d>radius*1.65){
    drag.x+=x*(1-radius*1.65/d)
    drag.y+=y*(1-radius*1.65/d)
   }
   pad.style.left=drag.x+'px';pad.style.top=drag.y+'px'
  }
  thumb.style.transform='translate('+x*factor+'px,'+y*factor+'px)'
  const dead=5
  input.power=Math.min(1,Math.max(0,(d-dead)/(radius-dead)))
  input.x=Math.abs(x)<d*.19?0:x/(d||1)
  input.y=Math.abs(y)<d*.19?0:y/(d||1)
 }
 stage.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||drag)return
  ignoreClick=false
  if(disabled())return
  const fixed=!!e.target.closest('#stick')
  const owner=fixed?pad:e.target.closest('#world,.target')
  if(!owner||(!fixed&&e.pointerType==='mouse'))return
  const rect=pad.getBoundingClientRect()
  drag={id:e.pointerId,owner,fixed,active:false,radius:(rect.width||104)*.31,
   x:fixed?rect.left+rect.width/2:e.clientX,y:fixed?rect.top+rect.height/2:e.clientY}
  owner.setPointerCapture(e.pointerId)
  if(fixed){e.preventDefault();steer(e)}
 })
 stage.addEventListener('pointermove',steer)
 for(const type of ['pointerup','pointercancel','lostpointercapture']){
  stage.addEventListener(type,e=>{if(drag?.id===e.pointerId)reset()})
 }
 stage.addEventListener('click',e=>{
  if(ignoreClick&&e.detail&&e.target.closest('#world,.target,#stick')){
   e.preventDefault();e.stopImmediatePropagation();ignoreClick=false
  }
 },true)
 stage.addEventListener('contextmenu',e=>{if(e.target.closest('#world,.target,#stick'))e.preventDefault()})
 return input
}

const mapArt=`<svg viewBox="0 0 64 64" aria-hidden="true">
 <path d="m5 17 18-6 18 6 17-5 4 39-19 6-21-6-19 6Z" fill="#c99459" stroke="#ac713e" stroke-width="3" stroke-linejoin="round"/>
 <path d="m5 14 18-6 18 6 17-5 4 39-19 6-21-6-19 6Z" fill="#fef4cc" stroke="#fff4d1" stroke-width="3" stroke-linejoin="round"/>
 <path d="M7 16 23 11l-1 35-16 5Z" fill="#9ed773"/><path d="m23 11 18 5 2 35-21-5Z" fill="#74bd7e"/><path d="m41 16 15-4 3 34-16 5Z" fill="#b8df7a"/>
 <path d="M6 29q10-4 15 1t12 2q9-7 11 5t14 1" stroke="#63cbea" stroke-width="6" fill="none"/>
 <path d="m11 45 17-5 5-15 15-6" stroke="#fff7ba" stroke-width="4" fill="none" stroke-dasharray="3 3"/>
 <path d="M35 35S22 22 22 14a13 13 0 1 1 26 0q0 8-13 21Z" fill="#e84b54" stroke="#bd5751" stroke-width="1.5"/><circle cx="35" cy="13" r="9" fill="#ff7774"/><circle cx="35" cy="14" r="5.5" fill="#fff5dc"/></svg>`
// The player's plot sits between Poppy and Hazel. Each roof, doorway,
// route and room shares one address along Blossom Lane.
const laneHouses=['poppy',null,'hazel','mallow','biscuit','miso','mochi','fern','pip','sunny','sprig']
 .map((id,n)=>({id,key:id?'home_'+id:'house',x:(n-1)*6.35,frame:Object.keys(villagers).indexOf(id)}))
const laneMap={left:-10.8,width:72,depth:13.42,top:-7.04}
const stops={
 plaza:['Village square',0,2.07,'Flower2'],boutique:['Wardrobe',-4.4,-1,'Shirt'],
 shop:['Pip’s shop',4.14,-1.92,'Store'],bridge:['Bridge',9.65,2,'Footprints'],
 grove:['Apple grove',0,-6.35,'Sprout'],garden:['Garden',-2.95,9.6,'Flower2'],
 lane:['Blossom Lane',0,2,'Flower2'],
 ...Object.fromEntries(laneHouses.map(({id,key,x})=>[key,[id?villagers[id].name+'’s home':'My home',x,-1.05,'House']]))
}
function mapTabs(current){
 return '<div class="tabs mapTabs">'+[['square','Square'],['lane','Blossom Lane'],['homes','Homes']].map(([id,title])=>
  btn('region:'+id,title,current===id?'on':'',title,'aria-pressed="'+(current===id)+'"')).join('')+'</div>'
}
function cottageMap(){
 const cards=laneHouses.filter(p=>p.id).sort((a,b)=>Number(!!playfield.location(b.id).other)-Number(!!playfield.location(a.id).other)).map(({id,key,frame})=>{
  const v=villagers[id],locked=id==='biscuit'&&!state.biscuit
  const name=roomDefs[key].name,here=indoors?.id===key
  const {place,other,owner,withYou}=playfield.location(id)
  const note=locked?'First daily gift':other?'With '+villagers[other].name:withYou?'With you':owner===id?'At home':owner?'At '+villagers[owner].name+'’s':place
  const art='<span class="houseSketch" style="background-position:'+(frame%4*100/3)+'% '+Math.floor(frame/4)*50+'%"></span>'
  return btn('visitCottage:'+key,art+portrait(id)+(other?portrait(other):'')+'<b>'+v.name+'</b><small>'+esc(note)+'</small>',
   'cottageCard'+(here?' here':''),v.name+' · '+(locked?'Claim your first daily gift':'Visit '+name+' · '+note),
   'style="--tint:'+v.color+';--ink:'+v.accent+'"'+(locked?' disabled':''))
 }).join('')
 page('map',mapArt+'Village map',mapTabs('homes')+'<p class="mapNote sub">Two faces mean friends are together. Tap a cottage to step inside.</p><div class="cottageList">'+cards+'</div>')
}
function villageMap(lane=playfield.inLane()){
 const ids=lane?['house','lane']:['plaza','boutique','shop','bridge','grove','garden']
 const here=playfield.inLane()===lane
 const links=ids.map(id=>btn('travel:'+id,icon(stops[id][3],19)+' '+stops[id][0],'waypoint')).join('')
 const regions=mapTabs(lane?'lane':'square')
 const map='<div id="mapView"'+(lane?' class="laneMap" tabindex="0" aria-label="Blossom Lane. Scroll to see all cottages."':'')+'><canvas width="'+(lane?3240:1000)+'" height="'+(lane?604:610)+'"></canvas></div>'
 const arrows=lane?'<div class="laneArrows">'+btn('pan:back',icon('ArrowLeft',18),'round','Earlier cottages')+'<span class="sub">Explore the lane</span>'+btn('pan:next',icon('ArrowRight',18),'round','More cottages')+'</div>':''
 const shortcuts=lane?btn('region:homes',icon('House',20)+' Visit a neighbor','waypoint browseHomes'):''
 page('map',mapArt+'Village map',regions+'<div class="mapLayout"><div>'+map+arrows+'<p class="mapNote sub">'+(here?'<i></i>You are here · ':'')+'Tap a spot to walk there</p></div><div class="stops">'+links+shortcuts+'</div></div>',btn('travel:'+(lane?'plaza':'lane'),(lane?'Go to village square':'Go to Blossom Lane')+icon('ArrowRight',17),'action light'))
 const canvas=$('#mapView canvas'),view=canvas.parentElement
 const location=playfield.paintMap(canvas,lane)
 if(lane){
  view.scrollLeft=location*canvas.clientWidth-view.clientWidth/2
  const limits=()=>{
   $('[data-do="pan:back"]').disabled=view.scrollLeft<=1
   $('[data-do="pan:next"]').disabled=view.scrollLeft+view.clientWidth>=view.scrollWidth-1
  }
  view.onscroll=limits;limits()
 }
 canvas.onclick=e=>{
  const rect=canvas.getBoundingClientRect()
  const x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height
  closePanel();playfield.navigate(lane,x,y)
 }
}

;
// These IDs also identify the rig for each wardrobe and gameplay view.
const pocketPoses = (()=>{
 const looks=[
  {name:'Daisy',body:0,style:8,cut:7,skin:6,hair:0,outfit:2},
  {name:'Coco',body:0,style:9,cut:8,skin:7,hair:0,outfit:5},
  {name:'Kit',body:1,style:10,cut:9,skin:6,hair:0,outfit:0}
 ].map(p=>({...p,tall:false,hat:1}))
 return {looks}
})()

;
window.Avatar = (() => {
  const swatches = entries => entries.map(([name, color]) => ({name, color}))
  const choices = {
    skin: swatches([
      ['Peach', '#ffc698'], ['Porcelain', '#ffe0ca'], ['Honey', '#e9a36c'],
      ['Amber', '#c77e50'], ['Chestnut', '#9c5a39'], ['Cocoa', '#713e31'],
      ['Apricot', '#ffb16b'], ['Caramel', '#db8545']
    ]),
    hair: swatches([
      ['Hazelnut', '#743b2b'], ['Espresso', '#30232d'], ['Copper', '#cd5732'],
      ['Golden', '#edb653'], ['Rose', '#ec809d'], ['Lilac', '#a182cf']
    ]),
    outfit: swatches([
      ['Coral', '#ff6e61'], ['Mint', '#42c69a'], ['Sky', '#58b7ee'],
      ['Iris', '#af8df3'], ['Berry', '#ed4c8d'], ['Marigold', '#ffc433']
    ]),
    hat: swatches([
      ['Straw hat', '#ffcf67'], ['Daisy clip', '#fffae6'], ['Pom beanie', '#ff6e61']
    ])
  }
  const overalls = ['#4d80b9', '#7c563b', '#356193', '#55548f', '#844669', '#497f64']
  function image(path) {
    const im = new Image()
    im.src = typeof packed === 'undefined' ? path+(/walk[0-9]+(left)?(_masks)?[.]webp$/.test(path)?'?v=13':/(suit8|pocketwear)(_masks)?[.]webp$/.test(path)?'?v=12':'') : packed[path]
    return im.decode().then(() => im)
  }

  function channels(color){
    return [1,3,5].map(i=>parseInt(color.slice(i,i+2),16))
  }

  function palette(base, color) {
    const target=channels(color)
    return {target,delta:channels(base).map((n,k)=>target[k]-n),changed:base!==color}
  }

  // Use the light and shadow of the yarn, without carrying the original
  // coral's hue or clipped red channel into a blue or purple garment.
  function dye(base, material, light, share, k) {
    if (!share || !material.changed) return 0
    const target=material.target[k]
    const shade=target*Math.pow(Math.min(light,1),.82)+(255-target)*Math.min(.55, Math.max(0,light-1)*1.4)
    // At a border with another material retain the photographed mixture.
    const solid=Math.min(1, Math.max(0, (share-.54)/.42))
    return share*((shade-base)*solid + (1-solid)*light*material.delta[k])
  }

  const animations = new Map()
  let portraits, loading, previous
  const valid=(i,n,alt=0)=>Number.isInteger(i)&&i>=0&&i<n?i:alt
  function parts(look={}){
    const body=valid(look.body,2), cut=valid(look.cut,10)
    const style=pocketPoses.looks.some(p=>p.style===look.style)?look.style:(body?10:8)
    return {style,suit:cut?cut+1:body,hat:valid(look.hat,3),
        skin:valid(look.skin,choices.skin.length),hair:valid(look.hair,6),outfit:valid(look.outfit,6)}
  }
  const pair=base=>Promise.all(['','_masks'].map(s=>image('assets/'+base+s+'.webp')))
  // Keep a small number of decoded animation sheets on phones. A fitting
  // uses only the portrait sheets, so trying on a garment downloads nothing.
  async function animation(key){
    if(animations.has(key)){
      const item=animations.get(key)
      animations.delete(key);animations.set(key,item)
      return item
    }
    const entry=pair(key)
    animations.set(key,entry)
    if(animations.size>6)animations.delete(animations.keys().next().value)
    try{return await entry}catch(e){
      if(animations.get(key)===entry)animations.delete(key)
      throw e
    }
  }
  function canvas(w,h){
    const out=document.createElement('canvas')
    out.width=w;out.height=h
    return out
  }
  function paintPart([litSource,maskSource],x,y,w,h,{skin,hair,outfit},suit=0){
    // The denim and daisy outfits have blue and gold base fabric.
    const swatch=suit===8?2:suit===9?5:0
    const out=canvas(w,h),ctx=out.getContext('2d',{willReadFrequently:true})
    ctx.drawImage(litSource,x,y,w,h,0,0,w,h)
    if(!skin&&!hair&&outfit===swatch)return out
    const frame=ctx.getImageData(0,0,w,h)
    const pixels=frame.data
    ctx.clearRect(0,0,w,h)
    ctx.drawImage(maskSource,x,y,w,h,0,0,w,h)
    const mask=ctx.getImageData(0,0,w,h).data
    const face = palette(choices.skin[0].color, choices.skin[skin].color)
    const locks = palette(choices.hair[0].color, choices.hair[hair].color)
    const cloth=suit===8?'#3864a1':suit===9?'#ffb21a':choices.outfit[0].color
    const fabric = palette(cloth, outfit===swatch?cloth:choices.outfit[outfit].color)
    const denim = palette(overalls[0], overalls[outfit])
    for(let i=0;i<pixels.length;i+=4){
      if(!pixels[i+3])continue
      const alpha=mask[i+3]/255
      const a=mask[i]*alpha,b=mask[i+1]*alpha,c=mask[i+2]*alpha,d=255-mask[i+3]
      const total=a+b+c+d
      if(!total)continue
      const brightness=Math.sqrt((605**2*a+218**2*b+462**2*c+390**2*d)/total)
      const value=(pixels[i]+pixels[i+1]+pixels[i+2])/brightness
      const light=Math.min(1.38,Math.max(.28,value))
      const hairLight=value*.79
      const sheen=hairLight<=1?hairLight:1+.38*(hairLight-1)
      const coverage=Math.max(total,pixels[i+3])
      const skinAmount=a/coverage*(1+.75*(1-a/coverage))
      for(let k=0;k<3;k++){
        const base=pixels[i+k]
        pixels[i+k]+=Math.min(light,1.09)*skinAmount*face.delta[k]
          +dye(base,locks,Math.min(1.21,sheen),b/coverage,k)+dye(base,fabric,light,c/coverage,k)+dye(base,denim,light,d/coverage,k)
      }
    }
    ctx.putImageData(frame,0,0)
    return out
  }
  // One model per character. Each pair of rows is one hat, with eight
  // views of the same face and an alternate expression in the second row.
  // Each head tile spans two units inside the garment's 2.4-unit square.
  const headCell=240
  function mount(ctx,head,x,y,size,angle,blink=false,left=false){
    const unit=size/2.4
    ctx.save()
    ctx.translate(x+(left?size:0),y)
    if(left)ctx.scale(-1,1)
    ctx.imageSmoothingQuality='high'
    ctx.drawImage(head,angle*headCell,blink?headCell:0,headCell,headCell,
      .2*unit,0,2*unit,2*unit)
    ctx.restore()
  }
  function overlay(body,head,scale){
    const ctx=body.getContext('2d')
    ctx.save()
    ctx.globalCompositeOperation='source-atop'
    ctx.shadowColor='rgba(83,39,25,.28)'
    ctx.shadowBlur=scale*3.5
    ctx.shadowOffsetY=scale*3
    ctx.drawImage(head,0,0)
    ctx.restore()
    ctx.drawImage(head,0,0)
    return body
  }
  function portrait(look){
    const p=parts(look)
    const face=paintPart(portraits[1],p.hat*headCell,(p.style-8)*headCell,headCell,headCell,p)
    const head=canvas(512,512)
    // The close-up camera has the same orientation, with a lower foot line.
    mount(head.getContext('2d'),face,0,512*.092/2.4,512,0)
    const clothes=p.suit>=8
      ?paintPart(portraits[2],(p.suit-8)*512,0,512,512,p,p.suit)
      :paintPart(portraits[0],p.suit%4*512,Math.floor(p.suit/4)*512,512,512,p,p.suit)
    return overlay(clothes,head,2)
  }
  function outfit(face,garment,steps,left){
    const w=960,h=1152
    const head=canvas(w,h),ctx=head.getContext('2d')
    // Garments use the rightward rig for symmetric outfits. Pre-reflect
    // actual left-facing heads so the flower and part stay on one side.
    for(let col=0;col<5;col++){
      const reverse=left&&col>0&&col<4
      const angle=reverse?8-col:col
      for(let row=0;row<6;row++){
        mount(ctx,face,col*192,row*192-(row===1||row===3?4:0),192,angle,row===5,reverse)
      }
    }
    garment.walkHead=canvas(w,192)
    garment.walkHead.getContext('2d').drawImage(head,0,0)
    garment.walk=steps
    // Keep the chin and hair shadows on the moving outfit. Bake once per
    // fitting so the game never has to run a blur in the animation loop.
    if(steps){
      const shade=canvas(w,192),brush=shade.getContext('2d')
      brush.shadowColor='rgba(83,39,25,.28)'
      brush.shadowBlur=3.5
      brush.shadowOffsetY=3
      brush.drawImage(garment.walkHead,0,0)
      brush.globalCompositeOperation='source-in'
      brush.fillStyle='#532719'
      brush.fillRect(0,0,w,192)
      const body=steps.getContext('2d')
      body.save()
      body.globalCompositeOperation='source-atop'
      for(let col=0;col<5;col++)for(let row=0;row<steps.height/112;row++){
        body.drawImage(shade,col*192+40,72,112,112,col*112,row*112,112,112)
      }
      body.restore()
    }
    return overlay(garment,head,1)
  }
  async function paint(look){
    const p=parts(look),key=JSON.stringify(p)
    if(previous?.key===key)return previous.sheet
    const apple=p.suit===10
    const [heads,suits,steps,opposite,returnSteps]=await Promise.all([
      animation('turn'+p.style),animation('suit'+p.suit),
      animation('walk'+p.suit).catch(()=>null),
      apple?animation('suit10left'):null,
      apple?animation('walk10left').catch(()=>null):null
    ])
    const face=paintPart(heads,0,p.hat*2*headCell,8*headCell,2*headCell,p)
    const clothes=paintPart(suits,0,0,960,1152,p,p.suit)
    const other=canvas(960,1152)
    if(!apple)other.getContext('2d').drawImage(clothes,0,0)
    const walking=pair=>pair&&paintPart(pair,0,0,560,pair[0].naturalHeight,p,p.suit)
    const sheet=outfit(face,clothes,walking(steps),false)
    sheet.left=outfit(face,apple?paintPart(opposite,0,0,960,1152,p,p.suit):other,
        apple?walking(returnSteps):walking(steps),true)
    sheet.left.asymmetric=apple
    if(steps&&(!apple||returnSteps))previous={key,sheet}
    return sheet
  }
  async function load(){
    loading??=Promise.all([pair('suits'),pair('turnfaces'),pair('pocketwear')])
    portraits=await loading
  }
  return {choices,load,paint,portrait}
})();

;
// Furniture bounds include clearance for a walker. The optional fifth
// coordinate turns the footprint clockwise about its center, in radians.
// Walking along an edge or grazing a corner is safe.
const floorRoutes=(bounds,obstacles=[])=>{
 const [left,right,top,bottom]=bounds,eps=1e-9
 const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
 const edges=[]
 function rectangle([l,r,t,b,angle=0]){
  const x=(l+r)/2,y=(t+b)/2,w=(r-l)/2,h=(b-t)/2
  const c=Math.cos(angle),s=Math.sin(angle)
  const vertex=(u,v)=>({x:x+c*u-s*v,y:y+s*u+c*v})
  const p=[vertex(-w,-h),vertex(w,-h),vertex(w,h),vertex(-w,h)]
  for(let i=0;i<4;i++){
   const a=p[i],z=p[(i+1)%4]
   edges.push({x:a.x,y:a.y,dx:z.x-a.x,dy:z.y-a.y})
  }
  return {x,y,w,h,c,s}
 }
 rectangle(bounds)
 const boxes=obstacles.map(rectangle)
 function legal(x,y){
  if(x<left-eps||x>right+eps||y<top-eps||y>bottom+eps)return false
  for(const box of boxes){
   const dx=x-box.x,dy=y-box.y
   if(Math.abs(dx*box.c+dy*box.s)<box.w-eps&&
      Math.abs(dy*box.c-dx*box.s)<box.h-eps)return false
  }
  return true
 }
 // The exposed perimeter can include intersections where padded footprints
 // overlap or extend past a wall. Compute those points once per layout.
 let vertices
 function corners(){
  if(vertices)return vertices
  vertices=[]
  function add(x,y){
   if(!legal(x,y))return
   x=clamp(x,left,right);y=clamp(y,top,bottom)
   if(!vertices.some(p=>Math.abs(p.x-x)<eps&&Math.abs(p.y-y)<eps))vertices.push({x,y})
  }
  for(let i=0;i<edges.length;i++){
   const a=edges[i]
   add(a.x,a.y)
   for(let j=0;j<i;j++){
    const b=edges[j],det=a.dx*b.dy-a.dy*b.dx
    if(Math.abs(det)<eps)continue
    const dx=b.x-a.x,dy=b.y-a.y
    const u=(dx*b.dy-dy*b.dx)/det,v=(dx*a.dy-dy*a.dx)/det
    if(u>0&&u<1&&v>0&&v<1)add(a.x+u*a.dx,a.y+u*a.dy)
   }
  }
  return vertices
 }
 function nearest(x,y){
  x=clamp(x,left,right);y=clamp(y,top,bottom)
  if(legal(x,y))return {x,y}
  let best,score=Infinity
  function consider(px,py){
   const d=(px-x)**2+(py-y)**2
   if(d<score&&legal(px,py)){
    best={x:clamp(px,left,right),y:clamp(py,top,bottom)}
    score=d
   }
  }
  for(const p of corners())consider(p.x,p.y)
  for(const e of edges){
   const t=((x-e.x)*e.dx+(y-e.y)*e.dy)/(e.dx*e.dx+e.dy*e.dy)
   if(t>0&&t<1)consider(e.x+t*e.dx,e.y+t*e.dy)
  }
  return best
 }
 // Transform the segment into each box's local axes. Overlapping open
 // intervals on both axes give the portion passing through the interior.
 function trace(from,dx,dy){
  let time=1,hit=null
  for(const box of boxes){
   const {c,s,w,h}=box,ox=from.x-box.x,oy=from.y-box.y
   const x=ox*c+oy*s,y=oy*c-ox*s,u=dx*c+dy*s,v=dy*c-dx*s
   if(Math.max(x,x+u)<=-w+eps||Math.min(x,x+u)>=w-eps||
      Math.max(y,y+v)<=-h+eps||Math.min(y,y+v)>=h-eps)continue
   const ax=u?((u>0?-w:w)-x)/u:-Infinity
   const bx=u?((u>0?w:-w)-x)/u:Infinity
   const ay=v?((v>0?-h:h)-y)/v:-Infinity
   const by=v?((v>0?h:-h)-y)/v:Infinity
   const enter=Math.max(0,ax,ay)
   if(enter>=Math.min(time,bx,by)-eps)continue
   time=enter
   const side=Math.abs(ax-ay)<eps?Math.abs(u)<Math.abs(v):ax>ay
   hit=side?{time,nx:c,ny:s}:{time,nx:-s,ny:c}
  }
  return hit
 }
 function step(from,dx,dy){
  const x=clamp(from.x+dx,left,right),y=clamp(from.y+dy,top,bottom)
  dx=x-from.x;dy=y-from.y
  const hit=trace(from,dx,dy)
  if(!hit)return {x,y}
  const {time,nx,ny}=hit
  const contact={x:from.x+time*dx,y:from.y+time*dy}
  // Project the remaining movement onto the edge. A diagonal slide can
  // reach a wall even when both endpoints of the original move are inside.
  const along=(dy*nx-dx*ny)*(1-time)
  dx=-ny*along;dy=nx*along
  let slide=trace(contact,dx,dy)?.time??1
  if(dx)slide=Math.min(slide,((dx>0?right:left)-contact.x)/dx)
  if(dy)slide=Math.min(slide,((dy>0?bottom:top)-contact.y)/dy)
  slide=Math.max(0,slide)
  return {x:clamp(contact.x+slide*dx,left,right),y:clamp(contact.y+slide*dy,top,bottom)}
 }
 const clear=(a,b)=>!trace(a,b.x-a.x,b.y-a.y)
 function route(start,goal){
  const end=nearest(goal.x,goal.y)
  if(!end||!legal(start.x,start.y))return []
  if(clear(start,end))return [end]
  // A shortest detour bends only at exposed corners. Search this small
  // visibility graph on taps, never during normal walking.
  const points=[start,end,...corners()],n=points.length
  const cost=Array(n).fill(Infinity),prev=[],seen=[]
  cost[0]=0
  for(;;){
   let current=-1,lowest=Infinity
   for(let i=0;i<n;i++)if(!seen[i]&&cost[i]<lowest){current=i;lowest=cost[i]}
   if(current===-1)return []
   if(current===1){
    const path=[]
    for(let i=1;i!==0;i=prev[i])path.push({...points[i]})
    return path.reverse()
   }
   seen[current]=true
   const a=points[current]
   for(let i=1;i<n;i++){
    if(seen[i])continue
    const b=points[i],d=lowest+Math.hypot(b.x-a.x,b.y-a.y)
    if(d<cost[i]&&clear(a,b)){cost[i]=d;prev[i]=current}
   }
  }
 }
 return {legal,nearest,route,step}
}

;
// Original 3D model views in 45-degree clockwise steps from the front.
// x, y, w, h are atlas pixels. ox, oy are normalized floor anchors.
const turns={"cell":224,"cols":14,"models":{"bed":[{"x":48,"y":22,"w":129,"h":180,"ox":0.49612,"oy":0.73772},{"x":230,"y":14,"w":212,"h":196,"ox":0.5069,"oy":0.71838},{"x":465,"y":37,"w":190,"h":150,"ox":0.52247,"oy":0.78537},{"x":678,"y":33,"w":212,"h":158,"ox":0.5069,"oy":0.6514},{"x":944,"y":39,"w":128,"h":146,"ox":0.5,"oy":0.67288},{"x":1126,"y":33,"w":212,"h":158,"ox":0.4931,"oy":0.6514},{"x":1361,"y":36,"w":190,"h":152,"ox":0.47753,"oy":0.78162},{"x":1574,"y":14,"w":212,"h":196,"ox":0.4931,"oy":0.71838}],
"sofa":[{"x":1797,"y":39,"w":214,"h":146,"ox":0.5,"oy":0.85502},{"x":2022,"y":15,"w":211,"h":194,"ox":0.51299,"oy":0.76631},{"x":2295,"y":15,"w":114,"h":194,"ox":0.49554,"oy":0.76249},{"x":2470,"y":28,"w":211,"h":168,"ox":0.51299,"oy":0.72925},{"x":2693,"y":54,"w":214,"h":116,"ox":0.5,"oy":0.81823},{"x":2918,"y":28,"w":212,"h":168,"ox":0.48942,"oy":0.72925},{"x":55,"y":239,"w":114,"h":194,"ox":0.50446,"oy":0.76249},{"x":231,"y":239,"w":211,"h":194,"ox":0.48701,"oy":0.76631}],
"rug":[{"x":454,"y":293,"w":212,"h":86,"ox":0.5,"oy":0.52434},{"x":691,"y":285,"w":186,"h":101,"ox":0.5,"oy":0.52567},{"x":928,"y":279,"w":160,"h":114,"ox":0.5,"oy":0.51836},{"x":1139,"y":286,"w":186,"h":100,"ox":0.5,"oy":0.52093},{"x":1350,"y":293,"w":212,"h":86,"ox":0.5,"oy":0.52434},{"x":1587,"y":286,"w":187,"h":100,"ox":0.49733,"oy":0.52093},{"x":1824,"y":279,"w":161,"h":114,"ox":0.49689,"oy":0.51836},{"x":2035,"y":286,"w":186,"h":100,"ox":0.5,"oy":0.52093}],
"table":[{"x":2246,"y":262,"w":212,"h":148,"ox":0.5,"oy":0.79492},{"x":2470,"y":257,"w":212,"h":158,"ox":0.5,"oy":0.74411},{"x":2694,"y":262,"w":212,"h":148,"ox":0.5,"oy":0.79492},{"x":2918,"y":257,"w":212,"h":158,"ox":0.5,"oy":0.74411},{"x":6,"y":486,"w":212,"h":148,"ox":0.5,"oy":0.79492},{"x":230,"y":481,"w":212,"h":158,"ox":0.5,"oy":0.74411},{"x":454,"y":486,"w":212,"h":148,"ox":0.5,"oy":0.79733},{"x":678,"y":481,"w":212,"h":158,"ox":0.5,"oy":0.74411}],
"books":[{"x":938,"y":477,"w":140,"h":167,"ox":0.5,"oy":0.93014},{"x":1168,"y":468,"w":128,"h":184,"ox":0.5,"oy":0.82762},{"x":1432,"y":463,"w":48,"h":194,"ox":0.5,"oy":0.82381},{"x":1616,"y":468,"w":129,"h":184,"ox":0.49612,"oy":0.82895},{"x":1834,"y":476,"w":140,"h":168,"ox":0.5,"oy":0.93236},{"x":2063,"y":458,"w":129,"h":204,"ox":0.50388,"oy":0.84306},{"x":2328,"y":454,"w":48,"h":212,"ox":0.5,"oy":0.83789},{"x":2511,"y":458,"w":130,"h":204,"ox":0.5,"oy":0.84456}],
"plant":[{"x":2720,"y":455,"w":160,"h":210,"ox":0.48921,"oy":0.90813},{"x":2944,"y":458,"w":161,"h":204,"ox":0.50432,"oy":0.90954},{"x":32,"y":678,"w":160,"h":212,"ox":0.49593,"oy":0.9099},{"x":257,"y":679,"w":158,"h":210,"ox":0.49222,"oy":0.91022},{"x":480,"y":679,"w":160,"h":211,"ox":0.51079,"oy":0.9094},{"x":703,"y":679,"w":162,"h":210,"ox":0.49262,"oy":0.91022},{"x":928,"y":680,"w":160,"h":208,"ox":0.50407,"oy":0.91016},{"x":1153,"y":678,"w":158,"h":212,"ox":0.50778,"oy":0.91193}],
"lamp":[{"x":1389,"y":678,"w":134,"h":212,"ox":0.5,"oy":0.90932},{"x":1612,"y":678,"w":136,"h":212,"ox":0.5,"oy":0.90915},{"x":1837,"y":678,"w":134,"h":212,"ox":0.5,"oy":0.90932},{"x":2061,"y":678,"w":134,"h":213,"ox":0.5,"oy":0.90488},{"x":2285,"y":678,"w":134,"h":212,"ox":0.5,"oy":0.90932},{"x":2509,"y":678,"w":134,"h":212,"ox":0.5,"oy":0.90915},{"x":2733,"y":678,"w":134,"h":212,"ox":0.5,"oy":0.90932},{"x":2957,"y":678,"w":134,"h":212,"ox":0.5,"oy":0.90915}],
"plush":[{"x":43,"y":914,"w":139,"h":188,"ox":0.4964,"oy":0.89003},{"x":267,"y":902,"w":138,"h":213,"ox":0.55906,"oy":0.85706},{"x":503,"y":903,"w":114,"h":210,"ox":0.58584,"oy":0.88253},{"x":714,"y":918,"w":140,"h":180,"ox":0.55822,"oy":0.95118},{"x":939,"y":923,"w":139,"h":170,"ox":0.4964,"oy":0.95961},{"x":1162,"y":918,"w":140,"h":180,"ox":0.44178,"oy":0.95118},{"x":1399,"y":903,"w":114,"h":210,"ox":0.41416,"oy":0.88253},{"x":1611,"y":902,"w":139,"h":212,"ox":0.43776,"oy":0.86111}],
"fishbowl":[{"x":1835,"y":908,"w":138,"h":200,"ox":0.5,"oy":0.89198},{"x":2058,"y":903,"w":141,"h":209,"ox":0.50481,"oy":0.85582},{"x":2281,"y":906,"w":142,"h":203,"ox":0.50884,"oy":0.88155},{"x":2506,"y":901,"w":141,"h":213,"ox":0.50481,"oy":0.85722},{"x":2731,"y":905,"w":138,"h":206,"ox":0.5,"oy":0.89424},{"x":2954,"y":902,"w":140,"h":212,"ox":0.49159,"oy":0.85532},{"x":41,"y":1131,"w":142,"h":203,"ox":0.49116,"oy":0.87781},{"x":265,"y":1127,"w":142,"h":209,"ox":0.49171,"oy":0.85582}],
"lilychair":[{"x":454,"y":1147,"w":213,"h":170,"ox":0.52337,"oy":0.86067},{"x":687,"y":1145,"w":194,"h":174,"ox":0.44965,"oy":0.84139},{"x":937,"y":1145,"w":142,"h":174,"ox":0.5328,"oy":0.84377},{"x":1149,"y":1154,"w":167,"h":156,"ox":0.51169,"oy":0.81271},{"x":1350,"y":1171,"w":212,"h":122,"ox":0.47416,"oy":0.8051},{"x":1583,"y":1164,"w":194,"h":136,"ox":0.55035,"oy":0.79749},{"x":1832,"y":1151,"w":144,"h":162,"ox":0.46765,"oy":0.83549},{"x":2044,"y":1143,"w":167,"h":178,"ox":0.48831,"oy":0.83829}],
"fireside":[{"x":2263,"y":1148,"w":178,"h":168,"ox":0.5,"oy":0.85605},{"x":2490,"y":1129,"w":172,"h":206,"ox":0.5,"oy":0.7795},{"x":2750,"y":1126,"w":99,"h":212,"ox":0.50505,"oy":0.79592},{"x":2933,"y":1131,"w":182,"h":201,"ox":0.5,"oy":0.78733},{"x":23,"y":1369,"w":178,"h":174,"ox":0.5,"oy":0.85709},{"x":250,"y":1353,"w":173,"h":206,"ox":0.49711,"oy":0.78067},{"x":511,"y":1350,"w":98,"h":212,"ox":0.5,"oy":0.7958},{"x":693,"y":1356,"w":182,"h":200,"ox":0.5,"oy":0.78489}],
"bureau":[{"x":924,"y":1364,"w":168,"h":184,"ox":0.49675,"oy":0.73637},{"x":1147,"y":1370,"w":170,"h":172,"ox":0.54015,"oy":0.77483},{"x":1379,"y":1372,"w":153,"h":168,"ox":0.63427,"oy":0.77234},{"x":1593,"y":1380,"w":174,"h":152,"ox":0.5,"oy":0.77171},{"x":1820,"y":1379,"w":168,"h":154,"ox":0.50325,"oy":0.84682},{"x":2043,"y":1356,"w":171,"h":200,"ox":0.45716,"oy":0.80308},{"x":2276,"y":1350,"w":152,"h":212,"ox":0.36814,"oy":0.8189},{"x":2489,"y":1352,"w":174,"h":209,"ox":0.5,"oy":0.77917}],
"cooker":[{"x":2699,"y":1372,"w":202,"h":168,"ox":0.5,"oy":0.85394},{"x":2919,"y":1354,"w":209,"h":205,"ox":0.50239,"oy":0.79221},{"x":48,"y":1575,"w":128,"h":210,"ox":0.53145,"oy":0.78321},{"x":238,"y":1584,"w":196,"h":192,"ox":0.5,"oy":0.76185},{"x":459,"y":1602,"w":202,"h":157,"ox":0.5,"oy":0.83924},{"x":679,"y":1588,"w":210,"h":184,"ox":0.5,"oy":0.77353},{"x":944,"y":1577,"w":128,"h":206,"ox":0.46855,"oy":0.77733},{"x":1134,"y":1574,"w":196,"h":212,"ox":0.5,"oy":0.78493}],
"piano":[{"x":1376,"y":1589,"w":160,"h":182,"ox":0.4897,"oy":0.87256},{"x":1603,"y":1574,"w":154,"h":212,"ox":0.46598,"oy":0.80541},{"x":1852,"y":1575,"w":104,"h":211,"ox":0.44944,"oy":0.80078},{"x":2045,"y":1583,"w":166,"h":193,"ox":0.47358,"oy":0.80588},{"x":2272,"y":1600,"w":160,"h":161,"ox":0.5103,"oy":0.84579},{"x":2499,"y":1589,"w":154,"h":183,"ox":0.53402,"oy":0.76772},{"x":2748,"y":1584,"w":104,"h":192,"ox":0.55056,"oy":0.78217},{"x":2941,"y":1586,"w":167,"h":188,"ox":0.52327,"oy":0.80129}],
"tub":[{"x":6,"y":1830,"w":212,"h":148,"ox":0.5,"oy":0.84032},{"x":256,"y":1820,"w":160,"h":168,"ox":0.50292,"oy":0.76915},{"x":500,"y":1813,"w":120,"h":182,"ox":0.49566,"oy":0.78705},{"x":691,"y":1818,"w":185,"h":172,"ox":0.5027,"oy":0.79012},{"x":902,"y":1820,"w":212,"h":168,"ox":0.5,"oy":0.86132},{"x":1152,"y":1809,"w":160,"h":190,"ox":0.49708,"oy":0.79258},{"x":1396,"y":1811,"w":120,"h":187,"ox":0.50434,"oy":0.79213},{"x":1588,"y":1814,"w":184,"h":180,"ox":0.5,"oy":0.7995}],
"gramophone":[{"x":1844,"y":1804,"w":120,"h":199,"ox":0.47569,"oy":0.88124},{"x":2065,"y":1801,"w":125,"h":206,"ox":0.504,"oy":0.85345},{"x":2293,"y":1806,"w":118,"h":196,"ox":0.56381,"oy":0.86424},{"x":2512,"y":1806,"w":128,"h":196,"ox":0.5,"oy":0.85354},{"x":2740,"y":1803,"w":119,"h":202,"ox":0.52871,"oy":0.88202},{"x":2962,"y":1798,"w":124,"h":212,"ox":0.5,"oy":0.85908},{"x":53,"y":2026,"w":118,"h":204,"ox":0.43619,"oy":0.86924},{"x":272,"y":2027,"w":128,"h":202,"ox":0.5,"oy":0.85704}],
"vanity":[{"x":488,"y":2022,"w":144,"h":212,"ox":0.5,"oy":0.80527},{"x":710,"y":2023,"w":148,"h":210,"ox":0.5,"oy":0.81486},{"x":945,"y":2029,"w":127,"h":198,"ox":0.65382,"oy":0.82991},{"x":1161,"y":2035,"w":142,"h":187,"ox":0.528,"oy":0.8176},{"x":1384,"y":2047,"w":144,"h":163,"ox":0.5,"oy":0.88094},{"x":1607,"y":2039,"w":147,"h":178,"ox":0.4966,"oy":0.83503},{"x":1841,"y":2031,"w":126,"h":195,"ox":0.34099,"oy":0.82233},{"x":2057,"y":2027,"w":142,"h":203,"ox":0.472,"oy":0.83188}],
"cakecart":[{"x":2274,"y":2034,"w":156,"h":188,"ox":0.5,"oy":0.85909},{"x":2502,"y":2022,"w":148,"h":212,"ox":0.5,"oy":0.83068},{"x":2746,"y":2028,"w":108,"h":200,"ox":0.50296,"oy":0.8362},{"x":2942,"y":2031,"w":164,"h":194,"ox":0.5,"oy":0.82689},{"x":35,"y":2263,"w":155,"h":177,"ox":0.49677,"oy":0.85213},{"x":262,"y":2252,"w":148,"h":200,"ox":0.5,"oy":0.82266},{"x":506,"y":2248,"w":108,"h":207,"ox":0.49704,"oy":0.84445},{"x":702,"y":2249,"w":164,"h":206,"ox":0.5,"oy":0.83537}],
"hideaway":[{"x":929,"y":2251,"w":158,"h":203,"ox":0.5,"oy":0.82977},{"x":1137,"y":2246,"w":190,"h":212,"ox":0.5,"oy":0.78605},{"x":1383,"y":2259,"w":146,"h":186,"ox":0.51662,"oy":0.7989},{"x":1587,"y":2248,"w":187,"h":209,"ox":0.49733,"oy":0.77834},{"x":1825,"y":2250,"w":158,"h":203,"ox":0.5,"oy":0.8347},{"x":2033,"y":2246,"w":190,"h":212,"ox":0.5,"oy":0.78605},{"x":2279,"y":2259,"w":146,"h":186,"ox":0.48338,"oy":0.7989},{"x":2483,"y":2248,"w":187,"h":208,"ox":0.49733,"oy":0.78209}],
"pony":[{"x":2702,"y":2266,"w":195,"h":172,"ox":0.53121,"oy":0.89676},{"x":2932,"y":2251,"w":184,"h":202,"ox":0.50773,"oy":0.86995},{"x":62,"y":2470,"w":100,"h":212,"ox":0.51528,"oy":0.86221},{"x":256,"y":2472,"w":160,"h":208,"ox":0.5,"oy":0.85469},{"x":463,"y":2488,"w":195,"h":177,"ox":0.46879,"oy":0.89945},{"x":692,"y":2493,"w":184,"h":166,"ox":0.49227,"oy":0.84143},{"x":958,"y":2497,"w":100,"h":158,"ox":0.48472,"oy":0.81359},{"x":1152,"y":2496,"w":160,"h":160,"ox":0.5,"oy":0.81646}],
"wardrobe":[{"x":1384,"y":2487,"w":143,"h":177,"ox":0.5035,"oy":0.91829},{"x":1608,"y":2470,"w":144,"h":212,"ox":0.5,"oy":0.85572},{"x":1863,"y":2470,"w":82,"h":212,"ox":0.57762,"oy":0.85439},{"x":2056,"y":2470,"w":144,"h":212,"ox":0.5,"oy":0.85572},{"x":2281,"y":2484,"w":142,"h":184,"ox":0.5,"oy":0.9222},{"x":2504,"y":2470,"w":144,"h":212,"ox":0.5,"oy":0.85572},{"x":2759,"y":2469,"w":82,"h":213,"ox":0.42238,"oy":0.85507},{"x":2952,"y":2470,"w":144,"h":212,"ox":0.5,"oy":0.85572}]}}

;
// A piece is anchored to its base in floor units. Old home saves and the
// neighbours' fixed rooms still use the original numbered positions.
const roomLayout=(()=>{
 const point=value=>typeof value==='number'?{...tilePoint(value),turn:0}:
  {x:value.x,y:value.y,turn:value.turn||0}
 const at=id=>point(state.house.inside[id])
 const angle=p=>(p.turn||0)*Math.PI/4
 const floor={left:-6.38,right:6.38,back:-5.02,front:6.57}
 const onFloor=({x,y})=>x>=floor.left-.18&&x<=floor.right+.18&&y>=floor.back-.24&&y<=floor.front+.27
 // Dimensions refer to the base, so leaves, arms and bedding can overhang.
 function shape(id,p){
  const [width,,depth]=propSizes[id],a=angle(p)
  const w=width*(id==='rug'?.49:.436),h=depth?depth*.44:1.27
  const co=Math.cos(a),si=Math.sin(a)
  return {x:p.x,y:p.y,w,h,co,si,ex:Math.abs(co)*w+Math.abs(si)*h,ey:Math.abs(si)*w+Math.abs(co)*h}
 }
 function barrier({object,...p}){
  if(!propSizes[object][2])return []
  const {x,y,w,h}=shape(object,p)
  return [[x-w-.2,x+w+.2,y-h-.23,y+h+.23,angle(p)]]
 }
 const door={x:0,y:5.43,w:1.24,h:1.25,co:1,si:0}
 // Test both local axes of each oriented rectangle. When two pieces just
 // touch, the shortest separating vector lets them slide alongside each other.
 function separation(a,b){
  let size=Infinity,move
  for(const box of [a,b])for(const [x,y] of [[box.co,box.si],[-box.si,box.co]]){
   const radius=o=>o.w*Math.abs(x*o.co+y*o.si)+o.h*Math.abs(y*o.co-x*o.si)
   const d=x*(a.x-b.x)+y*(a.y-b.y),overlap=radius(a)+radius(b)-Math.abs(d)
   if(overlap<.0001)return null
   if(overlap<size){
    size=overlap
    const k=(d<0?-1:1)*(size+.001)
    move={x:x*k,y:y*k}
   }
  }
  return move
 }
 function constrain(s){
  s.x=Math.min(floor.right-s.ex,Math.max(floor.left+s.ex,s.x))
  s.y=Math.min(floor.front-s.ey,Math.max(floor.back+s.ey,s.y))
 }
 const position=(s,turn)=>({x:+s.x.toFixed(4),y:+s.y.toFixed(4),turn})
 function plan(id,want,allowSwap=false){
  const layout=state.house.inside,seen=id in layout
  const turn=want.turn??(seen?at(id).turn:0)
  const s=shape(id,{...want,turn})
  constrain(s)
  const start=position(s,turn)
  const blocks=[door]
  let other
  if(id!=='rug')for(const key of Object.keys(layout)){
   if(key===id||key==='rug')continue
   const q=at(key)
   if(allowSwap&&!other&&Math.hypot(s.x-q.x,s.y-q.y)<.46)other=key
   else blocks.push(shape(key,q))
  }
  let swap
  if(other&&seen){
   const old=at(id),otherTurn=at(other).turn
   const target=shape(other,{...old,turn:otherTurn})
   constrain(target)
   if(separation(target,s)||blocks.some(b=>separation(target,b)))return {id,point:start,invalid:true}
   swap=position(target,otherTurn)
   blocks.push(target)
  }
  for(let i=0;i<7;i++){
   let changed=false
   for(const b of blocks){
    const shift=separation(s,b)
    if(!shift)continue
    s.x+=shift.x;s.y+=shift.y;constrain(s);changed=true
   }
   if(!changed)break
  }
  if(blocks.some(b=>separation(s,b))||Math.hypot(s.x-start.x,s.y-start.y)>1.26)
   return {id,point:start,invalid:true}
  return {id,point:position(s,turn),other,swap}
 }
 return {point,at,angle,shape,barrier,onFloor,plan}
})()

;
// Interior floor positions share the village's 32° camera and actor rig.
// Slot numbers preserve the furniture in existing saves.
const extraFurniture={
 fishbowl:['Fish bowl',35,14],lilychair:['Petal chair',55,19],pony:['Rocking pony',65,19],
 bureau:['Writing desk',75,21],tub:['Bubble bath',85,22],gramophone:['Gramophone',95,15],
 vanity:['Vanity',105,19],cakecart:['Cake cart',115,20],hideaway:['Play tent',125,22],
 fireside:['Fireplace',140,23],cooker:['Kitchen',160,23],piano:['Piano',180,22],
 wardrobe:['Wardrobe',0,24]
}
// Each visit uses its own floor plan. The owner and their favorite piece
// stay near the center, in view from the doorway on portrait screens.
const roomDefs={
 house:{name:'My home',art:'interior',hosts:{}},
 boutique:{name:'Wardrobe',art:'studio',hosts:{},layout:{rack:0,mirror:1,wardrobe:2,plant:3,rug:6,sofa:4,lamp:7}}
}
function cottage(owner,name,art,palette,host,keepsake,props,item,question,answers,details){
 const point=([x,y,turn=0])=>({x,y,turn})
 const layout={['keepsake_'+owner]:point(keepsake)}
 for(const [key,position] of Object.entries(props))layout[key]=point(position)
 roomDefs['home_'+owner]={name,owner,art,hosts:{[owner]:point(host)},layout,palette,item,question,answers,details}
}
cottage('mallow','Woolly Cottage','lilac',['#ed99aa','#b95072','#fff0dc'],[-1.65,.56],[1.82,.53],
 {fireside:[-3.42,-3.79],sofa:[-.1,-3.39],bed:[3.34,-3.17],plush:[-3.68,.43],lamp:[3.98,.9],table:[-3.93,3.62,1]},
 'Yarn basket','I’m almost done with your scarf. Could you hold this end? I saved the last stitch for you.',
 [['Make a little heart','There. A wonky little heart. I think it’s my favorite stitch on the whole scarf.'],
  ['Add a secret pocket','Just big enough for a note. I tucked one inside while you were looking at the buttons.']],
 {plush:'Teddy is wearing a tiny scarf made of leftover yarn.',bed:'A patchwork quilt. Every square is a different stitch.',sofa:'Your cushion is the one with the embroidered heart.',fireside:'A tiny mitten hangs by the fire to dry.',table:'Mallow set out two cups of warm milk.'})
cottage('miso','The Nap Nook','studio',['#eaaa5d','#ac6538','#fff1ca'],[1.67,.22],[-1.65,.35],
 {lilychair:[-3.53,-2.99,1],sofa:[-.1,-3.5],bed:[3.58,-3.37],plush:[3.67,.41],lamp:[-3.89,1.05],fishbowl:[3.35,3.58]},
 'Pillow fort','I need a guest critic. How would you rate the new pillow fort?',
 [['Five stars','I was going to say four. I hadn’t counted the improvement in company.'],
  ['Needs one more pillow','Quite right. Slide yours over here. We’ll test the new arrangement until supper.']],
 {bed:'An official review is pinned to the quilt. “Too far from the snacks.”',sofa:'A cat-shaped dent fits between two enormous cushions.',fishbowl:'The fish is awake. Miso considers this suspicious.',plush:'A very fluffy assistant is in charge of the blankets.',lilychair:'One drowsy bee shares this excellent napping spot.'})
cottage('sprig','Cloud Hangar','sky',['#72bed7','#286d9e','#ffffe6'],[-1.54,.67],[1.78,.83],
 {bureau:[-3.63,-3,1],hideaway:[.18,-3.53],books:[3.48,-3.77],gramophone:[-3.59,.8],pony:[4.15,1.44,7],plant:[-3.48,4.1]},
 'Toy biplane','Co-pilot! I’ve taped two seats onto my plane. Where should we land?',
 [['On a cloud','Right through it! So THAT’S why my socks come back wet.'],
  ['In the orchard','Nice landing! We only shook loose two apples. One for each of us.']],
 {bureau:'A flight plan winds around three clouds and a drawing of your house.',hideaway:'Sprig calls this the airport lounge.',pony:'This is where Sprig practices emergency landings.',books:'The landing manual is open to a page on tree branches.',plant:'Sprig tucked a little paper plane under a leaf.',gramophone:'A countdown plays, followed by a long, excited squeal.'})
cottage('pip','Acorn House','interior',['#83bfaa','#307d70','#ffefba'],[1.77,.67],[-1.82,.33],
 {books:[-3.43,-3.64],cooker:[-.23,-3.98],wardrobe:[3.37,-3.58],cakecart:[4.02,.29],plant:[-3.93,.91],table:[3.57,3.52]},
 'Cash register','That was my first till. I kept a copy of the first receipt. Guess what I sold?',
 [['A single apple','Half an apple. Sunny had already sampled the other half.'],
  ['A tiny bell','That was purchase number two! The bell still rings when you open my shop.']],
 {cakecart:'The slices are lined up in order of strawberry count.',books:'A whole volume is devoted to the care of shiny coins.',table:'Two cups, two saucers, exactly four biscuits.',cooker:'Something smells delicious. Pip is testing a recipe for apple butter.',plant:'Every leaf wears its own tiny price tag.'})
cottage('biscuit','Button Cottage','studio',['#e89178','#bb5047','#fff2b9'],[-1.56,.91],[1.65,.71],
 {hideaway:[-3.28,-3.25,1],plush:[-.16,-3.37],bed:[3.34,-3.3],pony:[-3.81,.52,1],fishbowl:[3.79,.75],lilychair:[3.96,3.71,7]},
 'Block castle','Look! I made our village out of blocks! There’s one block left. Where does it go?',
 [['Build a bridge','Clippy clop! Now my little house can visit your little house!'],
  ['Make a tower','Sooo tall! I can see all the way to… your knees!']],
 {hideaway:'A tiny pebble has a sleeping bag all to itself.',plush:'Teddy has been invited to tea. You have too!',pony:'The rocking pony is wearing a paper crown.',bed:'One goodnight story for Biscuit and another for Teddy.',fishbowl:'Biscuit copied the fish. The fish copied Biscuit.'})
cottage('poppy','Petal Theatre','lilac',['#e77ca8','#a93668','#ffedce'],[1.43,.56],[-1.73,.73],
 {piano:[-3.14,-3.59],vanity:[.11,-3.39],plant:[3.13,-3.54],lilychair:[3.8,.36,7],gramophone:[-3.83,.45],cakecart:[-3.9,3.71]},
 'Flower cart','Darling, it’s opening night! What shall I wear behind my ear for the encore?',
 [['A single rose','How dramatic! One solitary rose and two wildly expressive ears.'],
  ['A daisy chain','A crown! Oh, I insist you take a bow with me.']],
 {plant:'A tiny handwritten sign reads “Understudy.”',piano:'There’s a pressed violet between the pages of the score.',lilychair:'A front-row seat with your name on it.',cakecart:'Every cupcake has a sugar rose and a starring role.',gramophone:'Poppy’s favorite waltz. The flowers seem to sway.'})
cottage('mochi','Ink & Ivy','lilac',['#9a8abb','#554b86','#fce6bb'],[-1.7,.03],[1.85,.25],
 {books:[-3.42,-3.72],fireside:[3.43,-3.88],sofa:[.21,-3.46],lamp:[-3.61,.28],plant:[3.9,.43],table:[-3.84,3.74],gramophone:[3.68,3.98]},
 'Typewriter','Listen. This typewriter just wrote a sentence by itself. What does it say?',
 [['“Meet me at midnight.”','That gives us six hours to find a clock that goes backward. Take my spare magnifying glass.'],
  ['“Look under the rug.”','A key! And a second note. You might have to come back for chapter two.']],
 {books:'Every book starts on page two. How strange.',table:'Two teacups. One has a paw print on the handle.',sofa:'A book lies open to chapter nine, half buried in cat hair.',fireside:'Someone burned a letter. One word is still legible. “Tuesday.”',plant:'A little brass key is nestled among the leaves.',gramophone:'A soft voice whispers a secret between the notes.'})
cottage('fern','Fern Hollow','interior',['#9cc269','#467852','#fff4bd'],[1.66,.73],[-1.67,.79],
 {plant:[-3.51,-3.37],bureau:[-.24,-3.59],books:[3.41,-3.64],fishbowl:[3.68,.1],lilychair:[-4.13,1.12,1],lamp:[3.59,3.78]},
 'Terrarium','A ladybug moved into my tiny forest. Can you see where she’s hiding?',
 [['Under the fern','Excellent fieldwork. She’s using a leaf as an umbrella!'],
  ['Behind the pebble','Another ladybug! That doubles the population. I’ll need a bigger notebook.']],
 {plant:'The label says “Fern, in pot.”',fishbowl:'Two very small eyes are watching your research.',bureau:'A sketchbook is open to a careful drawing of a single raindrop.',lilychair:'A perfect perch for watching bees at work.',books:'A tiny pressed leaf marks page one of Fern’s field guide.'})
cottage('sunny','Victory Lodge','sky',['#f0b645','#bf6627','#ffffdb'],[-1.46,.59],[1.67,.5],
 {gramophone:[-3.43,-3.21],sofa:[-.16,-3.75],tub:[3.41,-3.19,7],pony:[-3.73,.45,1],cakecart:[4.09,.43],plush:[-3.53,3.55]},
 'Trophy stand','You’re just in time to present the final award! What’s this little gold cup for?',
 [['Biggest splash','And the winner is… everybody in the front row! They caught most of it!'],
  ['Best cheering','I’d like to thank my coach, my echo, and YOU for cheering with me!']],
 {tub:'A rubber duck is practicing for the pond finals.',plush:'Sunny’s first and most loyal spectator.',sofa:'The cushions are lined up like seats in a stadium.',gramophone:'The record is entirely made up of applause.',pony:'A red ribbon hangs from the pony’s neck. Fastest in its class!',cakecart:'A victory cake is already waiting. Sunny likes to be prepared.'})
cottage('hazel','Maple Workshop','studio',['#c07e58','#874731','#ffe1ab'],[1.65,.64],[-1.76,.19],
 {wardrobe:[-3.64,-3.6],books:[.12,-3.79],bureau:[3.47,-3.04,7],lamp:[-3.84,.36],table:[3.89,.32],plant:[-3.65,3.87]},
 'Workbench','Hold the other end, will you? I’ve got a scrap of maple just long enough for a little sign.',
 [['Carve our initials','Nice steady lines. I’ll hang it by the door so you know you’re always welcome.'],
  ['Carve a clover','Four leaves. Good. A little luck never hurt a crooked nail.']],
 {table:'A tiny wedge of wood keeps the table perfectly level.',bureau:'You find a sketch of a chair with room for two.',books:'The shelf smells like cedar. Hazel sanded every corner smooth.',plant:'Three acorns are sprouting in a little handmade pot.'})
// Width, origin height, and footprint depth, tuned to the rendered pieces.
const propSizes={
 bed:[2.1,.74,2.65],rug:[2.95,.5,0],plant:[1.46,.89,1.32],plush:[1.33,.85,1.2],
 sofa:[2.38,.78,1.76],lamp:[1.38,.93,.86],table:[1.95,.75,1.46],books:[2.04,.89,1.12],
 fishbowl:[1.38,.895,1.21],lilychair:[2.09,.864,1.43],pony:[1.88,.902,1.13],
 bureau:[2.08,.739,2.04],tub:[2.25,.846,1.39],gramophone:[1.39,.882,1.12],
 vanity:[1.83,.807,1.95],cakecart:[2.01,.862,1.23],hideaway:[2.05,.835,1.85],
 fireside:[2.33,.86,1.34],cooker:[2.28,.856,1.36],piano:[2.19,.876,1.26],
 wardrobe:[2.25,.921,1.27],rack:[2.64,.922,.95],mirror:[1.4,.935,1],mat:[2.78,.573,0],
 keepsake_mallow:[2.157,0.854,1.52],keepsake_miso:[2.143,0.817,1.52],
 keepsake_sprig:[2.086,0.862,1.52],keepsake_pip:[2.157,0.807,1.511],
 keepsake_biscuit:[2.157,0.823,1.29],keepsake_poppy:[2.157,0.896,1.52],
 keepsake_mochi:[2.157,0.847,1.405],keepsake_fern:[2.029,0.837,1.46],
 keepsake_sunny:[2.157,0.88,1.087],keepsake_hazel:[2.157,0.867,1.252]
}
const roomAssets=['threshold',...Object.keys(propSizes),...new Set(Object.values(roomDefs).map(r=>r.art))]
const tilePoint=i=>({x:(i%4-1.5)*2.68,y:(Math.floor(i/4)-1)*3.14})
let indoors=null,editing=false,selection=''
function makeRoom(id){
 const def=roomDefs[id],hosts=Object.entries(def.hosts).map(([id,i])=>({id,...roomLayout.point(i)}))
 const layout=id==='house'?state.house.inside:def.layout
 const props=Object.entries(layout).map(([object,pos])=>({object,...roomLayout.point(pos)}))
 if(id==='boutique')props.find(p=>p.object==='rug').x=0
 const barriers=props.flatMap(roomLayout.barrier)
 return {id,...def,hosts,props,lit:true,routes:floorRoutes([-5.92,5.92,-4.58,5.94],barriers)}
}
function roomToolbar(){
 const ui=$('#roomUI'),targets=$('#tiles')
 document.body.classList.toggle('indoors',!!indoors)
 document.body.classList.toggle('editing',editing)
 targets.innerHTML=''
 ui.innerHTML=''
 if(!indoors)return
 const own=indoors.id==='house',studio=indoors.id==='boutique'
 const leave=btn('outside',icon('ArrowLeft',20)+'<span>'+indoors.name+'<small>Go outside</small></span>','doorLink surface','Go outside')
 const journal=btn('tasks',img('tasks'),'indoorTask surface round','Daily tasks')
 let controls=btn('map',mapArt,'indoorMap surface round','Village map')
 if(own)controls+=btn('decorate',icon('Palette',23)+'Decorate','action decorate')
 else if(studio)controls+=btn('boutique',icon('Shirt',23)+'Change look','action decorate')
 else controls+=btn('greet',icon('MessageCircleMore',21)+(indoors.present?'Chat':'Call '+villagers[indoors.owner].name),'action decorate')
 const options=indoors.owner?'<button type="button" class="surface pieceStory" aria-label="Ask '+villagers[indoors.owner].name+' about the '+indoors.item.toLowerCase()+'">'+icon('Sparkles',17,true)+villagers[indoors.owner].name+'’s '+indoors.item.toLowerCase()+'</button>':own?btn('remodel',icon('House',19)+'Exterior','surface')+btn('boutique',icon('Shirt',19)+'Look','surface'):''
 if(!editing){
  ui.innerHTML='<div class="entryway">'+leave+journal+'</div><div class="roomOptions">'+options+'</div><div class="roomActions">'+controls+'</div>'
  if(indoors.owner)ui.querySelector('.pieceStory').onclick=()=>{
   playfield.stop()
   keepsakeChat()
  }
  return
 }
 arrangement.draw(ui,targets)
}
function useObject(id){
 if(indoors?.owner){
  if(id==='keepsake_'+indoors.owner)return keepsakeChat()
  if(indoors.details[id]){
   audio.play(id==='piano'?'day':'pickup')
   playfield.celebrate(false);flash(indoors.details[id]);return
  }
 }
 if(['wardrobe','mirror','rack','vanity'].includes(id))return wardrobe()
 if(id==='bureau')return actions('tasks')
 if(id==='lamp'){indoors.lit=!indoors.lit;audio.play('tap');return}
 const lines={
  bed:'A soft quilt and a quiet moment.',books:'Mochi left a bookmark in chapter four.',
  sofa:'The cushions are still warm. Miso was here!',plush:'A little bear hug for you!',
  plant:'You gave the leaves a gentle mist.',table:'There’s a warm cup of tea for you.',
  fishbowl:'You sprinkled in a few flakes. The goldfish did a loop!',
  lilychair:'You curled up in the petals. They smell like honey.',
  pony:'Off for a gallop down Blossom Lane!',
  tub:'The rubber duck just disappeared under the bubbles.',
  gramophone:'You put on Pip’s favorite record.',
  cakecart:'A slice of strawberry cake for you and one for Mallow.',
  hideaway:'You found a little bunny asleep in your tent.',
  fireside:'You added a log. The fire crackles softly.',
  cooker:'The rolls are ready. Mind the hot tray!',
  piano:'You played the first few bars of the village waltz.'
 }
 audio.play(id==='piano'?'day':id==='gramophone'?'done':'pickup')
 playfield.celebrate(false);flash(lines[id])
}

// Embroidered motifs in rug coordinates. Each mat is drawn only once per
// visit, then projected into the floor plane underneath people and furniture.
const rugMotifs={
 mallow:'M0 9 C-23 -7 -6 -14 0 -5 C7 -14 22 -7 0 9Z',
 miso:'M3 -10 A10 10 0 1 0 9 4 A9 9 0 0 1 3 -10Z',
 sprig:'M0 -11 L3 -3 11 -3 5 2 7 10 0 5 -7 10 -5 2 -11 -3 -3 -3Z',
 pip:'M-9 -1 H9 Q8 7 0 11 Q-8 7 -9 -1 M-10 -3 Q-11 -9 -1 -9 V-12 H2 V-9 Q11 -9 10 -3Z',
 biscuit:'M-10 -9 H-5 V-5 H-2 V-9 H2 V-5 H5 V-9 H10 V0 H8 V9 H3 V4 A3 3 0 0 0 -3 4 V9 H-8 V0 H-10Z',
 poppy:'M-3 -4 C-5 -13 5 -13 3 -4 C13 -8 13 2 5 2 C12 11 1 13 0 5 C-2 13 -12 10 -5 2 C-14 3 -12 -9 -3 -4Z',
 mochi:'M-11 -8 Q-5 -10 -1 -6 V9 Q-6 5 -11 7Z M11 -8 Q5 -10 1 -6 V9 Q6 5 11 7Z',
 fern:'M-8 10 C-14 -4 1 -9 10 -10 C9 4 3 11 -6 10 L5 -4Z',
 sunny:'M-8 -9 H8 Q7 2 2 3 V6 L7 8 V10 H-7 V8 L-2 6 V3 Q-7 2 -8 -9Z',
 hazel:'M0 -11 L12 0 H8 V9 H2 V2 H-2 V9 H-8 V0 H-12Z'
}
function cottageMat(room){
 const canvas=document.createElement('canvas')
 canvas.width=700;canvas.height=482
 const c=canvas.getContext('2d')
 c.translate(350,241)
 const [cloth,trim,thread]=room.palette
 const round=['mallow','miso','poppy','fern'].includes(room.owner)
 const track=['sprig','sunny'].includes(room.owner)
 const form=new Path2D()
 if(round)form.ellipse(0,0,330,215,0,0,Math.PI*2)
 else form.roundRect(-330,-209,660,418,track?170:55)
 c.lineJoin='round';c.lineCap='round'
 c.save();c.translate(0,13)
 c.fillStyle='#974b253b';c.fill(form)
 c.translate(0,-6);c.fillStyle=trim;c.fill(form)
 c.restore()
 const dye=c.createLinearGradient(-220,-240,140,260)
 dye.addColorStop(0,thread);dye.addColorStop(.23,cloth);dye.addColorStop(1,trim)
 c.fillStyle=dye;c.fill(form)
 c.strokeStyle=trim;c.lineWidth=5;c.stroke(form)
 c.save()
 c.scale(.947,.928);c.strokeStyle=thread;c.lineWidth=9;c.stroke(form)
 c.scale(.948,.928);c.setLineDash([10,11]);c.lineWidth=4;c.stroke(form)
 c.restore()
 c.fillStyle=thread
 const motif=new Path2D(rugMotifs[room.owner])
 for(const side of [-1,1]){
  c.save();c.translate(side*209,0);c.scale(3.45,3.45);c.fill(motif);c.restore()
  for(let k=0;k<3;k++){
   c.beginPath();c.arc(side*(115+19*k),0,4+k,0,Math.PI*2);c.fill()
  }
 }
 c.save();c.scale(6.3,6.3);c.fill(motif);c.restore()
 c.clip(form)
 c.fillStyle='#fff5bd21'
 for(let i=-210;i<222;i+=6)c.fillRect(-335,i,670,2)
 return canvas
}
function paintCottage(c,left,top,scale){
 const room=indoors
 if(!room.mat)room.mat=cottageMat(room)
 const rug=room.mat
 // A wash of the weaver's colors on the wallpaper and the boards.
 c.save()
 c.translate(left+10*scale,top+9*scale);c.scale(scale,scale)
 c.fillStyle=room.palette[0]+'23';c.fillRect(-10,-9,20,6.25)
 c.fillStyle=room.palette[1]+'12';c.fillRect(-10,-2.75,20,11.75)
 c.drawImage(rug,-3.02,.19,6.04,2.22)
 c.restore()
}
function keepsakeChat(answer){
 const {owner,item,question,answers,name}=indoors,v=villagers[owner]
 const text=answer?answer[1]:question
 const marker='style="--tint:'+v.color+';--accent:'+v.accent+'"'
 const heading='<span class="speakerName" '+marker+'>'+v.name+'</span>'
 const piece='<div class="row identity">'+img('keepsake_'+owner)+'<div><b>'+item+'</b><p class="sub">'+(indoors.present?name:'Calling '+v.name+' · '+playfield.location(owner).place)+'</p></div></div>'
 const replies=answer?'':'<div class="replies">'+answers.map(([label],i)=>
  '<button type="button" class="reply" data-answer="'+i+'">'+label+icon('ChevronRight',18)+'</button>').join('')+'</div>'
 const scene='<div class="conversation cottageStory" '+marker+'>'+piece+'<div class="words"><p class="talk" aria-live="polite">'+text+'</p>'+replies+'</div></div>'
 page('keepsake',heading,scene,answer?btn('close','Back to room'):'')
 for(const b of modal.querySelectorAll('.cottageStory .reply')){
  b.onclick=()=>keepsakeChat(answers[b.dataset.answer])
 }
 if(answer)modal.querySelector('.foot button').focus({preventScroll:true})
 audio.speak(owner)
}

;
// A home belongs to this save, independently of the daily checklist.
const paintNames=['Buttercream','Rose','Sky']
const roofNames=['Coral','Mint','Lilac']
const paintColors=['#ffe5ac','#ffa8b7','#9ad7df'],roofColors=['#fa746c','#61d9b2','#ae91e7']
const furniture={
 bed:['Bed',0,21],rug:['Rug',0,25],plant:['Plant',0,14],plush:['Teddy',0,14],
 sofa:['Sofa',45,23],lamp:['Lamp',20,14],table:['Table',30,19],books:['Bookshelf',50,19],
 ...extraFurniture
}
let lookDraft,houseDraft
function setupVillage(){
 state.closet??=[]
 // Old saves carry the earlier style IDs. Replace the equipped look once,
 // without changing the wardrobe, account, routines or village progress.
 const old=state.look
 if(!old||!lookbook.some(p=>p.style===old.style)){
  const index=old?.body===1||[1,3,7].includes(old?.style)?2:old?.style===5?1:0
  const next=sampleLook(index)
  if(old){
   for(const key of ['skin','hair','hat','outfit']){
    if(Number.isInteger(old[key])&&Avatar.choices[key][old[key]])next[key]=old[key]
   }
   if(Number.isInteger(old.cut)&&tailoring[old.cut])next.cut=old.cut
  }
  state.look=next
  if(old||state.introSeen)G.save()
 }else if(old.tall){
  state.look={...old,tall:false}
  G.save()
 }
 $('#life').innerHTML=btn('house',icon('House',18)+' Home','surface','My home')+btn('boutique',icon('Shirt',18)+' Look','surface','Change my look')
}
function homeFrame(o=state.house){
 return o.phase<2?o.phase:o.phase===2?2+o.wall:5+o.wall+3*o.roof
}
function previewAvatar(canvas,look){
 const ctx=canvas.getContext('2d')
 ctx.clearRect(0,0,canvas.width,canvas.height)
 ctx.drawImage(Avatar.portrait(look),0,0,canvas.width,canvas.height)
}
function palette(key,choices,selected){
 return '<div class="swatches">'+choices.map(({name,color},i)=>btn('color:'+key+'-'+i,
  i===selected?icon('Check',18):'','swatch',name,`style="--paint:${color}" title="${name}" aria-pressed="${i===selected}"`)).join('')+'</div>'
}
function lifeAction(act,id){
 const h=state.house
 switch(act){
 case 'boutique':wardrobe();break
 case 'house':playfield.visitHome();break
 case 'outside':playfield.leave();break
 case 'greet':playfield.greet();break
 case 'decorate':case 'deselect':playfield.decorate(true);break
 case 'planRoom':playfield.planRoom();break
 case 'undoDecor':arrangement.undo();break
 case 'shelf':arrangement.scroll(+id);break
 case 'finishDecor':playfield.decorate(false);break
 case 'remodel':homeBuilder(true);break
 case 'choose':playfield.decorate(true,id===selection?'':id);audio.play('tap');break
 case 'putaway':arrangement.move(selection,null);break
 case 'rotatePiece':arrangement.rotate(+id);break
 default:
  if(!boutiqueAction(act,id))buildingAction(act,id)
 }
}

// Buying one cut unlocks it on every character and in all six fabrics.
const tailoring=[
 ['Starter',0],['Daisy dress',60],['Bear hoodie',75],['Sailor dress',100],
 ['Berry pinafore',90],['Trail jacket',120],['Café apron',85],
 ['Clover denim',0],['Sun dress',0],['Apple tee',0]
]
const lookbook=pocketPoses.looks
function sampleLook(i){
 const {name,...look}=lookbook[i]
 return look
}
const ownsCut=id=>tailoring[id]?.[1]===0||state.closet.includes(id)
const outfitName=look=>look.cut?tailoring[look.cut][0]:look.body?'Star shirt':'Overalls'
const tabsFor=(act,labels,active)=>'<div class="tabs rail">'+labels.map((label,i)=>btn(act+':'+i,label,i===active?'on':'',label,'aria-pressed="'+(i===active)+'"')).join('')+'</div>'
let fittingTab=0,returnShop='',savingLook=false
function swatchLine(key,label){
 const list=Avatar.choices[key],n=lookDraft[key]
 return '<div class="choice"><div class="row"><b class="grow">'+label+'</b><span class="sub">'+list[n].name+'</span></div>'+palette(key,list,n)+'</div>'
}
function wardrobe(reset=true,cut,back=''){
 if(reset){
  fittingTab=cut==null?0:2
  lookDraft={...state.look}
  returnShop=back
  if(cut!=null)lookDraft.cut=cut
 }
 const d=lookDraft,art=[]
 const selected=lookbook.findIndex(({name,...p})=>Object.keys(p).every(k=>p[k]===d[k]))
 const owned=ownsCut(d.cut)
 const tile=(action,name,look,chosen,meta='',face=false)=>{
  art.push({look,face})
  return btn(action,'<canvas width="220" height="200" aria-hidden="true"></canvas><b>'+name+'</b>'+meta+
   (chosen?'<span class="choiceMark">'+icon('Check',13)+'</span>':''),
   'styleTile'+(chosen?' chosen':''),name,'aria-pressed="'+chosen+'"')
 }
 const tools=tabsFor('fittingTab',['Samples','Face','Clothes'],fittingTab)
 const chip=owned?'':cost(tailoring[d.cut][1])
 let detail='<div class="fitting"><div class="doll"><canvas id="doll" width="512" height="512" aria-label="Outfit preview"></canvas>'+
 '<span class="dollLabel">'+outfitName(d)+chip+'</span>'+cost(state.coins)+'</div><div class="lookOptions">'+tools
 if(fittingTab===0){
  const cards=lookbook.map((look,i)=>tile('sampleLook:'+i,look.name,look,i===selected,'<small>'+outfitName(look)+'</small>'))
  detail+='<div class="fitSamples starters">'+cards.join('')+'</div>'
 }else if(fittingTab===1){
  detail+='<div class="fitSamples faceTiles">'+lookbook.map(({name,style,body})=>
   tile('color:style-'+style,name,{...d,body,style,hat:1},style===d.style,'',true)).join('')+'</div>'
  detail+=swatchLine('skin','Skin tone')+swatchLine('hair','Hair color')
 }else{
  detail+='<div class="wardrobeCuts">'+tailoring.map(([name,price],i)=>
    btn('tryCut:'+i,'<span>'+outfitName({...d,cut:i})+'</span>'+(ownsCut(i)?icon('Check',14):cost(price)),
     'cutChip'+(i===d.cut?' chosen':''),name,'aria-pressed="'+(i===d.cut)+'"')).join('')+'</div>'
  detail+=swatchLine('outfit','Fabric color')+'<div class="choice"><div class="row"><b>Headwear</b></div>'+tabsFor('headpiece',Avatar.choices.hat.map((v,i)=>i===1&&d.style>=9?'No hat':v.name),d.hat)+'</div>'
 }
 detail+='</div></div>'
 const buy=btn('confirmCut','Buy & wear '+cost(tailoring[d.cut][1]),'action gold')
 page('look',icon('Shirt',26)+'My look',detail,
    btn('shuffle','Surprise me','action light')+(owned?btn('wear','Save look'):buy),returnShop,false)
 previewAvatar($('#doll'),d)
 modal.querySelectorAll('.styleTile canvas').forEach((canvas,i)=>{
   const {face,look}=art[i],src=Avatar.portrait(look)
   const ctx=canvas.getContext('2d')
   if(face)ctx.drawImage(src,66,52,380,345,0,0,220,200)
   else ctx.drawImage(src,20,28,472,429,0,0,220,200)
 })
}
async function wearDraft(buying){
 if(savingLook)return
 const next={...lookDraft},cut=next.cut,price=tailoring[cut]?.[1]
 if(!ownsCut(cut)&&(!buying||state.coins<price))return
 const button=modal.querySelector(buying?'[data-do="payTailor"]':'[data-do="wear"]')
 const draft=lookDraft
 savingLook=true
 const original=button.innerHTML
 button.disabled=true;button.textContent='Trying on…'
 try{
  // Fetch the exact walking poses before spending any coins.
  await Avatar.paint(next)
  if(!button.isConnected||!modal.open||draft!==lookDraft)return
  const pay=!ownsCut(cut)
  if(pay){
   if(!buying||state.coins<price)return
   state.coins-=price;state.closet.push(cut)
  }
  state.look=next;G.save();hud()
  await playfield.setLook()
  closePanel();playfield.celebrate(false);audio.play(pay?'buy':'done')
  flash(pay?outfitName(next)+' added to your wardrobe!':'Look saved!')
 }catch{
  flash('Couldn’t load this outfit. Please try again.')
 }finally{
  button.disabled=false;button.innerHTML=original;savingLook=false
 }
}
let furnishingOrigin='',furnishingPlan=null
function boutiqueAction(act,id,plan=null){
 const h=state.house,d=lookDraft
 switch(act){
 case 'sampleLook':{
  if(!lookbook[+id])return true
  lookDraft=sampleLook(+id);break
 }
 case 'fittingTab':fittingTab=+id;break
 case 'tryCut':d.cut=+id;break
 case 'headpiece':d.hat=+id;break
 case 'color':{
  const [key,n]=id.split('-')
  if(key==='style'){
   const next=lookbook.find(p=>p.style===+n)
   if(!next)return true
   d.style=next.style;d.body=next.body
   break
  }
  if(!['hair','skin','outfit'].includes(key)||!Avatar.choices[key][+n])return true
  d[key]=+n;break
 }
 case 'shuffle':{
  const random=n=>Math.floor(Math.random()*n)
  const base=lookbook[random(lookbook.length)]
  d.style=base.style;d.body=base.body
  for(const key of ['skin','hair','hat','outfit'])d[key]=random(Avatar.choices[key].length)
  const cuts=tailoring.map((_,i)=>i).filter(ownsCut)
  d.cut=cuts[random(cuts.length)]
  break
 }
 case 'wear':wearDraft(false);return true
 case 'confirmCut':{
  const [name,price]=tailoring[d.cut]
  if(ownsCut(d.cut))return true
  if(price>state.coins){flash('Earn '+(price-state.coins)+' more coins to buy this outfit.');return true}
  page('tailor',icon('Shirt',23)+'Buy & wear?', '<div class="stack center"><div class="doll"><canvas width="512" height="512" id="doll"></canvas></div><h2>'+name+'</h2>'+
    '<p>Keep all six colors for all three characters. You’ll have '+(state.coins-price)+' coins left.</p></div>',
    btn('fittingBack','Keep trying','action light')+btn('payTailor','Buy '+cost(price),'action gold'),'fittingBack')
  previewAvatar($('#doll'),d);return true
 }
 case 'payTailor':wearDraft(true);return true
 case 'fittingBack':break
 case 'purchase':case 'furnishBuy':{
  if(!Object.hasOwn(furniture,id))return true
  const [name,price]=furniture[id]
  if(!price||h.owned.includes(id))return true
  if(state.coins<price){flash('Earn '+(price-state.coins)+' more coins to buy this.');return true}
  furnishingPlan=plan
  const other=plan?.other
  const details=plan===null?'Drag it from the shelf to arrange your room.':
   other?'This puts the '+furniture[other][0].toLowerCase()+' back on your shelf.':'It’ll go right where you dropped it.'
  furnishingOrigin=act==='purchase'?'close':'department:2'
  page('confirmBuy','Buy '+name.toLowerCase()+'?', '<div class="stack center empty itemConfirm">'+img(id)+'<p>'+
   details+
   '</p><p class="sub">You’ll have '+(state.coins-price)+' coins left.</p></div>',btn(furnishingOrigin,'Cancel','action light')+btn('buyHome:'+id,'Buy '+cost(price),'action gold'))
  return true
 }
 case 'buyHome':{
  if(view!=='confirmBuy'||!Object.hasOwn(furniture,id))return true
  const [name,price]=furniture[id]
  if(!price||h.owned.includes(id)||price>state.coins)return true
  h.owned.push(id);state.coins-=price;audio.play('buy')
  if(furnishingOrigin==='close'&&editing){
   closePanel()
   if(furnishingPlan!=null)arrangement.move(id,furnishingPlan)
   else{G.save();playfield.decorate(true,id)}
  }else{G.save();shop(false,false,2);flash(name+' added to your collection!')}
  hud()
  return true
 }
 case 'placeFurniture':
  if(h.owned.includes(id))playfield.planRoom(id)
  return true
 default:return false
 }
 wardrobe(false);audio.play('tap')
 return true
}

;
// Three views share the same model. A first build changes the plot as it
// grows, a renovation keeps the current cottage intact, and paint is free.
const buildNames=['Foundation','Walls','Roof']
let buildView=0

function refreshHomeBadge(){
 const ready=G.readyToBuild()
 document.body.classList.toggle('canBuild',ready)
 const home=$('#life [data-do="house"]')
 if(home)home.setAttribute('aria-label',ready?'My home, ready to build':'My home')
}

function buildMaterials(key){
 const labels=key==='wall'?paintNames:roofNames
 const colors=key==='wall'?paintColors:roofColors
 return '<div role="group" aria-label="'+(key==='wall'?'Wall paint':'Roof color')+'" class="material">'+
  labels.map((name,i)=>btn('finish:'+key+'-'+i,'<i style="background:'+colors[i]+'"></i>'+name,
   houseDraft[key]===i?'choiceBtn chosen':'choiceBtn',name,'aria-pressed="'+(houseDraft[key]===i)+'"')).join('')+'</div>'
}

function buildProgress(p,phase){
 const step=G.stages[phase]
 const paid=phase<p.phase
 const today=p.stamps.includes(state.date)
 // Each line is also a shortcut to the place where that resource is earned.
 function item(action,art,title,n,goal,hint,price=false){
  const settled=paid&&price
  const complete=n>=goal||settled
  const progress=settled?'Paid':price?n.toLocaleString():Math.min(n,goal)+' / '+goal
  return btn(action,'<i>'+art+'</i><span class="grow"><strong>'+title+'</strong><small>'+hint+'</small></span>'+
   '<b class="'+(complete?'enough':'')+'">'+(complete?icon('Check',14):'')+progress+'</b>'+icon('ChevronRight',15),'workItem')
 }
 const wood='<svg aria-hidden="true" viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="#aa6333" stroke-linecap="round" stroke-linejoin="round">'+
  '<g transform="rotate(-21 16 16)"><path d="M3 11h26v13H3z" fill="#eda859"/><path d="M3 11l5-5h22l-1 5z" fill="#ffdc8e"/>'+
  '<path d="M3 17.5h26M7 14h8m3 0h2M14 21h9" stroke-width="1.7"/></g></svg>'
 const days=today?'Today’s stamp earned':'Check a task on a new day'
 return '<div class="workList">'+
  item('tasks',icon('CalendarCheck',23),'Active days',p.days,step.days,days)+
  item('tasks',wood,'Planks',p.planks,step.planks,'1 per task, 2 per daily gift')+
  item('friends',icon('Heart',22,true),'Friendship hearts',p.hearts,step.hearts,'First chat per friend each day')+
  item('tasks',img('coin'),'Your coins',state.coins,step.price,'This step costs '+step.price,true)+'</div>'
}

function renovationCard(p){
 const title=p?'Your renovation':'Renovate your cottage'
 const note=p?(G.readyToBuild()?'Ready to build':'In progress')+' · '+buildNames[p.phase]:'Earn a wardrobe for your room'
 return btn(p?'buildingPlan':'renovate',img('wardrobe')+'<span class="grow"><b>'+title+'</b><small>'+note+'</small></span>'+icon('ChevronRight',18),'renovationCard')
}

function homeBuilder(remodel=false,keep=false){
 const h=state.house,p=h.project
 if(!keep){
  const source=remodel?h:p
  houseDraft={wall:source.wall,roof:source.roof,phase:source.phase}
  buildView=source.phase
 }
 const phase=buildView,active=phase===houseDraft.phase
 const renovation=h.phase===3
 const title=remodel?'Exterior':renovation?'Renovation':'My home'
 let body='<section class="buildBook">'
 if(!remodel){
  body+='<div class="tabs buildSteps" aria-label="Building steps">'+buildNames.map((name,i)=>
   btn('buildingStep:'+i,(i<p.phase?icon('Check',15):'')+name,i===phase?'on':'',name,'aria-pressed="'+(i===phase)+'"')).join('')+'</div>'
 }
 body+='<div class="building buildScene step'+phase+'">'+img('sun')+'<canvas width="528" height="528" id="buildPreview" aria-label="'+(buildNames[phase]||'Cottage')+' preview"></canvas></div>'
 if(active&&(phase===1||remodel))body+=buildMaterials('wall')
 if(active&&(phase===2||remodel))body+=buildMaterials('roof')
 let footer
 if(remodel){
  if(!h.owned.includes('wardrobe'))body+=renovationCard(p)
  footer=btn('construct','Save changes')
 }else{
  let tip
  if(phase<p.phase)tip='All done! Your work counts toward the next step, too.'
  else if(phase>p.phase)tip='A peek ahead. Finish the '+buildNames[p.phase].toLowerCase()+' first. Only coins are spent.'
  else if(G.readyToBuild())tip=['I’ve marked out the corners. Let’s lay those boards!','The frame is ready. Which paint should I open?','Last step! Choose the roof and I’ll fetch the ladder.'][phase]
  else if(p.days<G.stages[phase].days&&p.stamps.includes(state.date))tip='Check a task another day for your next stamp. Gaps are fine!'
  else if(phase===0)tip='We’ll build over six active days. Take breaks anytime. Only coins are spent.'
  else tip='Your days, planks and hearts carry over. Only coins are spent.'
  body+='<div class="hazelNote">'+portrait('hazel')+'<p>'+tip+'</p></div>'+buildProgress(p,phase)
  if(active){
   const text=['Lay foundation','Build walls',renovation?'Finish renovation':'Finish home'][phase]
   footer=btn('construct',text+cost(G.stages[phase].price),'action','',G.readyToBuild()?'':'disabled')
  }else footer=btn('buildingStep:'+p.phase,icon('ArrowLeft',17)+'Back to '+buildNames[p.phase].toLowerCase())
 }
 if(!renovation)footer=btn('planRoom',icon('Palette',18)+'Plan room','action light')+footer
 page('build',icon('House',24)+title,body+'</section>',footer,renovation&&!remodel?'remodel':'',keep)
 playfield.previewBuilding($('#buildPreview'),homeFrame({...houseDraft,phase:Math.min(3,phase+1)}))
}

function buildingAction(act,id){
 const h=state.house
 switch(act){
 case 'buildingPlan':if(h.project)homeBuilder();break
 case 'buildingStep':
  if(!h.project||!G.stages[+id])return
  buildView=+id;homeBuilder(false,true);audio.play('tap');break
 case 'renovate':{
  const goal=G.stages[G.stages.length-1],total=G.stages.reduce((n,s)=>n+s.price,0)
  page('renovate',icon('House',24)+'Renovate',
   '<div class="stack center empty renovation">'+img('wardrobe')+'<h2>Hazel’s wardrobe</h2>'+
   '<p>Build a new exterior over '+goal.days+' active days to earn this wardrobe. Place it at home to change outfits.</p>'+
   '<p>Earn '+goal.planks+' planks and '+goal.hearts+' friendship hearts. The three steps cost '+total+' coins in all. Pay as you build.</p>'+
   '<p class="sub">Your home stays open and your furniture stays put. The new exterior goes up when you finish the roof.</p></div>',
   btn('remodel','Back','action light')+btn('startRenovation','Start project'),'remodel')
  break
 }
 case 'startRenovation':
  if(G.startRenovation()){refreshHomeBadge();homeBuilder();audio.play('done')}
  break
 case 'finish':{
  const [key,v]=id.split('-')
  if(!['wall','roof'].includes(key)||![0,1,2].includes(+v))return
  houseDraft[key]=+v;homeBuilder(houseDraft.phase===3,true);audio.play('tap');break
 }
 case 'construct':{
  if(view!=='build'||!houseDraft||buildView!==houseDraft.phase)return
  const {phase,wall,roof}=houseDraft,renovation=h.phase===3
  if(!G.construct(phase,wall,roof))return
  hud();audio.play(phase===2?'day':'done')
  if(phase===3){closePanel();flash('Exterior updated!');break}
  if(phase===2){
   closePanel()
   if(renovation){
    playfield.decorate(true,'wardrobe')
    flash('Renovation complete! Place your new wardrobe.')
   }else{
    playfield.enter('house')
    flash('Welcome home!')
   }
  }else{
   homeBuilder()
   flash(phase===0?'Foundation laid!':'Walls complete!')
  }
  break
 }
 }
}

;
// A short conversation over the live village. Only Play applies edits to the
// arrival card. The story can be skipped or replayed without changing a look.
window.openingStory=(()=>{
 const scenes=[
  ['mallow','Mail','Oh! Your letter arrived just in time. I’m Mallow. We saved you a sunny spot for a cottage on Blossom Lane, just across the bridge.'],
  ['pip','BookOpen','Pip here, village shopkeeper! I brought you a journal. Add your real routines under <strong>Tasks</strong>. Check each one off when you do it to earn <strong>20 coins</strong>.'],
  ['mallow','Heart','If getting started feels hard, come talk to me. Choose <strong>Ask for help</strong> before you start. We’ll take the first step together, and you’ll earn <strong>10 extra coins</strong> when you finish.'],
  ['pip','House','Tap to walk or pick a stop on the <strong>Map</strong>. Open <strong>Home</strong> to build over six active days. Tasks earn planks, chats earn hearts, and coins pay for each step.']
 ]
 let panel=null,step=0,chosen=0,name=''
 const clover='<svg viewBox="0 0 70 70" aria-hidden="true">'+[0,90,180,270].map(a=>'<path transform="rotate('+a+' 35 35)" fill="'+(a%180?'#57bb89':'#49a16a')+'" d="M33 33C23 34 3 30 5 17Q6 7 14 8 Q18 0 26 5Q35 9 33 33"/>').join('')+'<circle cx="35" cy="35" r="6" fill="#ffd765"/></svg>'
 const control=(id,label,css,title='')=>'<button type="button" class="ic-'+css+'" data-story="'+id+'"'+(title?' aria-label="'+title+'"':'')+'>'+label+'</button>'
 function sound(){
  const b=panel.querySelector('[data-story="sound"]')
  b.innerHTML=icon(state.sound?'Volume2':'VolumeX',21)
  b.setAttribute('aria-label',state.sound?'Mute music and voices':'Hear music and voices')
  b.setAttribute('aria-pressed',state.sound)
 }
 function start(replay=false){
  if(panel||(!replay&&state.introSeen))return
  if(modal.open)closePanel()
  playfield.stop()
  step=0;chosen=state.introSeen?-1:0
  name=state.name||''
  panel=document.createElement('dialog')
  panel.id='opening'
  panel.setAttribute('aria-label','Welcome to Clover Cove')
  panel.innerHTML='<div class="ic-top">'+control('sound','','mini')+control('skip','Skip '+icon('ChevronRight',18),'skip')+'</div>'+
   '<div class="ic-title">'+clover+'Clover Cove</div>'+
   '<section class="ic-stage" aria-live="polite"></section>'
  panel.addEventListener('click',click)
  panel.addEventListener('cancel',ev=>{ev.preventDefault();finish(false)})
  panel.addEventListener('keydown',ev=>{
   if(ev.target.tagName==='INPUT'){
    if(ev.key==='Enter'&&!ev.isComposing){ev.preventDefault();finish(true)}
    return
   }
   if(ev.key==='ArrowRight'&&step<scenes.length){ev.preventDefault();go(1)}
   else if(ev.key==='ArrowLeft'&&step>0){ev.preventDefault();go(-1)}
  })
  document.body.append(panel)
  document.body.classList.add('telling')
  $('#village').inert=true
  sound()
  panel.showModal()
  present()
 }
 function go(direction){
  if(step===scenes.length)name=panel.querySelector('input').value
  if(step+direction>scenes.length){finish(true);return}
  step=Math.max(0,step+direction)
  present()
 }
 function present(){
  const last=step===scenes.length
  panel.classList.toggle('arrive',last)
  const scene=scenes[step]
  document.body.dataset.storyFocus=last?'arrive':scene[0]
  const stage=panel.querySelector('.ic-stage')
  let content
  if(last){
   content='<div class="ic-custom"><h2>Meet your villager</h2><label for="ic-name">What should we call you?</label>'+
    '<input id="ic-name" placeholder="Your name (optional)" maxlength="25" autocomplete="off" enterkeyhint="done">'+
    '<div class="ic-looks" role="group" aria-label="Choose your villager">'+pocketPoses.looks.map(({name:title},i)=>
    control('look'+i,'<span>'+title+'</span>'+icon('Check',19),'look')).join('')+
    '</div><p>'+(state.introSeen?control('keep','Keep my current look','keep'):'Change your style anytime in Look.')+'</p></div>'
  }else{
   const [speaker,emblem,line]=scene
   const v=villagers[speaker]
   content='<div class="ic-voice" style="--speaker:'+v.accent+'">'+portrait(speaker)+
    '<h2>'+v.name+'</h2><span>'+icon(emblem,19,emblem==='Heart')+'</span></div>'+
    '<p class="ic-line">'+line+'</p>'
   if(step===0)content+='<span class="ic-loot ic-letter" aria-hidden="true"><svg viewBox="0 0 80 62"><rect x="4" y="6" width="72" height="50" rx="7" fill="#fbd79b" stroke="#fff5d6" stroke-width="4"/><path d="M6 51L36 28Q40 24 45 28L74 51Q72 55 67 55H14Q8 55 6 51" fill="#ffebb5"/><path d="M6 10L34 36Q40 41 47 36L74 10Q71 6 66 6H14Q8 6 6 10" fill="#fff8dd"/><circle cx="40" cy="33" r="11" fill="#ff8c87" stroke="#e76568" stroke-width="2"/><path d="M40 39C25 29 36 24 40 30C45 24 55 29 40 39" fill="#ffe8bd"/></svg></span>'
   if(step===1)content+='<span class="ic-loot" aria-hidden="true">'+img('tasks')+img('coin')+'</span>'
   if(step===2)content+='<span class="ic-loot" aria-hidden="true">'+img('friends')+'</span>'
   if(step===3)content+='<span class="ic-loot" aria-hidden="true">'+img('sofa')+'</span>'
  }
  const foot='<div class="ic-foot">'+(step?control('back',icon('ArrowLeft',20),'mini','Back'):'')+
   '<div class="ic-trail" aria-label="Page '+(step+1)+' of '+(scenes.length+1)+'">'+
   [...scenes,0].map((_,i)=>'<i class="'+(i===step?'ic-now':i<step?'ic-done':'')+'"></i>').join('')+'</div>'+
   control('next',(last?'Play':'Next')+icon('ArrowRight',19),'next')+'</div>'
  stage.innerHTML='<div class="ic-paper">'+content+foot+'</div>'
  if(last){
   stage.querySelector('input').value=name
   const buttons=stage.querySelectorAll('.ic-look')
   buttons.forEach((el,i)=>{
    const art=Avatar.portrait(sampleLook(i))
    art.setAttribute('aria-hidden','true')
    el.prepend(art)
   })
   select(chosen)
   audio.play('open')
  }else audio.speak(scene[0])
  stage.querySelector('.ic-next').focus({preventScroll:true})
  panel.scrollTop=0
 }
 function select(which){
  chosen=which
  panel.querySelectorAll('.ic-look').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===which)))
  panel.querySelector('.ic-keep')?.setAttribute('aria-pressed',String(which===-1))
 }
 function click(ev){
  const action=ev.target.closest('[data-story]')?.dataset.story
  if(action==='sound'){
   state.sound=!state.sound
   audio.setEnabled(state.sound);soundBtn();sound();G.save()
   if(step<scenes.length)audio.speak(scenes[step][0])
   else audio.play('tap')
  }
  if(action==='skip')finish(false)
  if(action==='next')go(1)
  if(action==='back')go(-1)
  if(action==='keep')select(-1)
  if(/^look[0-2]$/.test(action)){select(+action.slice(-1));audio.play('tap')}
 }
 function finish(commit){
  if(!panel)return
  if(commit){
   state.name=panel.querySelector('input').value.trim()
   if(chosen>=0){
    const old=state.look,next=sampleLook(chosen)
    state.look=next
    playfield.setLook().catch(()=>{
     if(state.look===next){
      state.look=old;G.save();flash('Couldn’t load that look. Try again in Look.')
     }
    })
   }
  }
  state.introSeen=true
  G.save()
  panel.close()
  panel.remove()
  panel=null
  $('#village').inert=false
  delete document.body.dataset.storyFocus
  document.body.classList.remove('telling')
  if(commit){playfield.celebrate(true);audio.play('day')}
 }
 return {start,get active(){return !!panel}}
})()

;
// All pairings and payment records belong to the active player's save.
// Only IDs are stored. A helper never needs a copy of a private task.
const villageHelp=(()=>{
 const bonus=10
 const voices={
  mallow:['I’ll sit beside you.','Let’s take one stitch at a time. Pick the part that feels kindest to start with.','You did it, stitch by stitch!'],
  miso:['Let’s earn a nap.','Give this one minute. I’ll test the cushions while you get started.','Five stars. Time for a nap.'],
  sprig:['Ready, co-pilot?','Count down from three and try the very first move. I’ll keep the runway clear!','Perfect landing, co-pilot!'],
  pip:['A quick stock check!','Find one thing you’ll need and set it within reach. I’ll mind the till.','A tidy bit of work!'],
  biscuit:['I’ll copy you!','Show me one tiny step. Even a hoof-sized one. I’ll do a hop for each step!','We did it! Hop hop HOP!'],
  poppy:['The curtain rises!','Put on your favorite song. Let the first note be your cue to begin, darling!','Bravo! A bouquet for you!'],
  mochi:['I found a clue.','Finish this sentence out loud. “The very first thing I need to do is…”','Case closed. Nicely done.'],
  fern:['Let’s try a little experiment.','Guess how long just the first part will take. Try it and see how close you were.','A most successful experiment!'],
  sunny:['On your marks, champ!','Choose a tiny finish line you can reach in thirty seconds. I’ll cheer from here!','AND THE CROWD GOES QUACK!'],
  hazel:['I’ve got the toolbox.','Clear just enough space to get going. One good square of workbench will do.','Good work. Tools down!']
 }
 const starters=[
  [/\b(drink|hydrate|water bottle)\b/i,'Put a glass of water within reach and take one sip.'],
  [/\b(water|mist)\b.*\b(plants?|garden|flowers?)\b/i,'Check the soil in the first pot with a fingertip.'],
  [/\bmake\b.*\bbed\b/i,'Pull the blanket up to the pillows on just one side.'],
  [/\b(walk|run|jog|workout|exercise)\b/i,'Put on your shoes and take a few easy steps.'],
  [/\b(tidy|declutter|clean up|organize)\b/i,'Pick one thing that’s out of place and put it away.'],
  [/\b(brush|floss)\b.*\bteeth\b/i,'Get your toothbrush or floss out and stand by the sink.'],
  [/\b(read|study|revise)\b/i,'Open to the right page and read the first sentence.'],
  [/\b(wash|do)\b.*\bdishes\b/i,'Start by rinsing a single cup or plate.'],
  [/\blaundry\b/i,'Gather just one pile of clothes to start.'],
  [/\b(email|reply|respond|write)\b/i,'Open a draft and write one rough sentence. You can polish it later.'],
  [/\b(cook|prepare|make)\b.*\b(dinner|lunch|breakfast|food)\b/i,'Set out the first ingredient.'],
  [/\b(pack|prepare)\b.*\b(bag|backpack|suitcase)\b/i,'Open your bag and put in the one thing you really need.']
 ]
 const available=id=>Object.hasOwn(voices,id)&&(id!=='biscuit'||G.state.biscuit)
 const pairing=id=>{
  const record=G.state.helpers
  const pick=record?.date===G.state.date&&record.picks['task-'+id]
  return pick&&available(pick.friend)?pick:null
 }
 const eligible=t=>!G.state.earned.includes(t.id)&&!G.state.done.includes(t.id)&&!pairing(t.id)?.paid
 const flag=(label,amount=false)=>'<span class="grow">'+label+'</span>'+(amount?'<span class="helpExtra">'+img('coin')+'+'+bonus+'</span>':'')+icon('ChevronRight',16)
 function chatButton(friend){
  if(!available(friend))return ''
  return btn('help:'+friend,icon('PawPrint',18)+flag('Ask for help',G.today().some(eligible)),'helpBar')
 }
 function journalBar(){
  const today=G.today()
  if(!today.length)return ''
  const n=today.filter(t=>pairing(t.id)&&eligible(t)).length
  const open=today.some(eligible)
  if(!open&&!today.some(t=>pairing(t.id)))return ''
  const label=n?'Helpers today · '+n:open?'Ask a neighbor':'Today’s helpers'
  return btn('help',img('friends')+flag(label,open),'helpBar')
 }
 function tag(task){
  const p=pairing(task.id)
  if(!p)return ''
  const v=villagers[p.friend]
  return '<span class="helpTag" style="color:'+v.accent+'">'+icon(v.symbol,13)+' '+v.name+(p.paid?' · +10 earned':' · +10 bonus')+'</span>'
 }
 const where=(task,friend='')=>[G.state.date,task.id,friend].join('|')
 const helperTitle=()=>icon('PawPrint',23)+'Task helpers'
 const journalButton=()=>btn('tasks','Today’s tasks','action light')
 function chooseTask(friend){
  if(friend&&!available(friend))return
  const today=G.today()
  const pending=today.filter(eligible)
  const finished=today.filter(t=>pairing(t.id)?.paid)
  const ready=pending.length>0
  let body='<div class="helpList">'
  if(friend)body+='<div class="row">'+portrait(friend)+'<div class="grow"><h3>'+villagers[friend].name+'</h3><p class="sub">'+villagers[friend].role+'</p></div></div>'
  if(ready){
   body+='<p class="sub">'+(friend?'Pick a task for '+villagers[friend].name+'.':'Choose a task, then pick a neighbor.')+' Your first check today earns 20 coins plus 10 for teaming up.</p>'
   for(const task of pending){
    const p=pairing(task.id),v=p&&villagers[p.friend]
    const subtitle=v?(friend&&friend!==p.friend?'Replace '+v.name:'With '+v.name):task.period
    const next=friend?'helpPick':p?'helpShow':'helpTask'
    body+=btn(next+':'+where(task,friend),(p?portrait(p.friend):'<span class="helpBlank">'+icon('Plus',20)+'</span>')+
     '<div class="grow"><strong>'+esc(task.title)+'</strong><p class="sub">'+subtitle+'</p></div>'+icon('ChevronRight',17),'row friend')
   }
  }else body+='<p class="sub">'+(today.length?'You’ve earned every task reward for today. Ask again tomorrow or add a new task.':'Add a task for today to team up with a neighbor.')+'</p>'
  if(finished.length){
   body+='<h3>Bonuses earned today</h3>'
   for(const t of finished){
    const f=pairing(t.id).friend
    body+='<div class="row tile">'+portrait(f)+'<div class="grow"><strong>'+esc(t.title)+'</strong><p class="sub">'+villagers[f].name+' · '+voices[f][2]+'</p></div><span class="helpExtra">'+img('coin')+'+10</span></div>'
   }
  }
  page('helpers',helperTitle(),body+'</div>',ready?'':journalButton()+btn('add','Add task'),friend?'helpChat':'tasks')
 }
 function chooseFriend(task){
  const p=pairing(task.id)
  let body='<div class="helpList"><p>'+esc(task.title)+'</p><p class="sub">Pick one helper for today. You can ask them to help with other tasks too.</p><div class="helpFriends">'
  for(const [id,v] of Object.entries(villagers)){
   if(!available(id))continue
   body+=btn('helpPick:'+where(task,id),portrait(id)+'<span>'+v.name+'</span>'+(id===p?.friend?icon('Check',16):''),'helpFriend')
  }
  page('helpers','Pick a helper',body+'</div></div>',p?btn('helpDrop:'+where(task),'Remove helper','action light'):'','help')
 }
 function show(task,friend){
  const v=villagers[friend],voice=voices[friend]
  const start=starters.find(([match])=>match.test(task.title))
  const line=start?voice[0]+' '+start[1]:voice[1]
  const panel='<div class="helpList"><p>'+esc(task.title)+'</p><div class="row">'+portrait(friend)+'<div class="grow"><h3 style="color:'+v.accent+'">'+v.name+'</h3><p class="sub">'+v.role+'</p></div></div>'+
   '<p class="helpTip" style="--tint:'+v.color+'">'+esc(line)+'</p><p class="sub">Check this off when you’re done in real life. You’ll earn 30 coins, including your 10-coin helper bonus.</p></div>'
  page('helpers','Teamed up!',panel,btn('helpTask:'+where(task),'Change helper','action light')+btn('tasks','Today’s tasks'),'help')
  audio.speak(friend)
 }
 function act(act,id){
  if(act==='help')return chooseTask(id)
  if(act==='helpChat')return chatPage(currentTopic)
  const [date,taskId,friend]=String(id).split('|')
  const task=G.today().find(t=>t.id===taskId)
  if(!task||date!==G.state.date||!eligible(task))return chooseTask()
  if(act==='helpTask')return chooseFriend(task)
  if(act==='helpShow')return pairing(taskId)?show(task,pairing(taskId).friend):chooseFriend(task)
  if(act==='helpDrop'){
   if(pairing(taskId)){delete G.state.helpers.picks['task-'+taskId];G.save();hud()}
   return chooseTask()
  }
  if(act==='helpPick'&&available(friend)){
   if(G.state.helpers?.date!==date)G.state.helpers={date,picks:{}}
   G.state.helpers.picks['task-'+taskId]={friend,paid:false}
   G.save();hud();show(task,friend)
  }
 }
 function reward(id,earned){
  if(earned!==20||!G.today().some(t=>t.id===id))return
  const p=pairing(id)
  if(!p||p.paid||!G.state.done.includes(id)||!G.state.earned.includes(id))return
  p.paid=true
  G.state.coins+=bonus
  G.save()
  const message='+'+(earned+bonus)+' coins! '+villagers[p.friend].name+' · '+voices[p.friend][2]
  return {bonus,message}
 }
 const payout = task => 20 + (pairing(task.id) ? bonus : 0)
 return {chatButton,journalBar,tag,reward,act,payout}
})()

;
// The sun follows local time. Everything else moves in village coordinates,
// so a glowing window or a butterfly stays in place as the camera follows you.
const paintAmbience=(()=>{
 const tau=2*Math.PI, sin=Math.sin, cos=Math.cos
 const fade=(from,to,x)=>{
  const t=Math.max(0,Math.min(1,(x-from)/(to-from)))
  return t*t*(3-2*t)
 }

 // Build the soft-edged lights once. A single village uses a few dozen
 // of them at dusk, including the reflected light on the paths.
 function glow(colors){
  const tile=document.createElement('canvas')
  tile.width=tile.height=160
  const pen=tile.getContext('2d'),g=pen.createRadialGradient(80,80,0,80,80,80)
  for(const [r,tint] of colors)g.addColorStop(r,tint)
  pen.fillStyle=g
  pen.fillRect(0,0,160,160)
  return tile
 }
 const candle=glow([[0,'#fff7ae'],[.22,'#ffd974b5'],[.54,'#ffb94852'],[1,'#ff993300']])
 const spark=glow([[0,'#ffffe2'],[.12,'#ffffb8'],[.3,'#ffeb6780'],[1,'#f6ff8100']])
 const cloud=glow([[0,'#fffce8'],[.48,'#fff9f5c4'],[1,'#fff5f200']])
 const shade=glow([[0,'#59341377'],[.5,'#75512345'],[1,'#8b5b0500']])
 const plazaFlowers=[[-1.59,-3.73],[1.75,-1.05],[2.21,7.38],[-4.76,5.37],[-.64,10.11],[6.25,4.83],[11.94,3.13]]
 const laneFlowers=[[-4.1,.42],[3.9,-.13],[.8,6.61],[-5.89,7.06],[7.66,4.96],...laneHouses.slice(3).map(({x},i)=>[x-2.46,i%2?.38:5.72])]
 const wings=[['#fffbdb','#ffaf38','#c96a34'],['#a9faff','#539fe5','#4350a2'],['#fff6c7','#ff84a3','#ce4972']]

 function butterfly(c,x,y,phase,time,reduced,i){
  const [rim,base,tip]=wings[i%wings.length]
  const lift=.56+.19*sin(phase*2)
  c.drawImage(shade,x-.19,y-.05,.38,.14)
  c.save();c.translate(x,y-lift);c.rotate(.44*sin(phase)+.42*cos(phase*1.3))
  const flap=reduced?.93:.23+.77*(.5+.5*sin(time*18+2*i))
  for(const side of [-1,1]){
   c.save();c.scale(side*flap,1)
   const g=c.createLinearGradient(0,0,.21,0)
   g.addColorStop(0,tip);g.addColorStop(.74,base);g.addColorStop(1,rim)
   c.beginPath();c.moveTo(.012,.04)
   c.bezierCurveTo(.21,-.024,.21,.168,.096,.151)
   c.quadraticCurveTo(.04,.14,.012,.04)
   c.moveTo(0,.02)
   c.bezierCurveTo(.19,-.39,.39,-.02,.09,.055)
   c.quadraticCurveTo(.02,.07,0,.02)
   c.fillStyle=g;c.fill()
   c.lineJoin='round';c.lineWidth=.014;c.strokeStyle=tip;c.stroke()
   c.fillStyle=rim;c.beginPath()
   c.arc(.151,-.079,.031,0,tau);c.moveTo(.138,.089);c.arc(.12,.089,.018,0,tau);c.fill()
   c.restore()
  }
  c.fillStyle='#693c38';c.beginPath();c.ellipse(0,.022,.023,.099,0,0,tau);c.fill()
  c.beginPath();c.arc(0,-.064,.035,0,tau);c.fill()
  c.restore()
 }

 return function paintAmbience({c,w,h,u,X,Y,lane,time,reduced,now,placing}){
  const hour=now.getHours()+now.getMinutes()/60+now.getSeconds()/3600
  const morning=fade(5.2,7.45,hour),evening=fade(17.3,20,hour)
  const night=1-morning+evening
  const gold=fade(5.35,6.9,hour)*fade(10,6.9,hour)*.66+fade(15,17.75,hour)*fade(19.9,17.75,hour)
  const lit=1-fade(5.75,7.1,hour)+fade(16.95,19.05,hour)
  const t=reduced?0:time
  const game=window.GameSave.state

  c.save()
  // Warm late sun and cool shadows, with lighter ground near the square.
  if(night<1){
   const sky=c.createLinearGradient(0,0,0,h)
   sky.addColorStop(0,'rgba(255,172,97,'+(.05+.24*gold)+')')
   sky.addColorStop(.52,'rgba(255,143,69,'+(.11*gold)+')')
   sky.addColorStop(1,'rgba(221,86,113,'+(.16*gold)+')')
   c.globalAlpha=1-night;c.fillStyle=sky;c.fillRect(0,0,w,h)
  }
  if(night>0){
   const twilight=c.createLinearGradient(0,0,0,h)
   twilight.addColorStop(0,'#1a1555a9')
   twilight.addColorStop(.52,'#29236e6c')
   twilight.addColorStop(1,'#25105199')
   c.globalAlpha=night;c.fillStyle=twilight;c.fillRect(0,0,w,h)
  }
  c.globalAlpha=1
  // Work in projected world units with the origin on the village green.
  c.translate(X(0),Y(0));c.scale(u,u)
  const depth=Y(1)/u-Y(0)/u
  const show=(x,y,r)=>X(x)+r*u>0&&X(x)-r*u<w&&Y(0)+(y+r)*u>0&&Y(0)+(y-r)*u<h
  function light(tile,x,y,rx,ry,opacity){
   c.globalAlpha=Math.min(1,opacity)
   c.drawImage(tile,x-rx,y-ry,rx*2,ry*2)
   c.globalAlpha=1
  }
  function windowLight(x,y,r,round){
   c.save();c.translate(x,y)
   light(candle,0,0,3.24*r,3*r,.68*lit)
   c.scale(1,.848)
   c.beginPath()
   if(round)c.arc(0,0,r,0,tau)
   else c.rect(-r,-r,2*r,r*1.81)
   c.clip()
   const glass=c.createLinearGradient(0,-r,0,r)
   glass.addColorStop(0,'#ffb94b');glass.addColorStop(.54,'#fff6a2');glass.addColorStop(1,'#fffbd1')
   c.fillStyle=glass;c.globalAlpha=lit
   // Preserve the cottage's wooden crossbars.
   const gap=round?r*.11:.037
   for(const dx of [-1,1])for(const dy of [-1,1])c.fillRect(dx*gap,dy*gap,dx*(r-gap),dy*(r-gap))
   c.restore()
  }
  function cottage(x,z,k,upstairs=true){
   if(!show(x,z*depth-2,4))return
   c.save();c.translate(x,z*depth);c.scale(k,Math.abs(k))
   if(lit){
    // Project the three window shapes and the door from build/houses.js.
    for(const s of [-1,1])windowLight(1.414*s,-.163,.374,false)
    if(upstairs)windowLight(0,-1.452,.34,true)
    windowLight(0,-.223,.174,true)
    light(candle,0,1.54,1.74,.72,.36*lit)
   }
   // Little drifting puffs rise from the chimney on the far side of the ridge.
   if(!reduced)for(let i=0;i<3;i++){
    const age=(t*.165+i/3)%1,r=.142+age*.293
    light(cloud,-1.486+.48*age+.114*sin(4*age+.96*t),-4.015-1.58*age,r,r*.97,.36*sin(age*Math.PI))
   }
   c.restore()
  }
  if(lane){
   // Even frames have a carved medallion in place of the attic window.
   for(const {id,x,frame} of laneHouses)if(id)cottage(x,-4.05,1,frame%2===1)
   if(game.house.phase===3)cottage(0,-4.05,1)
  }else{
   cottage(-4.4,-4.05,1)
   if(lit){
    // Shop lights sit under the curved edge of the striped awning.
    const eave=-4.45*depth-1.206
    for(let i=-3;i<=3;i++){
     const x=4.35+i*.566
     light(candle,x,eave,.42,.42,.87*lit)
     c.fillStyle='#fffbd6';c.globalAlpha=lit;c.beginPath();c.arc(x,eave,.061,0,tau);c.fill()
    }
    light(candle,4.35,eave+.69,2.18,1.38,.35*lit)
    light(candle,4.35,eave+1.99,2.5,.76,.34*lit)
    const lamp=game.placed.lantern
    if(lamp&&placing!=='lantern'){
     light(candle,lamp.x,lamp.y*depth,1.5,.74,.49*lit)
     light(candle,lamp.x,lamp.y*depth-1.24,.88,.91,lit)
    }
   }
  }
  const flowers=lane?laneFlowers:plazaFlowers
  for(const [i,[x,z]] of flowers.entries()){
   if(!show(x,z*depth,2))continue
   if(lit<1){
    const phase=t*(.85+.067*(i%3))+i*2.5
    c.globalAlpha=1-lit
    butterfly(c,x+.56*sin(phase),z*depth+.21*cos(1.71*phase),phase,t,reduced,i)
    c.globalAlpha=1
   }
   if(lit)for(let j=0;j<4;j++){
    const seed=2.73*i+1.738*j,phase=t*(.67+j*.13)+seed
    const brightness=.5+.5*sin(phase*2.2+seed)
    const size=.097+.134*brightness
    const px=x+.82*cos(phase)+.6*sin(seed)
    const py=z*depth-.49+.46*sin(phase*1.31+seed*1.7)+.13*cos(phase*2.13)
    light(spark,px,py,size,size,lit*(.22+.78*brightness))
   }
  }
  c.restore()
 }
})()

;
// Golden apples ripen above the ordinary red fruit in the square.
const orchard=(()=>{
 const spots=[[-1.35,-10.59],[1.88,-10.13],[1.30,-8.83]]
 const tilt=Math.sin(Math.PI*32/180)
 const replies={
  mallow:'Oh! Could you hold it up to the light? I want to find that exact shade of yarn.',
  miso:'A perfectly crisp apple. I’ll eat it very quietly in case I’m asleep.',
  sprig:'One puff for a baked apple! Two puffs and we’re calling it a campfire.',
  pip:'One golden apple, delivered by a friend. Where did I put my good ink?',
  biscuit:'You take a bite! I take a bite! Can we make the crunch at the same time?',
  poppy:'Darling, a golden apple! The roses are positively green with envy.',
  mochi:'A gift left on a writer’s desk. A single leaf. By midnight, only the core remains…',
  fern:'If we cut it across the middle, we’ll find a little star. Here, you get half!',
  sunny:'What a pass! Right into my wings! You and me, doubles tournament, Saturday!',
  hazel:'Just in time for my break. Pull up a stump and I’ll slice us a few wedges.'
 }
 const apple='<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24"><path d="M12 10q0-5-3-7" fill="none" stroke="#8e5535" stroke-width="2"/><path fill="#51995b" d="M12 7q0-6 8-6-1 7-8 6"/><path fill="#ee9726" d="M12 8C1 3-1 17 7 22q2 1 5 0 3 1 5 0C25 17 23 3 12 8"/><ellipse cx="7" cy="12" rx="1.8" ry="2.4" fill="#ffed9d"/></svg>'
 let target=-1
 const pickedAt=[]

 // Saved apples keep overnight. Each spot and recipient resets at daybreak.
 function basket(){
  const b=state.appleBasket
  const valid=Number.isSafeInteger(b?.count)&&b.count>=0
  if(valid&&b.date===state.date&&Array.isArray(b.picked)&&Array.isArray(b.shared))return b
  return {date:state.date,count:valid?b.count:0,picked:[],shared:[]}
 }
 function hit(x,y){
  let distance=.53
  target=-1
  spots.forEach(([a,b],i)=>{
   const d=Math.hypot(x-a,(y-b)*tilt)
   if(d<distance){distance=d;target=i}
  })
  return target>=0
 }
 function pick(x,y){
  if(x!==undefined)hit(x,y)
  if(target<0)return
  G.checkDay()
  const b=basket()
  if(b.picked.includes(target))return flash('Another golden apple will grow here tomorrow.')
  b.picked.push(target)
  b.count++
  state.appleBasket=b
  G.save()
  pickedAt[target]=performance.now()/1000
  audio.play('pickup')
  flash('Golden apple! Give it to a friend in a chat.')
 }
 function canGive(b,id){
  return b.count>0&&Object.hasOwn(replies,id)&&!b.shared.includes(id)
 }
 function button(id){
  const b=basket()
  return canGive(b,id)?btn('giveApple:'+id,apple+'Give apple','giftApple','Give apple to '+villagers[id].name):''
 }
 function give(id){
  if(view!=='talk'||id!==lastFriend)return
  G.checkDay()
  const b=basket()
  if(!canGive(b,id))return
  b.count--
  b.shared.push(id)
  state.appleBasket=b
  state.friendship[id]=(state.friendship[id]||0)+1
  G.save()
  playfield.celebrate(false)
  chatPage('gift')
 }
 function note(){
  const b=basket()
  const hint=b.count?'Give an apple in a chat for a friendship heart.':
   b.picked.length===spots.length?'More will grow tomorrow.':'Tap the sparkling fruit in the square, between the shops.'
  return '<div class="row tile">'+apple+'<div class="grow"><b>Golden apples · '+b.count+'</b><p class="sub">'+hint+'</p></div></div>'
 }

 function sparkle(c,x,y,r){
  c.beginPath()
  c.moveTo(x,y-r)
  c.quadraticCurveTo(x,y,x+.75*r,y)
  c.quadraticCurveTo(x,y,x,y+r)
  c.quadraticCurveTo(x,y,x-.75*r,y)
  c.quadraticCurveTo(x,y,x,y-r)
  c.fillStyle='#fffde3'
  c.fill()
 }
 function paint({c,u,X,Y,time,reduced}){
  const b=state.appleBasket
  spots.forEach(([x,y],i)=>{
   const picked=b?.date===state.date&&Array.isArray(b.picked)&&b.picked.includes(i)
   const age=time-pickedAt[i]
   if(picked&&(reduced||!(age<.5)))return
   const pulse=reduced?.6:.5+.5*Math.sin(time*3+i*2)
   const r=u*.255
   c.save()
   c.translate(X(x),Y(y))
   c.scale(r,r)
   if(picked){
    const t=Math.max(0,age*2)
    c.translate(0,-4*t+t*t)
    c.globalAlpha*=1-t*t
   }
   const halo=c.createRadialGradient(0,0,.65,0,0,1.85)
   halo.addColorStop(0,'#fff477d4')
   halo.addColorStop(1,'#fff47700')
   c.fillStyle=halo
   c.fillRect(-2,-2,4,4)
   c.beginPath()
   c.moveTo(0,-.6)
   c.quadraticCurveTo(0,-1.1,-.28,-1.35)
   c.lineCap='round'
   c.lineWidth=.15
   c.strokeStyle='#835134'
   c.stroke()
   c.beginPath()
   c.ellipse(.35,-1.09,.45,.21,-.53,0,Math.PI*2)
   c.fillStyle='#85c943'
   c.strokeStyle='#4c892b'
   c.lineWidth=.08
   c.fill()
   c.stroke()
   const gold=c.createRadialGradient(-.36,-.38,.08,0,0,1.04)
   gold.addColorStop(0,'#fffba9')
   gold.addColorStop(.52,'#ffcf2c')
   gold.addColorStop(1,'#e07b18')
   c.beginPath()
   c.moveTo(0,-.68)
   c.bezierCurveTo(-1.45,-1.38,-1.2,1.21,0,.84)
   c.bezierCurveTo(1.2,1.21,1.45,-1.38,0,-.68)
   c.fillStyle=gold
   c.fill()
   c.strokeStyle='#fff5b7'
   c.stroke()
   sparkle(c,-1.16,-.88,.33+.38*pulse)
   sparkle(c,1.14,.46,.54-.26*pulse)
   c.restore()
  })
 }
 return {paint,hit,pick,button,give,reply:id=>replies[id],note}
})()

;
// Keep dragging transient. Only completed moves change the saved room.
const arrangement=(()=>{
 const history=[]
 let drag=null,blockClick=false
 let pendingTurn=0
 const currentTurn=id=>id in state.house.inside?roomLayout.at(id).turn:(selection===id?pendingTurn:0)
 function draw(ui,tiles){
  const h=state.house
  const header=btn('undoDecor',icon('RotateCcw',19)+'Undo','undoMove','Undo last move',history.length?'':'disabled')+
   '<span class="grow">'+(h.phase<3?'Room plan':'Decorate')+'</span>'+cost(state.coins)+
   btn('finishDecor',icon('Check',18)+'Done')
  const placed=selection in h.inside
  const caption=selection?'<span>'+furniture[selection][0]+'</span>':
   '<span>Furniture</span><small>Drag freely · Tap to rotate</small>'
  const controls=selection?
   btn('rotatePiece:1',icon('RotateCcw',18)+'Rotate','turnPiece','Rotate '+furniture[selection][0]+' clockwise by 45 degrees')+
   (placed?btn('putaway',icon('Package',17)+'<span>Put away</span>','storePiece','Put away '+furniture[selection][0]):'<small>Tap the floor</small>')+
   btn('deselect',icon('X',17),'stopChoosing','Clear selection'):
   btn('shelf:-1',icon('ArrowLeft',19),'pageShelf','Previous furniture')+
   btn('shelf:1',icon('ArrowRight',19),'pageShelf','More furniture')
  const cards=Object.keys(furniture).filter(id=>id!=='wardrobe'||h.owned.includes(id))
   .sort((a,b)=>Number(h.owned.includes(b))-Number(h.owned.includes(a)))
   .map(id=>{
    const [name,price]=furniture[id],owned=h.owned.includes(id),placed=id in h.inside
    const badge=!owned?cost(price):placed?'<span class="inRoom">'+icon('Check',12)+'</span>':''
    return btn((owned?'choose:':'purchase:')+id,img(id)+'<b>'+name+'</b>'+badge,
     'pickItem'+(selection===id?' chosen':''),owned?(placed?'Move ':'Place ')+name:'Buy '+name+' for '+price+' coins',
     'data-furniture="'+id+'" aria-pressed="'+(selection===id)+'"')
   }).join('')
  ui.innerHTML='<div class="decorBar surface row">'+header+'</div>'+
    '<div id="decorTray" class="surface"><div class="row arrangeLine"><div class="grow row">'+caption+'</div>'+controls+'</div>'+
    '<div class="furnish">'+cards+'</div><div class="shelfReturn">Drop to put away</div></div>'+
    '<div id="carry" hidden></div>'
  const bar=$('.furnish')
  bar.scrollLeft=indoors.scroll||0
  const current=bar.querySelector('.chosen')
  if(current){
   const item=current.getBoundingClientRect(),tray=bar.getBoundingClientRect()
   if(item.left<tray.left||item.right>tray.right)bar.scrollLeft+=item.left-tray.left-(tray.width-item.width)/2
  }
  const sync=()=>{
   if(!bar.isConnected)return
   indoors.scroll=bar.scrollLeft
   if(selection)return
   $('[data-do="shelf:-1"]').disabled=bar.scrollLeft<1
   $('[data-do="shelf:1"]').disabled=bar.scrollWidth-bar.clientWidth-bar.scrollLeft<1
  }
  sync()
  bar.onscroll=sync
  if(selection){
   const item=bar.querySelector('.chosen')
   const preview=document.createElement('canvas')
   preview.width=170;preview.height=124
   item.querySelector('img').replaceWith(preview)
   playfield.drawSwatch(preview,selection,currentTurn(selection))
   item.insertAdjacentHTML('beforeend','<span class="turnAmount">'+(currentTurn(selection)*45)+'°</span>')
  }
  tiles.removeAttribute('aria-label')
  if(!placed&&selection)tiles.innerHTML='<div class="placeTip">'+icon('Hand',17)+'Tap the floor to place '+furniture[selection][0].toLowerCase()+'</div>'
 }
 function scroll(by){
  const bar=$('.furnish')
  bar.scrollBy({left:by*bar.clientWidth*.88,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 function finish(s=''){
  G.save()
  audio.play('pickup')
  playfield.decorate(true,s)
 }
 function move(id,plan){
  const h=state.house,layout=h.inside
  if(!editing||!h.owned.includes(id))return
  if(plan===null&&!(id in layout))return
  if(plan?.invalid)return flash('A little more space here, please!')
  if(plan&&plan.id!==id)return
  if(plan&&id in layout){
   const prev=roomLayout.at(id)
   if(prev.turn===plan.point.turn&&Math.hypot(prev.x-plan.point.x,prev.y-plan.point.y)<.0005)return
  }
  history.push({...layout})
  if(history.length>40)history.shift()
  if(!plan)delete layout[id]
  else{
   if(plan.other){
    if(plan.swap)layout[plan.other]=plan.swap
    else delete layout[plan.other]
   }
   layout[id]=plan.point
  }
  finish(plan?id:'')
 }
 function undo(){
  if(!editing||!history.length)return
  state.house.inside=history.pop()
  finish(selection in state.house.inside?selection:'')
 }
 function rotate(step=1){
  if(!editing||!selection||drag)return
  const turn=(currentTurn(selection)+step+8)%8
  if(selection in state.house.inside)move(selection,roomLayout.plan(selection,{...roomLayout.at(selection),turn}))
  else{
   pendingTurn=turn
   audio.play('tap')
   playfield.decorate(true,selection)
  }
 }
 function tap(hit,x,y){
  if(selection&&roomLayout.onFloor({x,y})&&(!hit||hit==='rug'&&selection!=='rug'||selection==='rug'&&hit!=='rug')){
   move(selection,roomLayout.plan(selection,{x,y,turn:currentTurn(selection)}))
  }else if(hit&&hit===selection)rotate()
  else playfield.decorate(true,hit||'')
 }
 function start(e){
  if(!e.isPrimary||e.button!==0||drag)return
  blockClick=false
  if(!editing)return
  if(e.pointerType==='touch'){
   const button=e.target.closest('#roomUI button:not([data-furniture]),#modal .foot button,#modal .cap button')
   if(button&&!button.disabled&&(!modal.open||view==='confirmBuy')){
    drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,owner:button,control:true}
    button.setPointerCapture(e.pointerId)
    return
   }
  }
  if(modal.open)return
  const owner=e.target.closest('[data-furniture],#world')
  if(!owner)return
  const card=owner.dataset.furniture,id=card||playfield.objectAt(e)
  const bar=$('.furnish'),grab=playfield.ground(e)
  const p=id&&!card?roomLayout.at(id):grab
  drag={owner,pointer:e.pointerId,id,card,x:e.clientX,y:e.clientY,bar,left:bar.scrollLeft,
   offsetX:p.x-grab.x,offsetY:p.y-grab.y}
  owner.setPointerCapture(e.pointerId)
 }
 function update(e){
  if(!drag||drag.pointer!==e.pointerId)return
  const d=drag,x=e.clientX,y=e.clientY,dx=x-d.x,dy=y-d.y
  if(!d.mode){
   if(Math.hypot(dx,dy)<7)return
   // A sideways swipe browses the shelf. Lifting off it begins placement.
   if(!d.id){blockClick=true;return cancel()}
   d.mode=d.card&&e.pointerType!=='mouse'&&Math.abs(dx)>1.4*Math.abs(dy)?'scroll':'move'
   blockClick=true
  }
  if(d.mode==='scroll'){
   if(dy>-32){d.bar.scrollLeft=d.left-dx;return}
   d.mode='move'
   d.bar.scrollLeft=d.left
  }
  const tray=$('#decorTray'),ghost=$('#carry')
  if(ghost.hidden){
   ghost.innerHTML=img(d.id)+'<b></b>'
   ghost.hidden=false
   document.body.classList.add('carrying')
   d.owner.classList.add('lifting')
   d.placed=d.id in state.house.inside
   if(d.placed&&!d.card)$('.shelfReturn').replaceChildren(ghost.firstChild.cloneNode(),document.createTextNode('Drop to put away'))
   d.price=state.house.owned.includes(d.id)?0:furniture[d.id][1]
  }
  const contains=rect=>x>=rect.left&&x<=rect.right&&y>=rect.top&&y<=rect.bottom
  const p=playfield.ground(e)
  const target={x:p.x+d.offsetX,y:p.y+d.offsetY,turn:currentTurn(d.id)}
  const onFloor=roomLayout.onFloor(target)&&y<tray.getBoundingClientRect().top
  d.plan=onFloor?roomLayout.plan(d.id,target,true):null
  d.store=!d.card&&d.placed&&contains(tray.getBoundingClientRect())
  tray.classList.toggle('returning',d.store)
  ghost.classList.toggle('overFloor',onFloor)
  const {other,swap,invalid}=d.plan||{}
  const label=!onFloor?'':invalid?'Make some space':d.price?'Buy for '+d.price+' coins':
   other?(swap?'Swap with ':'Store ')+furniture[other][0]:furniture[d.id][0]
  ghost.classList.toggle('blocked',!!invalid)
  if(ghost.lastChild.textContent!==label){
   ghost.lastChild.textContent=label
   d.half=ghost.lastChild.offsetWidth/2+6
  }
  if(label)ghost.lastChild.style.left=(Math.max(d.half,Math.min(innerWidth-d.half,x))-x)+'px'
  ghost.style.transform='translate3d('+x+'px,'+y+'px,0)'
 }
 function cancel(){
  if(!drag)return
  const d=drag
  drag=null
  if(d.owner.hasPointerCapture(d.pointer))d.owner.releasePointerCapture(d.pointer)
  d.owner.classList.remove('lifting')
  document.body.classList.remove('carrying')
  $('#decorTray')?.classList.remove('returning')
  const ghost=$('#carry')
  if(ghost)ghost.hidden=true
 }
 function end(e){
  if(!drag||drag.pointer!==e.pointerId)return
  update(e)
  if(!drag)return
  const {id,mode,store,plan,price,owner,control}=drag
  cancel()
  // Resolve taps on release and consume any synthetic click for this pointer.
  if(!mode&&e.pointerType==='touch'&&editing&&(!modal.open||control)){
   blockClick=true
   if(owner.dataset.do)actions(owner.dataset.do)
   else{
    const {x,y}=playfield.ground(e)
    tap(id,x,y)
   }
   return
  }
  if(mode!=='move'||modal.open||!editing)return
  if(store)return move(id,null)
  if(!plan)return
  if(plan.invalid)return flash('Try a little more space around it.')
  if(price)boutiqueAction('purchase',id,plan)
  else move(id,plan)
 }
 document.addEventListener('pointerdown',start,true)
 document.addEventListener('pointermove',update,true)
 document.addEventListener('pointerup',end,true)
 for(const type of ['lostpointercapture','pointercancel'])document.addEventListener(type,e=>{
  if(drag?.pointer===e.pointerId)cancel()
 },true)
 for(const type of ['resize','blur','pagehide'])window.addEventListener(type,cancel)
 document.addEventListener('contextmenu',e=>{if(drag)e.preventDefault()})
 document.addEventListener('click',e=>{
  if(blockClick&&e.detail){e.preventDefault();e.stopImmediatePropagation();blockClick=false}
 },true)
 window.addEventListener('keydown',e=>{
  if(!editing||modal.open)return
  if(e.key==='Escape'&&drag){e.preventDefault();e.stopImmediatePropagation();cancel()}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();cancel();undo()}
  else if(selection&&!drag&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
   const key=e.key.toLowerCase(),steps={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}
   if(key==='r'){e.preventDefault();rotate(e.shiftKey?-1:1)}
   else if(key==='delete'||key==='backspace'){e.preventDefault();move(selection,null)}
   else if(Object.hasOwn(steps,key)||key==='enter'&&document.activeElement===document.body){
    e.preventDefault()
    const [dx,dy]=steps[key]||[0,0],d=e.shiftKey?.04:.18
    const p=selection in state.house.inside?roomLayout.at(selection):{x:0,y:0}
    move(selection,roomLayout.plan(selection,{x:p.x+dx*d,y:p.y+dy*d,turn:currentTurn(selection)}))
   }
  }
 },true)
 return {draw,scroll,move,tap,rotate,undo,cancel,reset(){history.length=0},
  select(id){if(id!==selection)pendingTurn=0},
  get preview(){return drag?.plan},get moving(){return drag?.mode==='move'?drag.id:null}}
})()

;
// Hangouts and keepsakes belong to one friend in one player's save.
// A check-in saves a choice number, never a journal entry or task text.
const pals=(()=>{
const outings={
 mallow:{
  label:'Knit together',
  ask:'I’m making us matching mittens. Could we stitch something tiny inside each cuff? Just for us.',
  choices:[
   ['A pair of little hearts','Oh… yours leans left and mine leans right. Look what happens when we hold hands.','I turned up my cuff at the market and saw our little hearts. I felt brave enough to say hello first.','Two leaning hearts'],
   ['A very silly face','One eye up here, one down there… oh dear. I’ve laughed so hard I’ve dropped a stitch.','I wore our silly mittens to knitting club. I had to keep my hooves under the table the whole time.','Goofy mitten face']
  ],
  welcome:'I saved you the soft chair@. How are you feeling today?',
  moods:[
   'Oh! You picked me to tell? I’m going to remember that bit for a long time.',
   'Here, I’ve warmed a quilt by the stove. Tuck your toes under this end. I’ll get the light.',
   'Sometimes I come out here hoping you’ll find me. I’m glad we found each other today.'
  ]
 },
 miso:{
  label:'Build a pillow fort',
  ask:'I’ve smuggled six cushions out of the parlor. You and I could disappear for hours. What’s our fort missing?',
  choices:[
   ['A skylight for stargazing','Scoot over. See those three stars in a row? I call them Breakfast, Lunch and Dinner. You can name the moon.','Dinner came out early last night. I watched from our fort and wondered what you’d call the moon.','Three dinner stars'],
   ['A secret knock','Tap, tap, scratch. Excellent. Now you can visit without the indignity of waking me up to ask.','I heard our secret knock in the rain. I got up to let you in. Yes, I got UP.','A secret knock']
  ],
  welcome:'There you are@. I’ve been saving this patch of sun. How’s your day going?',
  moods:[
   'That rumbling is me purring. You may tell exactly one person how pleased I am for you.',
   'My nap schedule has an opening. From now until we feel like getting up.',
   'I shall sit on your foot. That way, even with your eyes closed, you’ll know I’m here.'
  ]
 },
 sprig:{
  label:'Make paper planes',
  ask:'Co-pilot! I drew us in the cockpit of this paper plane. What should we write on the wings?',
  choices:[
   ['Brave even when wobbly','That’s me on takeoff! Ready? Three, two… whoa! It wobbles just like I do. Look how far it got!','I said “brave even when wobbly” before my first solo flight. Felt like you were up there with me.','Wobbly wings'],
   ['Save me a window seat','I’ll cut you a window with my claw. Oops. That’s a sunroof. We fly fancy now!','I saw a cloud through the sunroof of our plane. For one whole second it looked like you waving!','Paper sunroof']
  ],
  welcome:'How’s the weather inside your head today@?',
  moods:[
   'THAT’S MY CO-PILOT! Did you see my tail? It made a whole loop on its own!',
   'Permission to land wherever looks soft. I’ll stand guard over the snacks.',
   'Can I fold my wing around you? It’s warm under there. I’ve been saving you the good side.'
  ]
 },
 pip:{
  label:'Share a tea break',
  ask:'I turned the sign to CLOSED a little early. Two cups, one last cinnamon bun. How shall we split it?',
  choices:[
   ['You get the gooey middle','You remembered my favorite bit. Just a moment. I seem to need another napkin.','I asked the baker for a bun with two middles. She knew right away who I wanted to share it with.','Cinnamon swirl'],
   ['Unroll it from both ends','We’ve met in the middle! Oh, goodness. You’ve got icing on your nose. Have I got some too?','I found a streak of icing on my ledger after our tea. First smudge I’ve ever wanted to keep.','Icing fingerprint']
  ],
  welcome:'I was hoping you’d stop by@. How are things on your side of the counter?',
  moods:[
   'I keep a list of good things that happen to my friends. Yours gets the whole page today.',
   'I’ll hang up the little bell so nobody interrupts us. How about a quiet tea break?',
   'Here, pull up the other stool. It’s yours for as long as you like. I’ve cleared my afternoon.'
  ]
 },
 biscuit:{
  label:'Play shadow games',
  ask:'Look! Our shadows are holding hands! What else can we make them do?',
  choices:[
   ['Make a two-headed beast','RAAAH! You’re the tall head. I’m the hungry head. Do you think we both get a snack?','I tried our monster all by myself. Only one head! Quick, stand right here!','Two-headed monster'],
   ['Dance like jelly','Wibble wobble, wibble… oops! My shadow fell over. Oh. Me too!','I showed Mallow our jelly dance. Her wool kept dancing after she stopped!','Jelly dance']
  ],
  welcome:'Can I sit by you@? How’s your heart today?',
  moods:[
   'YOU did a happy! Now I’ve got one too! Is that how they spread?',
   'You can have my teddy for a little sleep. He knows all the best dreams.',
   'Here’s my hoof. You can hold it. I’ve got three more for standing!'
  ]
 },
 poppy:{
  label:'Make flower crowns',
  ask:'A private coronation for two! Which flowers shall we weave into our crowns, darling?',
  choices:[
   ['Daisies with long stems','A twist here, a bow there… oh, we’ve woven our crowns together! We’ll have to bow at the same time.','I tried to bow alone today. No joy. Ever since our daisy coronation I keep leaning toward you.','Tangled daisies'],
   ['Tiny blue forget-me-nots','Blue suits you beautifully. Will you tuck one behind my ear? The left one. It’s terribly shy.','I pressed a blue blossom from our coronation in my script. It’s right beside my favorite line, “Stay.”','Pressed blue blossom']
  ],
  welcome:'My favorite face in the front row! How’s life treating you@?',
  moods:[
   'I knew that sparkle meant something! A standing ovation, darling. Even the tulips are on tiptoe.',
   'Let’s slip out the stage door. I know a shady spot where the roses smell like warm jam.',
   'Come sit with me backstage. I can take off my glitter and you can tell me as much or as little as you like.'
  ]
 },
 mochi:{
  label:'Write a secret tale',
  ask:'I’ve left the last line of our story blank. Two friends find a door at the bottom of the sea. Then what?',
  choices:[
   ['They knock. It purrs.','Of course. The whole ocean is a sleeping cat. That explains the tides. I’m putting your name first.','I put my ear to a shell after we wrote that ending. A very deep purr. I think we were onto something.','Purring seashell'],
   ['They find their way home','There’s a lamp in the window. Two damp coats by the fire. I like how you know when the adventure’s over.','I drew the house from our last page. I caught myself drawing your coat next to mine.','A window left aglow']
  ],
  welcome:'I’m between chapters. How’s yours going@?',
  moods:[
   'I love a good twist. Especially when it happens to somebody I’m rooting for.',
   'Let’s put a bookmark here. The rest of the story can wait.',
   'I’ll read beside you. If you want to talk, I’ll listen. I’ve already read this page three times.'
  ]
 },
 fern:{
  label:'Watch fireflies',
  ask:'Two fireflies keep blinking together. I’ve drawn them in my field journal. What do you think they’re saying?',
  choices:[
   ['“I’m here.” “Me too.”','I was going to write “signal interval, four seconds.” I like your translation better. Can you sign beside it?','I saw a single blink last night and whispered “me too.” Your translation has really stuck with me.','Two little lights'],
   ['“Last one home is a slug!”','Oh! They’re off! The slug has a considerable head start. It appears to live here.','I checked our finish line at dawn. The slug won. I drew it a medal in the margin beside your name.','A medal for a slug']
  ],
  welcome:'Let’s rest here. What kind of day are you having@?',
  moods:[
   'Observation of the day. Hearing your good news made the tip of my tail wiggle. I didn’t know it could do that!',
   'Even my daisies fold up for the evening. Let’s find a nice mossy place to rest.',
   'I brought a magnifying glass. We can lie here together and watch a whole little world go by.'
  ]
 },
 sunny:{
  label:'Invent a team cheer',
  ask:'Champ, every great duo needs a victory cheer. You start it and I’ll bring us home!',
  choices:[
   ['Two wings, four feet…','…ONE UNBEATABLE TEAM! Wait, do my feet count twice if I paddle really fast?','I heard “two wings, four feet” in my head on the last lap. You got me all the way to the dock!','Our team cheer'],
   ['Whisper “quack”','…quack. Did we just invent the world’s tiniest cheer? I can hear us both trying not to laugh!','I tried our tiny quack at practice. The whole pond went quiet. Then a frog whispered back.','A whispered quack']
  ],
  welcome:'There’s my teammate! How’s it going out there@?',
  moods:[
   'YES! Bring it in for a high wing! I’ve been hoping for good news for you.',
   'I’m calling a timeout. We can dangle our feet off the dock and let the fish do laps for a change.',
   'I’ll turn off my commentator voice. Just us two on the dock, okay? I’ve got time.'
  ]
 },
 hazel:{
  label:'Carve a keepsake',
  ask:'This piece of driftwood fits right in my palm. Let’s carve a little reminder of our time here. What do you see in it?',
  choices:[
   ['Two boats side by side','Good eye. That grain makes a fine wave. You take the first boat, I’ll take the one beside it.','I traced our little boats with my thumb while the kettle boiled. I’m glad we ended up in the same cove.','Driftwood boats'],
   ['A heart with a knot in it','I’ll sand the edges. Leave the knot just as it is. See those rings? That’s where a branch grew.','I found a knot in a floorboard today. Took me straight back to carving that heart with you.','Knotted wooden heart']
  ],
  welcome:'Kettle’s on. How are you holding up@?',
  moods:[
   'Well now. That’s the best thing I’ve heard all day. Let’s break out the good biscuits.',
   'Set that load down a minute. I’ll pour. You can sit there and watch the steam curl up.',
   'I was going to mend the fence. It’s leaned that way for years. It’ll keep. Come sit with me.'
  ]
 }
}
 // What they share over time, from small anecdotes to confidences.
 const voices={
  mallow:{
   hug:'Come here. Is it all right if we stay like this until the kettle whistles? I haven’t put it on yet.',
   today:'I dropped a stitch on the way into town. Biscuit walked behind me looking for it all morning.',
   secret:'I practice inviting you over while I knit. Sometimes I get nervous and ask the ball of wool instead.',
   close:'There’s a chair by my window that I think of as yours. I catch myself setting out two cups, even on quiet days.',
   best:'Remember how hard it was for me to say hello? Now I save up little things to tell you all day.'
  },
  miso:{
   hug:'That rumble? Obviously a very small thunderstorm. Keep your ear right there.',
   today:'I hid in a basket of clean towels and woke up at Hazel’s. Decent room service. Long commute.',
   secret:'I wake up before you get here. I close my eyes again because I like how quietly you say my name.',
   close:'You’ve earned the warm side of the pillow. If anyone asks, I lost a bet.',
   best:'I made a list of my favorite places. Every single one had you in it. A striking coincidence.'
  },
  sprig:{
   hug:'Wings out, wings in. See? Perfect fit. I’ve been practicing that landing.',
   today:'I flew a whole lap without looking down! Then I had to go back because I’d missed the view.',
   secret:'Sometimes I go up just to sit on the roof. It’s the only place nobody asks me to do a trick.',
   close:'I could spot you from a mile up. You always wave twice. I do the little wing wobble just for you.',
   best:'I think I know what home looks like from way up there. It’s the two of us, walking back together.'
  },
  pip:{
   hug:'One moment while I set down this crate. There. I can give you the whole hug now.',
   today:'I put out a saucer for a thirsty bee. I seem to be running a tiny café now.',
   secret:'I like closing up with you here. The shop sounds awfully big once the last customer leaves.',
   close:'I used to count coins when I was nervous. Now I think about our walks to the bridge.',
   best:'My best day at the shop? We barely sold a thing. You stayed till closing and helped me name all the pumpkins.'
  },
  biscuit:{
   hug:'SQUEEZE! Wait. My scarf got a hug too. Again?',
   today:'I tried to hop over my shadow. It knows every time I’m gonna jump!',
   secret:'Sometimes I do a little wobble so you’ll wait for me. You always do.',
   close:'When I get big I’ll walk in front. Then I’ll turn round every two steps to see your face.',
   best:'I found a pebble for my best big friend. That’s you! I kept it warm the whole way here.'
  },
  poppy:{
   hug:'Oh, darling, of course. Mind the petals. Oh well, you look lovely in pink.',
   today:'Somebody asked for a bouquet the exact color of a sigh. I used sweet peas. They cried.',
   secret:'I once forgot my lines and waved at you instead. The audience loved it. I kept it in the show.',
   close:'You’re the first face I look for when the curtain goes up. And the one I want to see when it comes down.',
   best:'If someone made a play about us, I’d want the quiet bits in it too. Especially the quiet bits.'
  },
  mochi:{
   hug:'You can tuck your chin right here. I’ll save our place in the book.',
   today:'I finally solved a very tricky mystery. My missing pencil was behind my other ear.',
   secret:'I’ve written a whole chapter where two friends do the dishes together. It might be my favorite one.',
   close:'I wrote our names on the dedication page this morning. I sat there smiling for a very long time.',
   best:'There’s a line in my book about a friend who makes it safe to be quiet. I think you know who I mean.'
  },
  fern:{
   hug:'Let me tilt my horns safely out of the way. There. Oh, your heartbeat slowed down. Mine did too.',
   today:'A beetle rode all the way home on my notebook. I took it back. Quite a walk for one of us.',
   secret:'My field notes have a little star beside the things I want to show you. Today I ran out of room for stars.',
   close:'I used to come here to count birds. Now I come to hear what you call them.',
   best:'I checked my field books. The first day we met is the only one where I forgot to write down the weather.'
  },
  sunny:{
   hug:'And here comes the big wing wrap! Oof. You win. I needed one of those too.',
   today:'A tadpole beat me around the pond today. I may have slowed down. You should’ve seen its face!',
   secret:'I get butterflies before a race too. Once I see you on the bank, they all fly in the same direction.',
   close:'Even if I came in last, I’d still sprint to the finish. That’s where you’d be.',
   best:'My favorite team has two people on it. We’re undefeated in the very important sport of cheering each other on.'
  },
  hazel:{
   hug:'Let me shake the sawdust off first. There we go. Take your time.',
   today:'I fixed a wobbly table for Pip. Turned out he’d been balancing it on a peach pit.',
   secret:'My first roof leaked. I put the bucket where I could hear it and fell asleep to the sound.',
   close:'There’s a mark on my workbench where your elbow goes. I sand around it.',
   best:'I keep the door unlatched when you’re due round. You can come straight through to the kitchen.'
  }
 }
 const levels=[[0,'Neighbor'],[1,'New friends'],[3,'Friends'],[6,'Close friends'],[12,'Best friends']]
 const feelings=['Good news!','I’m worn out','I need company']
 const prompts={
  mallow:['I put a gold stitch in my scarf for your good news. How’s today going?', 'You were worn out last time. I put a fresh quilt on your chair. How are you feeling?', 'I liked sitting together last time. Want to share the soft chair again? How’s today?'],
  miso:['I purred for an entire minute over your good news. How are things today?', 'Did you get that nap you needed? My afternoon is still wide open. How’s yours?', 'I saved you half the windowsill again. A very generous half. How are you doing?'],
  sprig:['Still flying high from your good news, co-pilot? How’s the sky today?', 'You were running low on fuel last time. How’s the engine feeling today?', 'I kept the seat beside me free in case you wanted company again. How’s today?'],
  pip:['I found your good news in my ledger. It still makes me smile. How are you?', 'Did you get some rest after that long day? I’ve set a cup aside for you.', 'There’s that second stool, right where we left it. How are you doing today?'],
  biscuit:['Did the happy stay? Mine hid in my tail. How do you feel now?', 'Did you have a nice big sleep? Teddy wants to know how you feel today!', 'I brought all four hooves in case you want to hold one again! How’s your heart?'],
  poppy:['I’m still applauding your news, darling. How’s the next act going?', 'Did you get a good rest, darling? I’ve found us a shady spot. How’s your day?', 'I kept a seat beside me again, darling. How are things in your corner of the world?'],
  mochi:['I keep thinking about your good news. How’s the next chapter going?', 'You sounded so tired last time. Is today a little easier?', 'I saved our place in the book in case you wanted company again. How are you?'],
  fern:['My tail still wiggles when I remember your good news. Any new observations today?', 'You were tired when we last talked. I found an even softer patch of moss. How are you?', 'I brought the magnifying glass again. How’s my field partner feeling today?'],
  sunny:['I’ve been practicing my high wing since you told me your news. How’s today going?', 'Last time we called a timeout. How’s your energy today, champ?', 'Two seats on the dock, just like last time. How are you doing today, teammate?'],
  hazel:['I’ve still got a couple of those celebration biscuits. How’s today treating you?', 'You looked ready for a rest last time. Did you get one? How are things?', 'The fence can wait again if you’d like company. How are you holding up?']
 }
 const record=id=>state.conversations?.[id]?.bond
 const bond=id=>state.conversations[id].bond??={}
 const tier=id=>levels.filter(([min])=>(state.friendship[id]||0)>=min).at(-1)[1]
 const name=id=>record(id)?.nickname||state.name||''
 const walking=id=>playfield.walkingWith()===id
 const status=id=>playfield.visits.visiting()===id?'Visiting you':walking(id)?'Walking together':tier(id)
 let backTopic='',personalTopic=''
 function followUp(id){
  const saved=record(id)
  if(!saved)return ''
  if(saved.checkIn&&saved.checkIn.date!==state.date&&!saved.checkIn.asked){
   saved.checkIn.asked=true
   return 'checkIn'+saved.checkIn.choice
  }
  if(saved.pending!=null){
   const n=saved.pending
   delete saved.pending
   return 'remember'+n
  }
  return ''
 }
 function badge(personal){
  return personal
   ?btn('palBook',icon('BookOpen',17)+'Our story','palBadge bookBadge')
   :btn('palHang',icon('Heart',16,true)+'Hang out','palBadge')
 }
 function reply(action,label,symbol){
  return btn('pal'+action,icon(symbol,17)+'<span>'+esc(label)+'</span>','reply')
 }
 const choices=items=>'<div class="replies togetherReplies">'+items.join('')+'</div>'
 const moodChoices=()=>choices([...feelings.map((f,i)=>reply('Mood:'+i,f,['Sun','Moon','Heart'][i])),reply('Day','How are you?','MessageCircleMore')])
 function scene(id,topic){
  const entry=outings[id],voice=voices[id],saved=record(id)
  const n=Number(topic.slice(-1))
  const chat=reply('Day','How are you?','MessageCircleMore')
  const hug=reply('Hug','Can I get a hug?','Heart')
  const check=reply('Hang','How I’m feeling','Smile')
  const said=label=>icon('MessageCircleMore',15)+esc(label)
  let line='',detail='',answers=''
  if(topic.startsWith('checkIn')){
   line=prompts[id][n]
   detail=icon('Heart',15,true)+villagers[id].name+' remembered'
   answers=moodChoices()
  }else if(topic.startsWith('remember')){
   const item=entry.choices[n]
   line=item[2]
   detail=icon('BookOpen',15)+esc(item[3])
   answers=choices([reply('Again','Let’s do it again','Repeat'),chat])
  }else if(topic==='palHang'){
   line=entry.welcome.replace('@',()=>name(id)?', '+name(id):'')
   answers=moodChoices()
  }else if(topic.startsWith('palMood')){
   line=entry.moods[n];detail=said(feelings[n])
   answers=choices([hug,chat])
  }else if(topic==='palDay'){
   const unlocked=state.friendship[id]>=12?4:state.friendship[id]>=6?3:state.friendship[id]>=3?2:1
   const i=(saved?.stories||0)-1
   line=voice[['today','secret','close','best'][Math.max(0,i)%unlocked]]
   detail=said('How are you?')
   answers=choices([hug,check])
  }else if(topic==='palHug'){
   line=voice.hug
   detail=icon('Heart',15,true)+'A hug from '+villagers[id].name
   answers=choices([chat,check])
  }else if(topic==='palOut'){
   line=entry.ask
   detail=icon(villagers[id].symbol,15)+esc(entry.label)
   answers=choices(entry.choices.map(([text],i)=>reply('Pick:'+i,text,'MessageCircleMore')))
  }else if(topic.startsWith('palDone')){
   const item=entry.choices[n]
   line=item[1]
   detail=icon('BookOpen',15)+esc(item[3])+(topic.startsWith('palDoneHeart')?' · +1 heart':'')
   answers=choices([hug,chat])
  }
  return {line,detail,answers}
 }
 function controls(id,topic){
  const finish=topic==='palOut'||topic.startsWith('palDone')
  let footer=finish?btn('palHang',icon('Smile',18)+'Catch up','action light'):
   btn('palOut',icon(villagers[id].symbol,18)+esc(outings[id].label),'action light')
  if(playfield.visits.visiting()===id)footer+=btn('visitBye','Say goodbye')
  else if(id!=='biscuit')footer+=btn('palWalk',icon('Footprints',18)+(walking(id)?'End walk':'Walk together'))
  else footer+=btn('palBiscuit',icon('Footprints',18)+(state.biscuitRoams?'Follow me':'Let Biscuit roam'))
  return footer
 }
 function album(id){
  const v=villagers[id],saved=record(id),entry=outings[id],points=state.friendship[id]||0
  const next=levels.find(([min])=>min>points)
  const progress=next?next[0]-points:0
  const summary=progress?progress+' more '+(progress===1?'heart':'hearts')+' to '+next[1]:'You’re best friends!'
  const pieces=entry.choices.map((item,n)=>{
   const got=saved?.keepsakes?.[n]
   if(!got)return ''
   const date=new Date(got+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'})
   return '<article class="palMemory"><h3>'+icon(v.symbol,18)+esc(item[3])+'<time>'+esc(date)+'</time></h3><p>“'+esc(item[2])+'”</p></article>'
  }).join('')
  const score='<div class="row">'+portrait(id)+'<div class="grow"><h3>'+v.name+' · '+tier(id)+'</h3><p class="sub">'+summary+'</p></div>'+heart(points)+'</div>'
  const form='<form id="palName"><label>What should '+v.name+' call you?<input maxlength="16" autocomplete="off" id="palInput" value="'+esc(saved?.nickname||'')+'" placeholder="'+esc(state.name||'A nickname just for us')+'"></label></form>'
  const intro='<h3 class="palMementos">Keepsakes</h3>'
  const visit=saved?.visit?'<article class="palMemory"><h3>'+icon('House',18)+'At your cottage<time>'+esc(new Date(saved.visit.date+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'}))+'</time></h3><p>“'+esc(saved.visit.line)+'”</p></article>':''
  const fallback='<p class="sub">Choose “'+esc(entry.label)+'” when you hang out to save a memory together.</p>'
  page('album',icon('BookOpen',23)+'Our story','<section class="palAlbum stack" style="--tint:'+v.color+';--accent:'+v.accent+'">'+score+form+intro+visit+(pieces||fallback)+'</section>',
    btn('palRead','Go back','action light')+'<button form="palName" class="action">Save name</button>','palRead')
  $('#palName').onsubmit=e=>{
   e.preventDefault()
   if(view!=='album'||id!==lastFriend)return
   const nick=$('#palInput').value.trim()
   if(nick)bond(id).nickname=nick
   else delete bond(id).nickname
   G.save()
   chatPage('palHang')
  }
 }
 function act(action,n){
  const id=lastFriend
  if(!Object.hasOwn(outings,id))return
  if(action==='palRead'&&view==='album')return chatPage(personalTopic)
  if(view!=='talk')return
  const personal=currentTopic.startsWith('pal')
  if(!personal)backTopic=currentTopic.startsWith('checkIn')?'small0':currentTopic
  if(action==='palBook'){personalTopic=currentTopic;return album(id)}
  if(action==='palBack')return chatPage(backTopic)
  if(action==='palBiscuit'&&id==='biscuit'){closePanel();return playfield.toggleBiscuit()}
  if(action==='palWalk'&&id!=='biscuit'){
   closePanel()
   return playfield.walkWith(walking(id)?'':id)
  }
  if(action==='palMood'&&['0','1','2'].includes(n)){
   G.checkDay()
   bond(id).checkIn={date:state.date,choice:+n}
   G.save()
   return chatPage('palMood'+n)
  }
  if(action==='palDay'){
   const saved=bond(id)
   saved.stories=(saved.stories||0)+1
   G.save()
  }
  if(action==='palPick'&&currentTopic==='palOut'&&['0','1'].includes(n)){
   G.checkDay()
   const saved=bond(id),earned=saved.lastOuting!==state.date
   saved.lastOuting=state.date
   saved.keepsakes??={}
   saved.keepsakes[n]??=state.date
   saved.pending=+n
   if(earned)state.friendship[id]=(state.friendship[id]||0)+1
   G.save()
   return chatPage((earned?'palDoneHeart':'palDone')+n)
  }
  if(action==='palAgain')return chatPage('palOut')
  if(['palOut','palHang','palHug','palDay'].includes(action))chatPage(action)
 }
 return {followUp,badge,status,scene,controls,act,name,beginInvite(){backTopic='small0';personalTopic='palOut'}}
})()

;
// Each invitation leads into the friend's existing outing or a cottage visit.
const callers={
 mallow:{
  hello:['Oh! There you are.','Psst… hi!'],
  hang:[
   'I saved the softest wool for us. Would you knit a pair of mittens with me?',
   'I keep picturing us in matching mittens. Could we start them together?'
  ],
  visit:[
   'I practiced asking all the way here… could I come sit with you at your cottage?',
   'I’d love a little quiet company. Is now a good time to come over?'
  ],
  home:['Oh, I like the way our voices sound in here.','I made it all the way in without getting my wool caught!'],
  bye:'I’ll be humming all the way home.',
  no:'That’s all right. I’m glad I got to say hi.'
 },
 miso:{
  hello:['Psst. Still awake?','Wait. I’m up.'],
  hang:[
   'My pillow fort is missing one essential thing… you. Care to help me rebuild?',
   'The village paper needs a review of a pillow fort for two. Shall we build one?'
  ],
  visit:[
   'I’m curious where the sun lands on your floor. May I come over and investigate?',
   'I’ve got a gap between naps. Could I spend it at your place?'
  ],
  home:['I like it here. You can tell by the slow blink.','Excellent acoustics. Listen to that purr.'],
  bye:'Five stars for the company. You may quote me.',
  no:'Of course. My backup plan involves a very good box.'
 },
 sprig:{
  hello:['Co-pilot!','Incoming! Hi!'],
  hang:[
   'A gust just stole my sketchbook page! Want to fold the next one into a plane with me?',
   'Co-pilot, I’ve got a sheet of paper big enough for two. Wanna make a plane?'
  ],
  visit:[
   'I know your roof by heart from up there. Could I come see the inside?',
   'Permission to land at your cottage for a visit?'
  ],
  home:['Wings tucked, tail tucked… oh! I fit!','Look at us! Two pilots on a perfectly good floor.'],
  bye:'I’ll wiggle my wings when I fly over!',
  no:'Copy that, co-pilot! Catch you on the next lap.'
 },
 pip:{
  hello:['Just a moment!','Ah, perfect timing!'],
  hang:[
   'I’ve penciled in a tea break for two. Would you join me?',
   'I’ve measured that cinnamon bun three times. Shall we split it over tea?'
  ],
  visit:[
   'I’d love to see how you’ve arranged your cottage. Could I pop by now?',
   'The shop can spare me for a bit. Would you like some company at home?'
  ],
  home:['For once I can admire everything without counting it.','You’ve got a good eye. I’d trust you with my shop window.'],
  bye:'I’m putting this visit in the good part of my ledger.',
  no:'Of course. I’ll leave the date open.'
 },
 poppy:{
  hello:['Darling! Over here!','My favorite face!'],
  hang:[
   'I’ve been rehearsing my royal wave. Shall we make ourselves flower crowns?',
   'The flowers have voted to make us royalty, darling. Will you weave crowns with me?'
  ],
  visit:[
   'I’d quite like an audience of one today. May I come over to your cottage?',
   'Darling, I have the afternoon free! Could I spend a little of it at your place?'
  ],
  home:['What an entrance! I nearly turned around to do it again.','I could spend a whole act here just chatting with you.'],
  bye:'A little curtsy for my lovely host!',
  no:'Another time, darling. Enjoy your day!'
 },
 mochi:{
  hello:['Psst. A word?','There’s my coauthor.'],
  hang:[
   'I’ve got a story for your eyes only. Would you write the ending with me?',
   'The tide left me the start of a mystery. Want to write a secret tale together?'
  ],
  visit:[
   'I’d like to hear what your floorboards sound like. May I come in for a visit?',
   'I’ve spent all day with imaginary people. Can I come over and see a real friend?'
  ],
  home:['There’s a story in here somewhere. I can hear it breathing.','I like this little chapter. Just you and me.'],
  bye:'I’m putting a bookmark right here.',
  no:'Let’s save it for another chapter.'
 },
 fern:{
  hello:['Quick, come see!','Fellow explorer!'],
  hang:[
   'I spotted two fireflies blinking in time. Would you watch them with me?',
   'I keep missing the second flash when I look down to write. Want to watch fireflies together?'
  ],
  visit:[
   'Does the birdsong sound different inside your cottage? Could I come over and listen?',
   'I’ve been out in the field all day. Would you mind a visit from a slightly muddy friend?'
  ],
  home:['Oh! The view from this window belongs in my field book.','First observation. I’m very glad I came.'],
  bye:'I’m drawing a little star beside today’s date.',
  no:'No hurry. I’m happy to wander a little longer.'
 },
 sunny:{
  hello:['Hey, teammate!','There’s my champ!'],
  hang:[
   'We’ve got the team, we’ve got the spirit… wanna invent our very own cheer?',
   'I’ve warmed up my loudest quack. Can we make up a team cheer together?'
  ],
  visit:[
   'Timeout, champ! Can I come hang out at your cottage?',
   'My feet are dry and I’ve got my indoor voice ready. Can I come over?'
  ],
  home:['And the crowd goes… shhh. See? Indoor voice!','I like being on your home turf, champ.'],
  bye:'High wing on the way out!',
  no:'You got it, champ. See you around the pond!'
 },
 hazel:{
  hello:['Got a minute?','Hey, neighbor.'],
  hang:[
   'Found a bit of driftwood on the bank. Fancy carving a keepsake together?',
   'I saved a smooth little piece of wood for us. Want to carve something to remember today?'
  ],
  visit:[
   'I’d like to see that cottage with you settled in it. Mind if I come by?',
   'I left the toolbox at home for once. Would a visit from a friend suit you now?'
  ],
  home:['I remember laying these boards. They feel like home now.','Hear that? A good, solid floor under the two of us.'],
  bye:'Thanks for the company. I needed that.',
  no:'Sure thing. I’ll let you get on with your day.'
 }
}

// Any visiting friend can notice one of the pieces the player placed.
const furnitureRemarks={
 bed:'I’d have to count every daisy on that quilt before I fell asleep.',
 rug:'That rug makes me feel like a tiny bug in a daisy.',
 plant:'That plant has a new leaf all curled up like a little secret.',
 plush:'Your teddy looks like a very good listener.',
 sofa:'A toast pillow! Now I want breakfast.',
 lamp:'That lamp makes everything look like warm honey.',
 table:'Tea and a book. You’ve got a whole afternoon right there.',
 books:'I see a tiny bear guarding the books!',
 fishbowl:'Did your fish just wave a fin at me?',
 lilychair:'So that’s how a bee feels when it lands on a flower.',
 pony:'That little pony has the best hair in the village.',
 bureau:'A feather pen! I’d write all my letters with extra loops.',
 tub:'Your rubber duck is winning at hide-and-seek.',
 gramophone:'I bet that gramophone sounds lovely on a rainy day.',
 vanity:'That mirror makes the whole room look twice as sunny.',
 cakecart:'I’ve picked a favorite cake three times already.',
 hideaway:'I see two little ears peeking out of your tent!',
 fireside:'I could sit by that fire until the clock forgot to tick.',
 cooker:'I keep imagining what’s bubbling in that red pot.',
 piano:'I know a duet if you don’t mind a few wrong notes.',
 wardrobe:'I wonder which outfit is your favorite.'
}

;
// Invitations run on active play time. A villager walks over before asking.
// Only the history is saved. Closing the game never leaves a guest stuck.
function neighborVisits({hero,roster,people,walkMate,meet,route,visitHome,stop,visible,area}) {
 const box=document.createElement('section')
 box.id='visitBox'
 box.setAttribute('aria-live','polite')
 box.hidden=true
 $('#village').append(box)
 let event=null,quiet=0
 let wait=Math.max(9,Math.min(120,((state.invites?.after||0)-Date.now())/1000))
 const choose=items=>items[Math.floor(Math.random()*items.length)]
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
 const visiting=()=>event?.phase==='inside'?event.id:''
 const clear=()=>{box.hidden=true;box.innerHTML='';document.body.classList.remove('hasInvite')}
 function bubble(p,line,seconds){
  p.el.querySelector('.asideLine')?.remove()
  if(!line)return
  const label=document.createElement('span')
  label.className='asideLine'
  label.textContent=line
  p.el.append(label)
  event.speech=seconds
 }
 function later(seconds){
  wait=seconds
  state.invites??={}
  state.invites.after=Date.now()+Math.round(seconds*1000)
  G.save()
 }
 function dismiss(){
  clear()
  if(!event)return
  const {actor,original}=event
  if(actor){
   actor.el.classList.remove('calling','visiting')
   actor.el.querySelector('.asideLine')?.remove()
   const locals=people(),index=locals.indexOf(actor)
   if(index>=0){
    if(original&&original.area===area()){locals[index]=original;original.lastCSS=null}
    else{locals.splice(index,1);actor.el.hidden=true}
   }
  }
  event=null
 }
 function retreat(line){
  clear()
  if(!event?.original){if(line)flash(line);return dismiss()}
  const e=event
  e.phase='return';e.elapsed=0
  e.pause=line?2.1:0
  bubble(e.actor,line,2.8)
  e.next=0
 }
 function show(){
  const e=event,v=villagers[e.id],name=pals.name(e.id)
  const history=state.invites??={}
  const firstName=name&&name.length<=14?name:''
  const prompt=callers[e.id][e.kind][(history.counts?.[e.id+e.kind]||0)%2]
  const heading=e.door?'At your door':e.kind==='visit'?'A little house call':'Time together'
  const yes=e.kind==='hang'?'Let’s hang out':e.door?'Come in!':'Come over!'
  const greet=firstName&&Math.random()<.5?esc(firstName)+'! '+esc(prompt):esc(prompt)
  const actions=btn('visitLater','Another time','action light')+btn('visitYes',icon(e.kind==='hang'?'Heart':'House',17)+yes)
  box.className='invitation surface'
  box.style.setProperty('--accent',v.accent)
  box.innerHTML='<div class="inviteText">'+portrait(e.id)+'<div><div class="fromFriend"><b>'+v.name+'</b><span>'+heading+'</span></div><p>'+greet+'</p></div></div><div class="inviteActions">'+actions+'</div>'
  box.hidden=false
  document.body.classList.add('hasInvite')
  e.phase='offer';e.elapsed=0
  if(e.actor)bubble(e.actor,'')
  history.recent=[e.id,...(history.recent||[]).filter(id=>id!==e.id)].slice(0,3)
  history.last=e.kind
  history.counts??={}
  const key=e.id+e.kind
  history.counts[key]=(history.counts[key]||0)+1
  later(85+Math.random()*45)
  audio.speak(e.id)
 }
 function begin(){
  const door=indoors?.id==='house'
  const history=state.invites||{}
  const locals=door?roster:people().filter(p=>Object.hasOwn(callers,p.id)&&p.fade>.9&&distance(p,hero)<16)
  if(!locals.length)return
  // Rotate neighbours, with a small preference for a familiar face.
  const score=p=>{
   const recent=history.recent?.indexOf(p.id)??-1
   return (recent<0?0:(4-recent)*3)+(door?0:visible(p)?0:1.5)
    -Math.min(5,state.friendship[p.id]||0)*.13+Math.random()*2.6
  }
  const original=locals.map(p=>[p,score(p)]).sort((a,b)=>a[1]-b[1])[0][0]
  const id=original.id
  const kind=door||state.house.phase===3&&history.last!=='visit'?'visit':'hang'
  if(door){
   event={id,kind,door}
   show()
   return
  }
  const actor={...original,lastCSS:null,moving:false,fade:1,angle:0}
  people()[people().indexOf(original)]=actor
  actor.el.classList.add('calling')
  event={id,kind,original,actor,phase:'approach',elapsed:0,next:0,side:actor.x<hero.x?-1:1}
  bubble(actor,choose(callers[id].hello),2.7)
 }
 function step(e,dt,speed){
  const p=e.actor,q=e.path?.[0]
  p.moving=false
  if(!q)return true
  const d=distance(p,q),n=Math.min(d,dt*speed)
  if(d>.00001){p.x+=(q.x-p.x)*n/d;p.y+=(q.y-p.y)*n/d;p.moving=d>.025;p.stride=(p.stride||0)+n;p.angle=Math.round(Math.atan2(q.x-p.x,q.y-p.y)*4/Math.PI)}
  if(d<=n+.00001)e.path.shift()
  if(!e.path.length)p.moving=false
  return !e.path.length
 }
 function inviteInside(){
  const {id}=event
  dismiss()
  stop()
  const arriving=indoors?.id!=='house'
  if(arriving)visitHome()
  const actor={...roster.find(p=>p.id===id),...indoors.routes.nearest(0,5.54),moving:false,lastCSS:null,fade:1,angle:0}
  event={id,actor,phase:'inside',elapsed:0,seen:[],phaseTime:0,arriving}
  addGuest()
  box.className='guestBar surface'
  box.innerHTML=btn('talk:'+id,portrait(id)+'<span>'+villagers[id].name+'<small>Visiting · Chat</small></span>','visitTalk')+btn('visitBye','Say goodbye','endVisit')
  box.hidden=false
  const first=G.talk(id)
  refreshHomeBadge()
  state.conversations??={}
  const note=state.conversations[id]??={next:0,answers:{}}
  const bond=note.bond??={}
  bond.visit={date:state.date,line:choose(callers[id].home)}
  G.save()
  if(first)playfield.celebrate(false)
  event.hello=bond.visit.line
 }
 function addGuest(){
  const e=event,p=e.actor
  if(!people().includes(p))people().push(p)
  p.el.hidden=false;p.el.classList.add('visiting');p.lastCSS=null
  Object.assign(p,indoors.routes.nearest(p.x,p.y))
  e.path=indoors.routes.route(p,meet(p.x<hero.x?-1:1,p))
  if(!e.path.length)Object.assign(p,indoors.routes.nearest(0,5.54))
  e.phaseTime=0;e.inspect=''
 }
 function visit(dt){
  const e=event,p=e.actor
  if(e.elapsed>115)return goodbye()
  // Let the host clear the doormat before choosing the spot beside them.
  if(e.arriving){
   if(e.elapsed<.65)return
   e.arriving=false
   addGuest()
  }
  if(!step(e,dt,2.55))return
  if(e.hello){
   bubble(p,e.hello,4.9)
   audio.speak(e.id)
   e.hello=''
  }
  if(e.inspect){
   const line=furnitureRemarks[e.inspect]
   e.seen.push(e.inspect);e.inspect=''
   bubble(p,line,6)
   if(e.seen.length===1){
    state.conversations[e.id].bond.visit.line=line
    G.save()
   }
   audio.speak(e.id)
  }
  e.phaseTime+=dt
  if(e.phaseTime<(e.seen.length?12:5.5))return
  e.phaseTime=0
  // Only admire objects the visitor can reach in this actual layout.
  const items=indoors.props.filter(q=>furnitureRemarks[q.object]&&!e.seen.includes(q.object))
  while(items.length&&e.seen.length<3){
   const q=choose(items)
   items.splice(items.indexOf(q),1)
   const goal=indoors.routes.nearest(q.x,q.y+roomLayout.shape(q.object,q).h+.48)
   if(!goal||distance(goal,hero)<1.15||distance(goal,q)>2.5)continue
   const path=indoors.routes.route(p,goal)
   if(!path.length)continue
   e.path=path;e.inspect=q.object
   return
  }
  e.path=indoors.routes.route(p,meet(p.x<hero.x?-1:1,p))
 }
 function goodbye(){
  if(!visiting())return
  const e=event
  clear();e.phase='goodbye';e.elapsed=0
  bubble(e.actor,callers[e.id].bye,3.5)
  e.actor.moving=false
  e.path=indoors.routes.route(e.actor,{x:0,y:5.55})
  audio.speak(e.id)
  later(100)
 }
 function refresh(){
  // Scene changes rebuild the visible cast. Resume a visit after decorating.
  if(!event)return
  if(visiting()&&indoors?.id==='house'&&!walkMate())addGuest()
  else dismiss()
 }
 function answer(yes){
  if(event?.phase!=='offer'||modal.open)return
  const {id,kind}=event
  if(!yes)return retreat(callers[id].no)
  if(kind==='visit'&&state.house.phase===3)return inviteInside()
  retreat()
  talk(id,false,true)
 }
 function toggle(){
  state.quietVisits=!state.quietVisits
  if(state.quietVisits&&event&&!visiting())retreat()
  if(!state.quietVisits)wait=9
  G.save()
  const button=$('[data-do="visitToggle"]')
  button.textContent=state.quietVisits?'Off':'On'
  button.classList.toggle('light',!!state.quietVisits)
  button.setAttribute('aria-pressed',String(!state.quietVisits))
 }
 function tick(dt){
  if(document.hidden||modal.open||openingStory.active||editing)return
  if(!event){
   if(state.quietVisits||walkMate()||indoors&&(indoors.id!=='house'||state.house.phase!==3))return
   quiet=hero.moving?0:quiet+dt
   wait=Math.max(0,wait-dt)
   if(!wait&&quiet>1.2)begin()
   return
  }
  const e=event,p=e.actor
  e.elapsed+=dt
  if(e.speech>0&&(e.speech-=dt)<=0)bubble(p,'')
  if(e.phase==='inside')return visit(dt)
  if(e.phase==='goodbye'){
   if(e.elapsed>1.7&&step(e,dt,2.4)&&e.elapsed>3.5)dismiss()
   return
  }
  if(e.phase==='return'){
   if(e.elapsed<e.pause)return
   // A routine can move on during the invitation. Rejoin it on the
   // path, or leave by the right exit when it has gone off-screen.
   if((e.next-=dt)<=0){
    e.next=.16
    const original=e.original,here=area()
    const dest=original.area===here?original:here==='square'?{x:11.49,y:2}:
     original.area==='square'?{x:-9.21,y:2}:{x:stops[original.area][1],y:-1.04}
    e.path=route(p,dest)
   }
   if(step(e,dt,3.3))dismiss()
   return
  }
  if(e.phase==='offer'){
   if(e.elapsed>36||p&&distance(hero,p)>4.7)retreat()
   return
  }
  if(e.elapsed>11){wait=22;return retreat()}
  if((e.next-=dt)<=0){
   e.next=.36
   e.path=route(p,meet(e.side,p))
   e.speed??=Math.min(2.35,Math.max(.75,distance(p,e.path.at(-1)||hero)/1.25))
   if(hero.moving)e.speed=2.35
  }
  if(step(e,dt,e.speed)&&!hero.moving&&distance(p,hero)<3.5&&e.elapsed>1.9)show()
 }
 return {tick,answer,goodbye,refresh,visiting,toggle,
  isCaller:p=>p===event?.actor,
  tap(id){
   if(event?.id!==id||event.phase!=='offer')return false
   box.querySelector('[data-do=visitYes]')?.focus({preventScroll:true})
   return true
  },cancelOffer(){if(event&&!visiting()&&event.phase!=='goodbye')dismiss()}}
}

;
// One itinerary per villager, including the parts the player can't see.
// Adjacent departures are staggered by half a minute. The next stop on
// each round is a friend's home, while that friend is still in to host.
function dailyRounds(roster,now=new Date()){
 const period=270
 const order=['poppy','mallow','mochi','pip','sprig','sunny','fern','miso','hazel']
 const hour=now.getHours(),part=h=>h<5||h>=21?3:h<12?0:h<17?1:2
 if((now.getDay()+part(hour))%2)order.reverse()
 const homes=Object.fromEntries(laneHouses.filter(h=>h.id).map(h=>[h.id,h.x]))
 const name=id=>villagers[id].name
 const doors={},mat={x:0,y:5.45}
 for(const id of Object.keys(homes)){
  const room=makeRoom('home_'+id),host=room.hosts[0]
  const seat=room.routes.nearest(-Math.sign(host.x)*1.55,2.68)
  doors[id]={host,seat,routes:room.routes}
 }
 // The first four stops are favorite morning, afternoon, evening and
 // late-night activities. Others fill in the walk between them.
 const spots={
  wool:[-3.13,1.2,'Choosing yarn colors'],tea:[-1.64,4.56,'Having tea'],knit:[2.79,4.19,'Knitting a scarf'],
  moon:[-2.95,5.88,'Moon watching'],sun:[-3.66,3.16,'Testing a sunbeam'],nap:[1.9,5.04,'Taking a catnap'],
  book:[-2.69,5.74,'Reading a chapter'],clues:[-4.45,.04,'Looking for clues'],stars:[3.21,3.97,'Counting stars'],
  birds:[.12,-3.95,'Watching birds'],apple:[-.28,-2.29,'Picking apples'],light:[-2.67,7.96,'Finding fireflies'],
  water:[-2.55,7.31,'Watering flowers'],roses:[-1.97,4.74,'Picking petals'],show:[2.79,3.83,'Rehearsing a waltz'],
  shop:[4.12,-.99,'Tending the shop'],errand:[3.29,.61,'Running errands'],window:[-4.22,-.48,'Window shopping'],
  wind:[3.33,4.86,'Checking the wind'],plane:[-2.84,.67,'Practicing landings'],race:[-3.53,4.34,'Training for a race'],
  cheer:[2.71,3.69,'Cheering on friends'],rail:[5.74,2,'Checking the bridge'],gate:[-2.93,.51,'Mending the fence'],
  bugs:[3.22,3.75,'Counting beetles'],leaf:[-1.44,.37,'Collecting leaves'],tea2:[1.77,.28,'Sharing biscuits'],
  stroll:[-2.83,2.93,'Taking a stroll'],pond:[5.06,4.12,'Watching the river'],hop:[2.35,4.48,'Practicing hops']
 }
 const favorites={
  mallow:'wool knit tea moon window roses tea2',miso:'sun nap errand moon tea book stroll',
  sprig:'wind plane stars pond apple cheer rail',pip:'shop shop apple errand tea2 window stroll',
  poppy:'water roses show moon window tea errand',mochi:'clues book tea stars window apple stroll',
  fern:'birds bugs leaf light roses pond tea2',sunny:'race cheer pond stars errand stroll hop',
  hazel:'gate rail shop moon stroll tea2 pond',biscuit:'hop tea2 roses stars leaf window stroll'
 }
 const exchanges={
  mallow:['Hold this end for me?','Is it a scarf?','It was. Now it’s a rug!'],
  miso:['Shh. Pillow test.','How long does it take?','Another five minutes…'],
  sprig:['You can be the pilot!','Where do we land?','See that cushion?'],
  pip:['Sample my apple butter?','One more spoonful?','That’s the spirit!'],
  poppy:['Ready for my solo?','Front row, please!','Ahem. La la LAAA!'],
  mochi:['The key is missing.','Check your pocket.','Oh. Short book.'],
  fern:['My fern has a guest!','A tiny red beetle?','She has seven spots!'],
  sunny:['Rematch?','Best of three?','Best of thirteen!'],
  hazel:['I made you a stool.','It’s just my size!','I measured your footprints.']
 }
 const hobbies=['Matching wool to flowers','Hunting for a nap spot','Testing a flight path','Delivering parcels','Following butterflies','Gathering petals','Hunting for clues','Watching butterflies','Running laps','Inspecting the fences']
 const tracks=[]
 function plan(p,index,daypart){
  const id=p.id,baby=id==='biscuit',friend=baby?'mallow':order[(index+1)%order.length]
  const home='home_'+id,visit='home_'+friend,own=doors[id],other=doors[friend]
  const pace=[1.61,1.46,2.03,1.89,1.72,1.86,1.6,1.71,2.13,1.72][p.i]
  const steps=[]
  let clock=0,dist=0,point=own.host,area=home
  function add(q,duration,activity,angle=0){
   if(duration<=0)return
   const dx=q.x-point.x,dy=q.y-point.y,d=Math.hypot(dx,dy)
   steps.push({area,x:point.x,y:point.y,dx,dy,d,dist,start:clock,end:clock+duration,
    angle:d>.001?Math.round(Math.atan2(dx,dy)*4/Math.PI):angle,activity})
   dist+=d;clock+=duration;point=q
  }
  const hold=(until,text,angle)=>add(point,until-clock,text,angle)
  const move=(x,y,text,speed=pace)=>add({x,y},Math.hypot(x-point.x,y-point.y)/speed,text)
  const cross=(place,x,y)=>{area=place;point={x,y}}
  function indoorsTo(room,q,text){
   for(const a of room.routes.route(point,q))move(a.x,a.y,text,2)
  }
  function emerge(who,text){
   cross('lane',homes[who],-1.08)
   move(point.x,1.35,text)
  }
  function laneWalk(end,x,y,speed,text){
   // Those who live close by have time to explore the little gardens.
   const hobby=hobbies[p.i]
   let n=0
   const eta=(px,py)=>Math.hypot(x-px,y-py)/speed
   while(end-clock-eta(point.x,point.y)>7){
    const dir=(n+p.i)%2===0?1:-1
    let px=point.x+dir*(4.2+p.i%4)
    if(px< -7||px>58)px=point.x-dir*4.5
    const py=point.y<3?4.42:.72
    if(clock+Math.hypot(px-point.x,py-point.y)/speed+eta(px,py)>end)break
    move(px,py,hobby,speed)
    hold(Math.min(end-eta(px,py),clock+3.5+n%2),hobby)
    n++
   }
   hold(end-eta(point.x,point.y),hobby)
   move(x,y,text,speed)
  }
  const toFriend='Off to see '+name(friend),out='To the square',back='Heading home'
  const at='Visiting '+name(friend)
  hold(28,'At home')
  indoorsTo(own,mat,toFriend)
  emerge(id,toFriend)
  move(homes[friend],1.35,toFriend,Math.max(1.65,pace))
  move(homes[friend],-1.08,toFriend)
  cross(visit,mat.x,mat.y)
  indoorsTo(other,other.seat,at)
  const chatStart=clock
  hold(56.6,at,Math.sign(other.host.x))
  indoorsTo(other,mat,at)
  emerge(friend,out)
  // Use separate sides of the lane for outbound and homeward traffic.
  // Shorter journeys leave time for a detour near the player's plot.
  const bridge=-9.23,x=homes[friend]
  const laneSpeed=Math.max(pace,(x-bridge)/35)
  move(Math.max(-6.95,x-Math.max(2.15,(x-bridge)*.65)),1.28,out,laneSpeed)
  laneWalk(99,bridge,1.75,laneSpeed,out)
  cross('square',11.51,1.75)
  move(6.39,1.75,out)
  // Personal circuits take the paths around the hedges and flower beds.
  const prefs=favorites[id].split(' ')
  const circuit=[prefs[daypart],prefs[4],prefs[(daypart+1)%4],prefs[5],prefs[6],prefs[(daypart+2)%4]]
  let last='',stop=0
  const garden=y=>y>6.8,grove=y=>y< -1.25
  function pathTo(x,y,text){
   const from=point
   if(garden(from.y))move(-2.36,4.73,text)
   else if(grove(from.y))move(.06,.18,text)
   else if(from.y<0)move(from.x,.4,text)
   if(garden(y))move(-2.36,4.73,text)
   else if(grove(y))move(.06,.18,text)
   else if(y<0)move(x,.4,text)
   move(x,y,text)
  }
  while(clock<193){
   const next=circuit[stop++%circuit.length]
   if(last===next)continue
   const [x,y,text]=spots[next]
   pathTo(x,y,text)
   const rest=next==='nap'?8.4:2.95+((p.i*7+stop*3)%6)*.58
   hold(Math.min(201,clock+rest),text,x>1?-1:1)
   last=next
  }
  pathTo(6.37,2.3,back)
  move(11.51,2.3,back)
  cross('lane',bridge,2.3)
  const to=homes[id],speed=Math.max(pace,(to-bridge)/35)
  move((to+bridge)/2,3.76,back,speed)
  laneWalk(249,to,3.76,speed,back)
  move(to,-1.08,back)
  cross(home,mat.x,mat.y)
  indoorsTo(own,own.host,'At home')
  hold(period,'At home')
  return {steps,friend,chatStart}
 }
 for(const p of roster){
  const baby=p.id==='biscuit',i=baby?order.indexOf('mallow'):order.indexOf(p.id)
  // Biscuit gets the early visit, just before Mallow's other guest.
  tracks.push({p,index:i,offset:(period-i*30+(baby?50:0))%period,...plan(p,i,part(hour))})
 }
 let clock=(hour*3600+now.getMinutes()*60+now.getSeconds())%period
 function sample(dt){
  clock=(clock+dt)%period
  for(const track of tracks){
   const {p,index,offset}=track,t=(clock+offset)%period
   if(t<track.t)Object.assign(track,plan(p,index,part(new Date().getHours())))
   track.t=t
   const s=track.steps.find(step=>t<step.end)||track.steps.at(-1)
   const n=Math.min(1,(t-s.start)/(s.end-s.start))
   p.area=s.area;p.x=s.x+n*s.dx;p.y=s.y+n*s.dy;p.activity=s.activity
   p.moving=s.d>.001;p.stride=s.dist+s.d*n;p.angle=s.angle
   p.vx=s.dx/(s.end-s.start);p.vy=s.dy/(s.end-s.start)
   p.fade=s.area==='lane'?Math.min(1,(p.y+1.08)*1.6):s.area==='square'?Math.min(1,(11.51-p.x)*1.4):Math.min(1,(5.45-p.y)*1.7)
   if(s.area==='lane'&&p.x< -8.6)p.fade=Math.min(p.fade,(p.x+9.23)*1.6)
   p.line='';p.social=''
  }
 }
 function mingle(people,owner){
  const host=people.find(p=>p.id===owner)
  if(!host)return
  host.line=host.social=''
  for(const track of tracks){
   const {p,friend,chatStart,t}=track
   if(owner!==friend||t<chatStart||t>56.6||!people.includes(p))continue
   const time=t-chatStart,i=Math.floor(time/4)%3
   host.social=p.id;p.social=host.id
   host.angle=Math.sign(p.x-host.x)
   if(time%4<3.6)(i===1?p:host).line=exchanges[friend][i]
  }
 }
 sample(0)
 return {sample,mingle}
}

;
const $=selector=>document.querySelector(selector)
const G=window.GameSave, state=G.state, audio=window.MeadowAudio, modal=$('#modal')
const periods=['Morning','Afternoon','Evening'], week=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const esc=val=>String(val).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const icon=(name,size=20,fill=false)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6">${shapes[name]}</svg>`
const img=name=>`<img src="assets/${name}.webp" alt="">`
const btn=(a,text,cl='action',label='',more='')=>`<button type="button" class="${cl}" data-do="${esc(a)}" ${label?'aria-label="'+esc(label)+'"':''} ${more}>${text}</button>`
const round=(a,k,label)=>btn(a,icon(k),'small round',label)
const cost=price=>`<span class="cost">${img('coin')}${price}</span>`
const heart=points=>`<span class="stat">${icon('Heart',16,true)} ${points||0}</span>`
const portrait=id=>{
 const i=Object.keys(villagers).indexOf(id),v=villagers[id]
 if(i>=5)return `<span class="portrait neighborArt" style="background:${v.color}"><i style="background-position:${(i-5)*25}% 0%"></i></span>`
 return `<span class="portrait"  style="background:${v.color}"><i style="background-position:${(5+i%2)/6*100}% ${Math.floor(i/2)*40}%"></i></span>`
}
const count=ts=>ts.filter(t=>state.done.includes(t.id)).length
const allDone=()=>G.today().length>0 && count(G.today())===G.today().length
let view='',folded=false,tab='today',changing='',lastFriend='',noticeTime,askDelete=false
function flash(msg){
 const el=modal.open?$('#notice'):$('#flash')
 clearTimeout(noticeTime)
 for(const n of [$('#notice'),$('#flash')])n.className=''
 el.textContent=msg
 el.className='show'
 noticeTime=setTimeout(()=>el.className='',2200)
}
function clock(){
 const now=new Date()
 const night=now.getHours()>=19||now.getHours()<6
 const clockIcon=$('.clock img')
 if(night&&!clockIcon.hidden)clockIcon.insertAdjacentHTML('afterend','<i class="nightSky">'+icon('Moon',32,true)+icon('Sparkles',14,true)+'</i>')
 if(!night) $('.nightSky')?.remove()
 clockIcon.hidden=night
 $('#time').textContent=now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})
 $('#date').textContent=now.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})
 if(G.checkDay()){
  hud()
  if(view==='tasks')journal()
  flash('A new day in Clover Cove!')
 }
}
function toggleBtn(t,small=false){
 const checked=state.done.includes(t.id)
 const content=`<span class="check">${checked?icon('Check',16):''}</span><span class="trim">${esc(t.title)}${villageHelp.tag(t)}${t.source&&!small?'<span class="meta">'+icon(t.source==='gmail'?'Mail':'CalendarDays',14)+esc(taskInbox.sourceLabel(t))+'</span>':''}</span>`
 return btn('toggle:'+t.id,content,(small?'quick':'task')+(checked?' done':''),t.title,`role="checkbox" aria-checked="${checked}"`)
}
function soundBtn(){
 $('#sound').innerHTML=icon(state.sound?'Volume2':'VolumeX',25)
 $('#sound').setAttribute('aria-label',state.sound?'Mute audio':'Turn on sound')
 $('#sound').setAttribute('aria-pressed',state.sound)
}
function hud(){
 const ts=G.today(),n=count(ts)
 $('#coins').textContent=state.coins.toLocaleString()
 $('#settings').innerHTML=icon('Settings',25)
 soundBtn()
 const list=periods.flatMap(p=>ts.filter(t=>t.period===p)).sort((a,b)=>Number(state.done.includes(a.id))-Number(state.done.includes(b.id))).slice(0,3)
 let quick=btn('tasks',img('tasks')+'<b>Daily tasks</b><span class="badge">'+n+'/'+ts.length+'</span>','taskTop','Open daily tasks')
 quick+=round('fold',folded?'ChevronUp':'ChevronDown',folded?'Show checklist':'Hide checklist')
 let detail=`<div class="track"><i style="width:${ts.length?n/ts.length*100:0}%"></i></div>`
 if(!ts.length)detail+='<p class="sub">Your day is open. Add a routine!</p>'
 else if(allDone())detail+=`<div class="row">${img('gift').replace('<img','<img width="46"')}<p>All done for today!</p></div>`
 else detail+=list.map(t=>toggleBtn(t,true)).join('')
 const gift=allDone()&&!state.claimed
 detail+='<div class="quickfoot">'+(gift?btn('claim','Claim gift '+cost(50),'action gold'):btn('tasks','View all tasks '+icon('ChevronRight',16)))+taskInbox.inboxButton()+btn('add',icon('Plus'),'round','Add task')+'</div>'
 $('#summary').classList.toggle('compact',folded)
 $('#summary').innerHTML='<div class="row">'+quick+'</div>'+(folded?'':detail)
 $('#mapButton').innerHTML='<span class="round surface">'+mapArt+'</span>Map'
 $('nav').innerHTML=['tasks','bag','shop','friends','map'].map(id=>btn(id,`<span class="round surface">${id==='map'?mapArt:img(id)}${id==='tasks'?'<span class="badge">'+n+'/'+ts.length+'</span>':''}</span>${id[0].toUpperCase()+id.slice(1)}`,'menuItem')).join('')
 refreshHomeBadge()
}
function page(id,title,body,footer='',back='',keep=false){
 const scroll=keep?$('.scroll')?.scrollTop:0
 const focused=keep?document.activeElement?.dataset.do:''
 view=id
 $('#paper').innerHTML=`<header class="cap">${back?round(back,'ArrowLeft','Back'):''}<h1 id="heading" class="title">${title}</h1>${round('close','X','Close')}</header><div class="scroll">${body}</div>${footer?'<div class="foot">'+footer+'</div>':''}`
 if(!modal.open){
  modal.showModal()
  // Make the input boundary explicit when a map visit rebuilds the HUD.
  // Mobile Chromium can otherwise keep the former scene inert after close.
  $('#village').inert=true
  audio.play('open');$('#flash').className=''
 }
 $('.scroll').scrollTop=scroll||0
 if(focused)Array.from(modal.querySelectorAll('button')).find(b=>b.dataset.do===focused)?.focus({preventScroll:true})
}
function closePanel(){
 if(modal.open){
  modal.close()
  $('#village').inert=false
 }
 $('#notice').className=''
 view=''
 audio.play('close')
}
modal.addEventListener('cancel',e=>{e.preventDefault();closePanel()})
modal.addEventListener('click',e=>{if(e.target===modal)closePanel()})
function journal(keep=false){
 const today=tab==='today',tasks=today?G.today():state.tasks.filter(t=>!t.source)
 let body=taskInbox.tabs(today,tasks)
 if(today)body+=villageHelp.journalBar()
 if(tab==='inbox'){
  page('tasks',img('tasks')+'Daily tasks',body+taskInbox.contents(),btn('tab:today','See today’s tasks '+icon('ArrowRight',17)),'',keep)
  return
 }
 if(!tasks.length)body+='<div class="stack empty center">'+img('tasks')+'<p>'+(today?'No tasks scheduled for today.':'Your journal is empty.')+'</p></div>'
 periods.forEach((p,i)=>{
  const rows=tasks.filter(t=>t.period===p)
  if(!rows.length)return
  body+=`<section class="section"><h3>${icon(['Sunrise','Sun','Moon'][i])} ${p}</h3>`
  for(const t of rows){
   const sched=t.days.length===7?'Every day':t.days.map(d=>week[d].slice(0,3)).join(', ')
   const line=today?toggleBtn(t)+(state.earned.includes(t.id)?'':cost(villageHelp.payout(t))):btn('edit:'+t.id,`<span class="trim">${esc(t.title)}<span class="meta">${sched}</span></span>`,'task')
   body+='<div class="row entry">'+line+btn('edit:'+t.id,icon('Pencil',16),'round small plain','Edit '+t.title)+'</div>'
  }
  body+='</section>'
 })
 if(today&&tasks.length)body+=`<div class="gift">${img('gift')}<div class="grow"><b>${state.claimed?'Gift collected':'Daily gift'}</b><p class="sub">${state.claimed?'Come back tomorrow!':allDone()?'Your 50 coins are ready!':!state.biscuit?'Finish all tasks for 50 coins and a baby alpaca.':'Finish all tasks for 50 coins.'}</p></div>${!state.claimed&&allDone()?btn('claim','Claim','action gold'):''}</div>`
 if(!today)body+='<p class="sub" style="margin-top:16px">Choose a routine to change its name, time of day, or repeat days.</p>'
 page('tasks',img('tasks')+'Daily tasks',body,btn('add',icon('Plus')+' Add task'),'',keep)
}
function editTask(id){
 changing=id
 const t=state.tasks.find(t=>t.id===id)||{title:'',days:[0,1,2,3,4,5,6],period:'Morning'}
 const body=`<form id="edit" class="stack"><label>Task name<input maxlength="${t.source?100:80}" required id="taskname" placeholder="e.g. Water my plants" autocomplete="off" value="${esc(t.title)}"></label>
 <label>Time of day<select id="period">${periods.map(p=>`<option ${t.period===p?'selected':''}>${p}</option>`).join('')}</select></label>
 ${t.source?taskInbox.info(t):`<div><div class="row"><span class="label grow">Repeat on</span>${btn('every','Every day','link')}</div>
 <div class="days">${week.map((d,i)=>btn('day:'+i,d[0],'day',d,`aria-pressed="${t.days.includes(i)}"`)).join('')}</div></div>`}
 <div class="row sub">${cost(20)} for the first check each day</div>
 ${id?btn('remove',icon('Trash2',17)+' Delete task','link red'):''}</form>`
 page('edit',id?'Edit task':'New task',body,'<button type="submit" class="action" form="edit">Save task</button>','back')
 if(!id)$('#taskname').focus()
}
function saveTask(){
 const title=$('#taskname').value.trim()
 const once=state.tasks.find(t=>t.id===changing)?.source
 const days=once?[0,1,2,3,4,5,6]:Array.from(document.querySelectorAll('.day[aria-pressed=true]'),b=>+b.dataset.do.split(':')[1])
 if(!title)return flash('Give your task a name first.')
 if(!days.length)return flash('Pick at least one day.')
 const args=[title,$('#period').value,days]
 if(changing)G.edit(changing,...args)
 else G.add(...args)
 if(!days.includes(new Date().getDay()))tab='routines'
 audio.play('done')
 hud();journal();flash(changing?(once?'Task saved!':'Routine saved!'):'Task added!')
}
function shop(bag=false,keep=false,section=0){
 const dept=bag?'collection':'department'
 const tools=tabsFor(dept,['Village','Clothes','Furniture'],section)
 const h=state.house,art=[]
 const desc=section===2?'For your cottage':section===1?'Outfits':'For the village'
 let body='<div class="market">'+tools+'<div class="stack"><div class="balance"><span>'+desc+'</span>'+cost(state.coins)+'</div>'
 if(bag&&section===0)body+=orchard.note()
 let cards='',note=''
 if(section===1){
  for(const [id,[name,price]] of tailoring.entries()){
   const owned=ownsCut(id)
   if((bag&&!owned)||(!bag&&!id))continue
   const look={...state.look,cut:id}
   const action=(bag?'closetTry:':'shopTry:')+id
   const label=outfitName(look)
   art.push(look)
   cards+='<button type="button" data-do="'+action+'" class="shopItem tryItem" aria-label="Try on '+label+'"><canvas width="320" height="292"></canvas><b>'+label+'</b>'+
    (owned?'<span class="action">Wear</span>':'<span class="action gold">Try '+cost(price)+'</span>')+'</button>'
  }
  note='Try on any outfit. Buy it once to wear every color.'
 }else if(section===2){
  for(const [id,[name,price]] of Object.entries(furniture)){
   const owned=h.owned.includes(id)
   if(bag?!owned:!price)continue
   const control=owned?btn('placeFurniture:'+id,h.phase===3?'Place':'Plan','action','Place '+name):
     btn('furnishBuy:'+id,cost(price),'action gold','Buy '+name+' for '+price+' coins')
   cards+='<div class="shopItem">'+img(id)+'<b>'+name+'</b>'+control+'</div>'
  }
  note=h.phase===3?'Arrange your furniture in Home → Decorate.':'Try your furniture in Home → Plan room while you build.'
 }else{
  for(const id of bag?state.owned:Object.keys(catalog)){
   const item=catalog[id],owned=state.owned.includes(id),placed=!!state.placed[id]
   let control=''
   if(owned){
    control=btn('place:'+id,placed?'Move':'Place','action',(placed?'Move ':'Place ')+item.name)
    if(placed)control='<div class="row">'+control+btn('store:'+id,icon('Package',18),'round small','Put away '+item.name)+'</div>'
   }else control=btn('buy:'+id,img('coin')+' '+item.price,'action gold','Buy '+item.name+' for '+item.price+' coins')
   cards+='<div class="shopItem">'+img(id)+'<b>'+item.name+'</b>'+control+'</div>'
  }
  note=bag?'Tap a decoration in the village to move it.':'Earn 20 coins per task, or 30 with a helper.'
 }
 body+=cards?'<div class="grid">'+cards+'</div><p class="sub center">'+note+'</p>':
  '<div class="stack center empty">'+img('bag')+'<h2>No decorations yet</h2><p>Spend coins from your daily tasks on decorations for the village.</p></div>'
 body+='</div></div>'
 page(bag?'bag':'shop',img(bag?'bag':'shop')+(bag?'My bag':'Pip’s shop'),body,btn((bag?'department:':'collection:')+section,bag?'Visit shop':'Open bag','action light')+btn('tasks','Daily tasks'),'',keep)
 modal.querySelectorAll('.tryItem canvas').forEach((canvas,i)=>{
  canvas.getContext('2d').drawImage(Avatar.portrait(art[i]),20,28,472,429,0,0,320,292)
 })
}
function friends(){
 let body='<div class="stack"><p class="sub">Tap a friend to chat, or find them on their rounds.</p>'
 for(let [id,v] of Object.entries(villagers)){
  if(id==='biscuit'&&!state.biscuit){body+='<div class="tile row">'+portrait(id)+'<p class="sub">Claim your first daily gift to meet Biscuit, the baby alpaca.</p></div>';continue}
  const {place,activity,withYou,owner}=playfield.location(id)
  const home=owner===id||withYou
  const note=activity===place||owner&&owner!==id||withYou?activity:place+' · '+activity
  const chat=btn('talk:'+id,portrait(id)+'<span class="grow"><b>'+v.name+'</b><span class="interest" style="color:'+v.accent+'">'+v.role+'</span><span class="meta">'+pals.status(id)+'</span><span class="where">'+esc(note)+'</span></span>'+heart(state.friendship[id]),'row friend','Talk to '+v.name)
  const visit=home?btn('visitCottage:home_'+id,icon('House',21)+'Visit','visitFriend','Visit '+v.name+'’s home'):
    btn('findFriend:'+id,icon('Footprints',21)+'Find','visitFriend','Find '+v.name+' · '+place)
  body+='<div class="friendLine">'+chat+visit+'</div>'
 }
 page('friends',img('friends')+'Friends',body+'</div>')
}
// A villager can recall each of the player's answers on a later visit.
// A conversation only reads the daily counts, never private task titles.
let chatBack='',currentTopic=''
function talk(id,more=false,invite=false){
 if(!modal.open&&!invite&&playfield.visits.tap(id))return
 if(!more)chatBack=view==='friends'?view:''
 lastFriend=id
 const first=G.talk(id)
 refreshHomeBadge()
 state.conversations??={}
 const notes=state.conversations[id]??={next:0,answers:{}}
 if(invite){pals.beginInvite();return chatPage('palOut',first)}
 let moment=more?'':pals.followUp(id)
 if(!moment&&!more&&notes.pending!=null){
  moment='memory'+notes.pending
  delete notes.pending
 }else if(!moment){
  // Keep unfinished stories available but put new dialogue before a rerun.
  const rotation=['story0','story1','small0','small1','tasks','small2','memory0','memory1']
  for(let i=0;i<rotation.length;i++){
   const topic=rotation[notes.next]
   notes.next=(notes.next+1)%rotation.length
   const answered=notes.answers[topic.slice(-1)]!=null
   if(topic.startsWith('story')&&answered||topic.startsWith('memory')&&!answered)continue
   if(more&&topic===currentTopic)continue
   moment=topic;break
  }
 }
 G.save()
 chatPage(moment,first)
}
function answerFriend(choice){
 const notes=state.conversations[lastFriend]
 const index=Number(currentTopic.slice(-1))
 if(!currentTopic.startsWith('story')||![0,1].includes(choice))return
 notes.answers[index]=choice
 notes.pending=index
 G.save()
 chatPage('response'+index)
}
function chatPage(moment,first=false){
 currentTopic=moment
 const id=lastFriend,v=villagers[id],notes=state.conversations[id]
 const i=Number(moment.slice(-1)),story=v.scenes[i]
 const option=story?.choices[notes.answers[i]]
 let line='',detail='',answers=''
 const personal=moment.startsWith('pal')
 if(personal||moment.startsWith('checkIn')||moment.startsWith('remember')){
  const scene=pals.scene(id,moment)
  line=scene.line;detail=scene.detail;answers=scene.answers
 }else if(moment==='tasks'){
  const routines=G.today(),done=count(routines)
  const progress=done===routines.length?2:done?1:0
  line=routines.length?v.tasks[progress]:v.small[2]
  detail=icon('ListChecks',16)+done+' of '+routines.length+' tasks today'
 }else if(moment.startsWith('story')){
  line=story.line
  answers='<div class="replies">'+story.choices.map(({label},n)=>btn('answer:'+n,icon('MessageCircleMore',17)+'<span class="grow">'+esc(label)+'</span>'+icon('ChevronRight',17),'reply')).join('')+'</div>'
 }else if(moment.startsWith('response')){
  line=option.reply
  detail=icon('MessageCircleMore',15)+'You chose “'+esc(option.label)+'”'
 }else if(moment.startsWith('memory')){
  line=option.memory
  detail=icon('Heart',15,true)+v.name+' remembered your answer'
 }else if(moment==='gift'){
  line=orchard.reply(id)
  detail=icon('Heart',15,true)+' +1 friendship'
 }else line=v.small[i]
 const mark='<span class="emblem">'+icon(v.symbol,19,v.symbol==='Heart')+'</span>'
 const heading='<div class="row identity"><span class="face">'+portrait(id)+mark+'</span><div class="grow"><b>'+v.role+'</b><p class="sub">'+(personal?pals.status(id):v.kind)+'</p>'+
   (first?'<span class="gain">'+icon('Heart',14,true)+' +1 friendship</span>':'')+'</div>'+pals.badge(personal)+'</div>'
 const replay=moment.startsWith('memory')?btn('again:'+i,icon('RotateCcw',15)+' Try another answer','link'):''
 const nickname=pals.name(id)
 if(first&&nickname){
  const hello={
   mallow:'Oh, hi, @.',miso:'Ah, @.',sprig:'@, reporting for duty!',pip:'Welcome, @!',
   biscuit:'@! @!',poppy:'There you are, @!',mochi:'Psst, @…',fern:'@, a moment?',
   sunny:'Give it up for @!',hazel:'Come sit a spell, @.'
  }
  line=hello[id].replaceAll('@',()=>nickname)+' '+line
 }
 const speech='<p class="talk" aria-live="polite">'+esc(line)+'</p>'
 const context=detail?'<div class="sceneNote">'+detail+'</div>':''
 const classes='conversation'+(personal?' together':'')+(moment==='palHug'?' hugging':'')
 const scroller='<div class="'+classes+'" style="--accent:'+v.accent+';--tint:'+v.color+'">'+heading+
   '<div class="words">'+context+speech+answers+replay+'</div></div>'
 let action=moment==='tasks'?btn('tasks','Daily tasks'):btn('pep',icon('Sparkles',18)+' Pep talk')
 if(id==='pip'&&moment!=='tasks')action=btn('shop','Visit shop')
 if(indoors?.hosts.some(p=>p.id===id))action=btn('close','Back to room')
 const body=personal?scroller:scroller+villageHelp.chatButton(id)+orchard.button(id)
 const footer=personal?pals.controls(id,moment):btn('more','Chat more','action light')+action
 page('talk','<span class="speakerName" style="--tint:'+v.color+';--accent:'+v.accent+'">'+v.name+'</span> '+heart(state.friendship[id]),body,
  footer,personal?'palBack':chatBack==='friends'?'friends':'')
 audio.speak(id)
}
function settings(){
 page('settings',icon('Settings',25)+'Settings',`
 <form class="stack" id="settingsForm">
 <label>Your name<input id="playername" maxlength="25" value="${esc(state.name)}" placeholder="What should friends call you?"></label>
 <div class="row tile"><span class="grow">Music &amp; sounds</span>${btn('sound',state.sound?'On':'Off','action '+(state.sound?'':'light'),'Toggle music and sounds')}</div>
 <div class="row tile"><span class="grow">Neighbor invitations</span>${btn('visitToggle',state.quietVisits?'Off':'On',state.quietVisits?'action light':'action','Toggle neighbor invitations','aria-pressed="'+!state.quietVisits+'"')}</div>
 ${btn('guide',icon('CircleHelp')+' How to play','link')}
 ${btn('intro',icon('BookOpen')+' Replay opening story','link')}
 ${window.coveAccount?btn('signout','Sign out','action light'):''}
 <p class="sub" id="saveStatus">${window.coveAccount?esc(window.coveAccount.status):G.persistent?'Saved in this browser. Daily tasks reset at local midnight.':'Browser storage is unavailable. This session won’t be saved.'}</p>
 </form>`,'<button class="action" form="settingsForm">Save settings</button>')
}
function home(back=false){
 const tips=[
  ['Footprints','Explore','Tap to walk or drag the joystick to steer. Pick a stop on the map to visit it. You can also use WASD or the arrow keys.'],
  ['MessageCircleMore','Meet the neighbors','Tap Hang out to check in, go for a walk or spend time together. You’ll earn a heart for your first activity together each day. Open Our story to pick a nickname and revisit keepsakes.'],
  ['Heart','Invitations','Neighbors sometimes walk over to ask you to hang out. Once your cottage is built, they can ask to come over too. Say “Another time” whenever you like. You can pause invitations in Settings.'],
  ['House','Blossom Lane','Open Home to plan your cottage. Each task earns a plank, your daily gift adds two, and your first chat with each neighbor that day earns a heart. Finish the roof after six active days. They can be weeks apart.'],
  ['Heart','Share a golden apple','Pick sparkling apples between the shops in the square. Give one to a friend in a chat for an extra heart. Three grow each day.'],
  ['House','Step inside','Tap any cottage on Blossom Lane or choose Map → Homes to visit a neighbor. Tap their treasures to learn about them. Use Decorate in your own home. Walk onto the clover mat to go outside.'],
  ['Shirt','Dress up','Try a sample in Look or mix your own face, hair, clothes and hat. All faces are free. Buying an outfit unlocks every color.'],
  ['ListChecks','Your real routine','Edit the example tasks in your journal. Check them off as you do them in real life to earn 20 coins each.'],
  ['PawPrint','Team up','Ask a neighbor for help before checking off a task. They’ll suggest a first step and you’ll earn 10 extra coins when you finish.'],
  ['Gift','Your daily gift','Finish today’s list and claim 50 extra coins. Your list refreshes at midnight.'],
  ['Store','Decorate','Find clothes and furniture in Pip’s shop. In Home → Decorate, drag furniture anywhere on the floor or back to the shelf. Tap a piece and choose Rotate. On a keyboard, use R to turn and the arrows to nudge. While you build, use Plan room to save your layout. Pick Exterior to start a renovation and earn a wardrobe. Outdoor decorations go in your bag.']
 ]
 page('home',img('sun')+'Clover Cove','<div class="stack">'+tips.map(([i,k,t])=>'<div><h3 class="row">'+icon(i,19)+k+'</h3><p>'+t+'</p></div>').join('')+'</div>',btn('tasks','My daily tasks'),back?'settings':'')
}
function actions(cmd){
 const [act,id]=cmd.split(':')
 if(act.startsWith('help'))return villageHelp.act(act,id)
 switch(act){
 case 'pickApple':orchard.pick();break
 case 'giveApple':orchard.give(id);break
 case 'map':villageMap();break
 case 'region':id==='homes'?cottageMap():villageMap(id==='lane');break
 case 'findFriend':closePanel();playfield.findFriend(id);break
 case 'visitCottage':closePanel();playfield.travel(id,true);break
 case 'pan':{
  const map=$('#mapView')
  map.scrollBy({left:(id==='next'?1:-1)*map.clientWidth*.84,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  break
 }
 case 'travel':closePanel();playfield.travel(id);break
 case 'sound':
  state.sound=!state.sound;G.save();audio.setEnabled(state.sound);audio.play('open');soundBtn()
  if(view==='settings'){
   const toggle=$('#settingsForm button')
   toggle.textContent=state.sound?'On':'Off';toggle.classList.toggle('light',!state.sound)
  }
  break
 case 'visitYes':playfield.visits.answer(true);break
 case 'visitLater':playfield.visits.answer(false);break
 case 'visitBye':if(view==='talk')closePanel();playfield.visits.goodbye();break
 case 'visitToggle':playfield.visits.toggle();break
 case 'settings':settings();break
 case 'intro':closePanel();openingStory.start(true);break
 case 'signout':window.coveAccount?.signOut();break
 case 'guide':home(true);break
 case 'home':home();break
 case 'close':closePanel();break
 case 'fold':folded=!folded;hud();audio.play('tap');break
 case 'tasks':tab='today';journal();break
 case 'back':journal();break
 case 'accept':case 'skip':case 'restore':case 'reload':case 'skipped':taskInbox.act(act,id);break
 case 'tab':tab=id;journal();audio.play('tap');break
 case 'toggle':{
  const earned=G.toggle(id)
  const assist=villageHelp.reward(id,earned)
  if(state.done.includes(id)){
   audio.play(allDone()?'day':'done')
   playfield.celebrate(allDone())
   if(earned)flash(assist?.message || (allDone()?'+20 coins! All tasks done!':'+20 coins! Well done!'))
  }else audio.play('tap')
  hud();if(view==='tasks')journal(true)
  break
 }
 case 'claim':{
  const first=!state.biscuit
  if(G.claim()){
   audio.play('day');playfield.celebrate(true);hud();if(view==='tasks')journal(true)
   if(first){
    playfield.welcome()
    page('welcome',img('gift')+'Daily gift','<div class="stack center empty">'+portrait('biscuit')+'<h2>Meet Biscuit!</h2><p>You earned 50 extra coins and a new friend. Biscuit will follow you. When you hang out, you can also let this little alpaca explore alone.</p></div>',btn('talk:biscuit','Say hello')+btn('close','Explore','action light'))
   }else flash('Daily gift collected! +50 coins')
  }
  break
 }
 case 'add':if(!view)tab='today';editTask('');break
 case 'edit':editTask(id);break
 case 'every':document.querySelectorAll('.day').forEach(b=>b.setAttribute('aria-pressed','true'));break
 case 'day':{
  const b=document.querySelector('.days').children[id]
  b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');break
 }
 case 'remove':
  page('delete','Remove task?','<p>This removes “'+esc(state.tasks.find(t=>t.id===changing).title)+'” from your game. You keep the coins you’ve earned.</p>',btn('edit:'+changing,'Cancel','action light')+btn('delete','Delete','action danger'));break
 case 'delete':G.remove(changing);hud();journal();flash('Task removed');break
 case 'shop':shop();break
 case 'department':case 'collection':shop(act==='collection',false,+id);break
 case 'closetTry':case 'shopTry':wardrobe(true,+id,act==='shopTry'?'department:1':'collection:1');break
 case 'bag':shop(true);break
 case 'friends':friends();break
 case 'palBook':case 'palRead':case 'palBack':case 'palHang':case 'palDay':case 'palHug':
 case 'palMood':case 'palBiscuit':case 'palWalk':case 'palOut':case 'palPick':case 'palAgain':pals.act(act,id);break
 case 'talk':talk(id);break
 case 'more':talk(lastFriend,true);break
 case 'answer':answerFriend(+id);break
 case 'pep':chatPage('tasks');break
 case 'again':chatPage('story'+id);break
 case 'buy':
  if(G.buy(id,catalog[id].price)){
   hud();shop(false,true);audio.play('buy');flash(catalog[id].name+' added to your bag!')
  }else flash('Earn '+(catalog[id].price-state.coins)+' more coins with your tasks.')
  break
 case 'place':closePanel();playfield.place(id);break
 case 'store':G.store(id);shop(view==='bag',true);audio.play('pickup');break
 case 'cancel':playfield.place(null);shop(true);break
 default:lifeAction(act,id)
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]')
 if(!b)return
 if(!modal.open)playfield.stop()
 actions(b.dataset.do)
})
document.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.id==='edit')saveTask()
 if(e.target.id==='settingsForm'){state.name=$('#playername').value.trim();G.save();closePanel();flash('Settings saved!')}
})
document.addEventListener('pointerdown',()=>{if(state.sound)audio.setEnabled(true)},{once:true})
document.addEventListener('visibilitychange',clock)
window.addEventListener('focus',clock)
setInterval(clock,10000)
setupVillage();clock();hud();taskInbox.start()

;
const playfield=(()=>{
 const canvas=$('#world'),c=canvas.getContext('2d',{alpha:false}),crossing=$('#crossing')
 const defs=[
  ['mallow',-3.38,1.24,1.25,1.03],['miso',-1.77,4.43,1.19,1.02],
  ['sprig',3.39,3.75,1.2,1.16],['pip',4.34,-.96,1.2,1.03]
 ]
 const laneDefs=[
  ['poppy',-3.48,1.38,1.13,1.05],['mochi',25.14,4.54,1.17,1.16],
  ['fern',36.34,2.48,1.17,1.1],['sunny',51.91,3.98,1.08,1.02],['hazel',3.17,.48,1.21,1.04]
 ]
 let lane=false,arrival='',avatarSheet
 const steering=makeSteering(()=>{walk=null;arrival='';keys.clear()},()=>!!placing||editing||modal.open||!u)
 const K=Math.sin(Math.PI*32/180),tau=2*Math.PI
 const clamp=(n,min,max)=>Math.min(max,Math.max(n,min))
 const assets={},keys=new Set(),particles=[]
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
 const hero={id:'me',x:0,y:2.07,k:1.33,angle:0,stride:0,moving:false}
 let pendingCheer=0,cheerStart=-Infinity
 let w,h,u,camX=0,camY=0,l,t,tx,ty,prior=0,placing=null,walk=null,mx=0,my=0,hover=false
 const X=x=>l+x*u,Y=z=>t+z*K*u
 let labelBounds=[]
 function resize(){
  steering.reset()
  let d=Math.min(devicePixelRatio||1,2)
  w=canvas.clientWidth;h=canvas.clientHeight
  canvas.width=w*d;canvas.height=h*d
  c.setTransform(d,0,0,d,0,0)
  // Resizing resets the canvas state. Filter reduced-size scenery as the camera pans.
  c.imageSmoothingQuality='medium'
  u=Math.max(w/31.9,h/19,Math.min(Math.max(w/18.9,h/14.6),h/11.3))
  if(w/h<1)u=Math.max(h/19.6,Math.min(w/8.65,h/12.2))
  if(placing)u=Math.max(w/31.8,h/23.8,Math.min(u,w/14.6))
  if(w/h>2.25)u=Math.max(w/31.8,h/9.8)
  if(indoors){
   if(editing){
    const tray=$('#decorTray').getBoundingClientRect()
    const top=$('.decorBar').getBoundingClientRect().bottom
    u=Math.max(1,Math.min(w/13.13,(tray.top-top)/8.96))
    l=w/2;t=(top+tray.top)/2+.54*u
   }else u=Math.max(w/19.94,h/17.94,Math.min(w/13.7,h/10.25))
  }
  // Measure once per layout. Edge cottages can pass behind the clock
  // and toolbar as the camera pans, especially in landscape.
  if(!indoors)labelBounds=['.clock','.tools','#life'].map(sel=>$(sel).getBoundingClientRect())
  camera(1)
 }
 function camera(dt){
  if(indoors){
   if(editing)return
   const scale=dt===1?1:1-Math.exp(-dt*7)
   const xLimit=Math.max(0,Math.min(9.96-w/(2*u),6.85-w/(2*u)))
   const yLimit=Math.max(0,8.98-h/(2*u))
   camX+=(hero.x*xLimit/5.78-camX)*scale
   camY+=(clamp(-.89+.13*hero.y,-yLimit,yLimit)-camY)*scale
   l=w/2-camX*u;t=h/2-camY*u
   return
  }
  const edgeX=Math.max(0,15.94-w/(2*u)),edgeY=Math.max(0,11.95-h/(2*u))
  const portrait=w/u<12
  const rightEdge=lane?66.74-w/(2*u):edgeX
  tx=clamp(placing?0:lane?hero.x:hero.x*(portrait?.96:.74),-edgeX,rightEdge)
  ty=clamp(placing?0:(hero.y-2.07)*K*.8-.08,-edgeY,edgeY)
  const smooth=dt===1?1:1-Math.exp(-dt*(portrait?8:6))
  camX+=(tx-camX)*smooth;camY+=(ty-camY)*smooth
  if(!placing){
   const band=Math.max(.15,w/(2*u)-1.22)
   camX=clamp(clamp(camX,hero.x-band,hero.x+band),-edgeX,rightEdge)
  }
  l=w/2-camX*u;t=h/2-camY*u
 }
 // Frame the conversation in the part of the screen above the speech bubble.
 // The original camera stays available for pathfinding and pointer coordinates.
 let speaker=null,conversationZoom=0,guest=null,hug=0,hugTime=0
 // A chat opened through Friends may be with a neighbour from another area.
 // Stage that visit only during dialogue, leaving their map position intact.
 function frameChat(dt){
  if(view!=='talk'||!modal.open){speaker=guest=null;hug=hugTime=0;return}
  let friend=people.find(p=>p.id===lastFriend)
  if(!friend){
   if(guest?.id!==lastFriend){
    const person=roster.find(p=>p.id===lastFriend)
    if(!person)return
    guest={...person,...togetherSpot(hero.x>0?-1:1,person),moving:false,fade:1}
   }
   friend=guest
  }else guest=null
  const hugging=currentTopic==='palHug'
  hugTime=hugging?hugTime+dt:0
  hug=reduced?Number(hugging):hug+(Number(hugging)-hug)*(1-Math.exp(-dt*8))
  const space=modal.getBoundingClientRect().top
  if(space<115){speaker=null;return}
  if(friend!==speaker){speaker=friend;conversationZoom=0}
  const mix=conversationZoom=reduced?1:1-(1-conversationZoom)*Math.exp(-dt*10)
  const dx=Math.abs(hero.x-friend.x),dy=Math.abs(hero.y-friend.y)*K
  const both=w/(dx+3.7)>=u&&space/(dy+3.3)>=u*.82
  const focusX=both?(hero.x+friend.x)/2:friend.x
  const feet=both?Math.max(hero.y,friend.y):friend.y
  const zoom=Math.max(u,Math.min(1.65*u,w/((both?dx:0)+3.7),space/((both?dy:0)+3.3)))
  const boundX=zoom*(indoors?9.98:15.98),boundY=zoom*(indoors?8.98:11.98)
  const centre=space/2+zoom*(1.07+(both?dy/2:0))
  l+=(clamp(w/2-focusX*zoom,w-(lane&&!indoors?66.78*zoom:boundX),boundX)-l)*mix
  t+=(clamp(centre-feet*K*zoom,h-boundY,boundY)-t)*mix
  u+=(zoom-u)*mix
 }
 function resident([id,x,y,k,width],i){
  const el=document.createElement('button')
  el.className='target'
  el.setAttribute('aria-label','Talk to '+villagers[id].name)
  el.innerHTML='<span class="nameTag">'+villagers[id].name+'</span>'
  $('#targets').append(el)
  el.onclick=()=>{stop();talk(id)}
  return {id,x,y,k,width,i,el}
 }
 const mainFriends=defs.map(resident)
 const laneFriends=laneDefs.map((d,i)=>resident(d,i+5))
 const baby=resident(['biscuit',0,0,.84,1],4)
 const roster=[...mainFriends,baby,...laneFriends]
 for(const p of roster)p.el.hidden=true
 const rounds=dailyRounds(roster)
 let people=[],buddy
 function welcome(){
  if(buddy||state.biscuitRoams)return
  buddy={...baby,moving:false,fade:1,stride:0,angle:0}
  residents()
 }
 function toggleBiscuit(){
  if(!state.biscuit)return
  state.biscuitRoams=!state.biscuitRoams;G.save()
  if(state.biscuitRoams){buddy=null;residents()}
  else welcome()
  flash(buddy?'Biscuit is following you.':'Biscuit is off exploring!')
 }
 // A visitor borrows their resident's sprite and hit target. Leave their
 // normal map location intact so ending a walk returns them home.
 let partner=null,outingTime=0,remark=0
 const visits=neighborVisits({
  hero,roster:[...mainFriends,...laneFriends],people:()=>people,walkMate:()=>partner,
  meet:togetherSpot,route:outdoorRoute,visitHome,stop,area:currentArea,
  visible:p=>X(p.x)>24&&X(p.x)<w-24&&Y(p.y)>80&&Y(p.y)<h-70
 })
 const walkLines={
  mallow:['Let’s match our steps. Left, left… oops!','That sky would make a lovely scarf.','Can we take the long way back?'],
  miso:['Slow stroll today?','I’m saving that sunbeam for later.','I like our quiet walks.'],
  sprig:['Co-pilot, pick a heading!','I can fly, but I like your pace.','Best expedition yet.'],
  pip:['Shop’s closed. I’m all yours!','A whole afternoon off. Imagine!','These walks are priceless.'],
  poppy:['Two flowers out for a stroll!','What a lovely breeze for my petals.','Let’s make this a tradition.'],
  mochi:['Chapter one. We set out…','That cloud looks like a comma.','I’m keeping this page forever.'],
  fern:['Listen. A bird answered us!','Look for tiny clover leaves.','We make good trail buddies.'],
  sunny:['Double trouble, here we come!','We’re in perfect step!','Same team tomorrow?'],
  hazel:['Tools down. Let’s go!','I built that fence with my sister.','Just us two and the open road.']
 }
 function togetherSpot(side,walker){
  // Keep visiting friends by the mat and the host by their keepsake.
  // Otherwise a companion can cover the whole object on a phone.
  if(indoors?.owner){
   const host=indoors.hosts.find(p=>p.id===walker.id)
   return host?{x:host.x,y:host.y}:indoors.routes.nearest(side*2.23,4.78)
  }
  let best={x:hero.x,y:hero.y},lowest=Infinity
  const choices=[[1.62,.12],[1.54,-1.02],[1.66,1.09],[1.94,-1.73],[1.35,2.14],[1.13,-2.31],[.42,2.52],[.44,-2.4],[.99,.53],[0,1.58]]
  for(const dir of [side,-side])for(const [dx,dy] of choices){
   const x=hero.x+dir*dx,y=hero.y+dy
   if(!(indoors?indoors.routes.legal(x,y):legal(x,y)))continue
   let cost=(dir===side?0:1.4)+Math.abs(dy)*.46+Math.abs(dx-1.62)*1.5
   if(dx<1.25&&Math.abs(dy)<2)cost+=4
   for(const other of people){
    if(other===walker||walker===partner&&other===buddy)continue
    const d=Math.hypot(x-other.x,(y-other.y)*K*.8)
    cost+=Math.max(0,1.75-d)*9
   }
   if(cost<lowest){lowest=cost;best={x,y}}
  }
  return best
 }
 function currentArea(){return indoors?.id||(lane?'lane':'square')}
 const available=p=>p.id!==partner?.id&&(p!==baby||state.biscuit&&!buddy)
 function location(id){
  const p=roster.find(r=>r.id===id)
  const caller=people.find(q=>q.id===id&&visits.isCaller(q))
  const companion=id===partner?.id||id==='biscuit'&&buddy||caller
  const area=companion?currentArea():p.area,owner=roomDefs[area]?.owner
  const other=owner===id&&roster.find(q=>q.id!==id&&available(q)&&q.area===area&&!people.some(a=>a.id===q.id&&visits.isCaller(a)))
  const place=area==='square'?'Village square':area==='lane'?'Blossom Lane':owner===id?'At home':owner?villagers[owner].name+'’s home':roomDefs[area]?.name
  const activity=companion?'With you':other?'Hosting '+villagers[other.id].name:p.activity
  return {area,owner,other:other?.id,place,activity,withYou:!!companion}
 }
 // Borrowed actors keep their own live button until the walk or call ends.
 // Only change the cast when someone actually crosses an area boundary.
 function syncResidents(){
  const area=currentArea()
  for(const p of roster){
   if(people.some(q=>q.id===p.id&&q!==p))continue
   const show=available(p)&&p.area===area
   const i=people.indexOf(p)
   if(show&&i<0){
    people.push(p);p.el.hidden=false;p.lastCSS=null;p.dodge=null
   }else if(!show&&i>=0){
    people.splice(i,1);p.el.hidden=true
    p.el.querySelector('.chatter')?.remove()
   }
  }
  if(indoors?.owner){
   rounds.mingle(people,indoors.owner)
   const home=people.some(p=>p.id===indoors.owner)
   if(home!==indoors.present){
    indoors.present=home
    const greet=$('[data-do="greet"]')
    if(greet)greet.innerHTML=icon('MessageCircleMore',21)+(home?'Chat':'Call '+villagers[indoors.owner].name)
   }
  }
 }
 // Make room for someone approaching from the other direction. Look
 // ahead on the current leg and sidestep gradually, then ease back onto
 // the route. Steering offsets never change the times of house calls.
 function passNeighbors(dt){
  if(indoors)return
  const walkers=people.filter(p=>roster.includes(p))
  const field=paths()[0],obstacles=[hero,...people]
  for(const p of walkers){
   let x=0,y=0
   const first=!p.dodge,offset=p.dodge??={x:0,y:0}
   if(inside(field,p.x,p.y))for(const q of obstacles){
    if(p===q||Math.abs(q.x-p.x)>3.8||Math.abs(q.y-p.y)>4)continue
    const both=walkers.includes(q)
    if(!p.moving&&q.moving)continue
    const dx=p.x-q.x,dy=(p.y-q.y)*.68
    const vx=p.vx-(both?q.vx:0),vy=(p.vy-(both?q.vy:0))*.68
    const speed=vx*vx+vy*vy
    const ahead=speed?clamp(-(dx*vx+dy*vy)/speed,-.38,.67):0
    let ax=dx+vx*ahead,ay=dy+vy*ahead
    const space=q===hero?1.78:1.72
    if(Math.hypot(ax,ay)>=space)continue
    if(Math.hypot(ax,ay)<.13){
     ax=speed?-vy:p.i<(q.i??10)?-1:1
     ay=speed?vx:0
     const n=.1/Math.hypot(ax,ay)
     ax*=n;ay*=n
    }
    const d=Math.hypot(ax,ay)
    const push=(space-d)*clamp(2.3-Math.abs(ahead)*3,0,1)*(both&&p.moving===q.moving?.5:1)
    x+=ax/d*push;y+=ay/d*push/.68
   }
   const dx=x-offset.x,dy=y-offset.y
   const f=dt&&!first?Math.min(1-Math.exp(-dt*7),dt*2/Math.max(.01,Math.hypot(dx,dy))):1
   offset.x=clamp(offset.x+dx*f,-1.36,1.36)
   offset.y=clamp(offset.y+dy*f,-1.86,1.86)
  }
  for(const p of walkers){
   // Taper back to the centerline at doors, paths and bridge entrances.
   const [left,right,top,bottom]=field
   const room=Math.max(0,Math.min(1.6,p.x-left,right-p.x,p.y-top,bottom-p.y))
   const n=Math.min(1,room/Math.max(.01,Math.hypot(p.dodge.x,p.dodge.y)))
   p.x+=p.dodge.x*n;p.y+=p.dodge.y*n
  }
 }
 function residents(){
  for(const p of people){
   p.el.hidden=true;p.el.classList.remove('onWalk')
   p.el.querySelector('.asideLine')?.remove();p.el.querySelector('.chatter')?.remove()
  }
  people=[]
  syncResidents()
  for(const p of [partner,buddy]){
   if(!p)continue
   const side=p===partner?p.side:partner?-partner.side:-1
   Object.assign(p,togetherSpot(side,p),{next:0,trail:[],moving:false,fade:1,angle:0,line:'',social:''})
   if(p===partner)p.el.classList.add('onWalk')
   people.push(p)
  }
  for(const p of people){p.el.hidden=false;p.lastCSS=null}
  visits.refresh()
  syncResidents()
 }
 function findFriend(id){
  const p=roster.find(q=>q.id===id)
  if(!p||id==='biscuit'&&!state.biscuit)return
  const where=location(id)
  if(where.withYou)return talk(id)
  if(where.owner){
   if(indoors?.owner===where.owner)return talk(id)
   return travel(where.area,true)
  }
  stop();visits.cancelOffer();changeArea(where.area==='lane')
  const point=nearest(p.x+(p.x>0?-1:1)*1.83,p.y+1.42)
  Object.assign(hero,point,{angle:0})
  residents();camera(1)
  flash(villagers[id].name+' · '+p.activity)
 }
 function walkWith(id){
  const next=[...mainFriends,...laneFriends].find(p=>p.id===id)
  if(id&&!next)return
  const old=partner
  stop()
  partner=next?{...next,side:next.x<hero.x?-1:1,moving:false,fade:1}:null
  outingTime=0;remark=0
  if(indoors){
   const {lit}=indoors
   indoors={...makeRoom(indoors.id),lit}
   Object.assign(hero,indoors.routes.nearest(hero.x,hero.y))
  }
  residents()
  if(partner){
   sayAlong()
   audio.speak(id)
  }else if(old)flash(villagers[old.id].name+' waved goodbye. See you soon!')
 }
 function sayAlong(){
  if(!partner)return
  const el=partner.el,line=document.createElement('span')
  el.querySelector('.asideLine')?.remove()
  line.className='asideLine'
  line.textContent=walkLines[partner.id][remark++]
  el.append(line)
  setTimeout(()=>line.remove(),4100)
 }
 function follow(dt){
  if(editing||modal.open||indoors?.owner)return
  if(partner&&hero.moving){
   outingTime+=dt
   if(remark<3&&outingTime>remark*6.5)sayAlong()
  }
  for(const p of [partner,buddy]){
   if(!p)continue
   const side=p===partner?p.side:partner?-partner.side:-1
   p.next=(p.next||0)-dt
   if(p.next<=0){
    p.next=hero.moving?.066:.19
    let aim=togetherSpot(side,p)
    if(p===buddy&&partner&&Math.hypot(aim.x-partner.x,aim.y-partner.y)<.89)aim={x:hero.x,y:hero.y}
    if(indoors){
     p.trail=indoors.routes.route(p,aim)
     if(!p.trail.length)p.trail=indoors.routes.route(p,hero)
    }else p.trail=outdoorRoute(p,aim)
   }
   const target=p.trail?.[0]
   p.moving=false
   if(!target)continue
   const dx=target.x-p.x,dy=target.y-p.y,d=Math.hypot(dx,dy)
   // Ease into position beside the player instead of sprinting and
   // stopping every time the follower receives a new waypoint.
   const final=p.trail.length===1
   const step=Math.min(d,dt*4.8,final?Math.max(dt*.72,d*(1-Math.exp(-dt*8))):d)
   if(d>.001){
    p.x+=dx*step/d;p.y+=dy*step/d
    p.stride=(p.stride||0)+step;p.moving=d>.03;p.angle=Math.round(Math.atan2(dx,dy)*4/Math.PI)
   }
   if(d<=step+.001)p.trail.shift()
  }
 }
 function markers(){
  const nearExit=!indoors&&(lane?hero.x< -6.2:hero.x>6.3)
  if(crossing.hidden===nearExit){
   crossing.hidden=!nearExit
   if(nearExit){
    crossing.dataset.do=lane?'travel:plaza':'travel:lane'
    crossing.innerHTML=lane?icon('ArrowLeft',17)+' Village square':'Blossom Lane '+icon('ArrowRight',17)
   }
  }
  for(let p of people){
   const {el,id,k,i}=p
   const height=[1.64,1.15,1.4,1.44,1.64,1.68,1.27,1.42,1.23,1.63][i]*k*u,width=p.width*k*u
   const left=X(p.x)-width/2, top=Y(p.y)-height
   if(el.dataset.greeted!==String(state.talked.includes(id))){
    el.dataset.greeted=state.talked.includes(id)
    el.querySelector('.bubble')?.remove()
    const bubble=document.createElement('span')
    const v=villagers[id]
    bubble.className='bubble '+(state.talked.includes(id)||id==='biscuit'?'tiny':'')
    bubble.style.animationDelay=-i*.61+'s'
    bubble.style.color=v.accent
    bubble.innerHTML=icon(v.symbol,18,['Star','Heart','Moon'].includes(v.symbol))
    el.append(bubble)
   }
   const css='opacity:'+Math.max(0,p.fade??1).toFixed(2)+';left:'+left.toFixed(2)+'px;top:'+top.toFixed(2)+'px;width:'+width+'px;height:'+height+'px'
   // Keep the player's path visible, including on narrow screens.
   const overlaps=Math.abs(p.x-hero.x)*u<.82*u+20&&top>Y(hero.y)-2.8*u&&top<Y(hero.y)+30
   el.classList.toggle('nearPlayer',overlaps)
   const words=indoors?.owner&&p.social&&!speaker?p.line:''
   let chat=el.querySelector('.chatter')
   if(words){
    if(!chat){chat=document.createElement('span');chat.className='asideLine chatter';el.append(chat)}
    if(chat.textContent!==words)chat.textContent=words
   }else chat?.remove()
   const line=el.querySelector('.asideLine')
   if(line){
    const a=line.offsetWidth/2+7
    const center=clamp(X(p.x),a,w-a)
    line.style.left=width/2+center-X(p.x)+'px'
    if(visits.isCaller(p)){
     const near=Math.abs(center-X(hero.x))<a+u*.47
     const lift=near?clamp(top-Y(hero.y)+2.7*u,0,Math.max(0,top-line.offsetHeight-85)):0
     line.style.bottom='calc(100% + '+(9+lift)+'px)'
     line.style.setProperty('--tail',clamp(a-15+X(p.x)-center,12,2*a-38)+'px')
    }
   }
   if(css!==p.lastCSS){el.style.cssText=css;p.lastCSS=css}
  }
 }
 function stop(){steering.reset();keys.clear();walk=null;arrival='';hero.moving=false}
 function changeArea(next,x=0,z=2.07){
  if(indoors)leave(false)
  if(next===lane)return
  lane=next
  crossing.hidden=true
  canvas.setAttribute('aria-label',(lane?'Blossom Lane':'Village square')+'. Tap to walk, drag to steer, or use the arrow keys. Tap a villager to talk.')
  hero.x=x;hero.y=z;hero.angle=0;walk=null;arrival=''
  residents();camera(1)
  flash(lane?'Blossom Lane':'Village square')
 }
 function landmark(id){
  if(id==='house')visitHome()
  else if(roomDefs[id])enter(id)
  else if(id==='shop')actions(id)
  else if(id==='out')leave()
  else if(id.startsWith('use:')&&indoors)useObject(id.slice(4))
 }
 function visitHome(){
  stop();changeArea(true)
  hero.x=0;hero.y=.09;hero.angle=0;residents();camera(1)
  if(state.house.phase<3)homeBuilder()
  else enter('house')
 }
 function planRoom(item=''){
  closePanel()
  const h=state.house
  if(h.phase<3&&!h.planned){
   if(!Object.keys(h.inside).length)h.inside={bed:0,plush:2,plant:3,rug:5}
   h.planned=true
   G.save()
  }
  if(indoors?.id!=='house'){changeArea(true);enter('house')}
  decorate(true,item)
 }
 function doorTransition(){
  particles.length=0
  if(!reduced)canvas.animate([{opacity:.12},{opacity:1}],{duration:340,easing:'ease-out'})
 }
 function enter(id){
  stop()
  if(id==='home_biscuit'&&!state.biscuit){
   hero.y=.2;hero.angle=0
   return flash('Claim your first daily gift to meet Biscuit.')
  }
  $('#flash').className=''
  indoors=makeRoom(id)
  Object.assign(hero,indoors.routes.nearest(0,4.5),{angle:4})
  residents()
  crossing.hidden=true
  roomToolbar();resize()
  if(indoors.owner){
   const here=location(indoors.owner)
   if(!indoors.present)flash(villagers[indoors.owner].name+' is out · '+here.place)
   else if(here.other)flash(villagers[here.other].name+' is visiting '+villagers[indoors.owner].name+'!')
  }
  canvas.setAttribute('aria-label',indoors.name+'. Walk with arrows or tap the floor. Walk down onto the clover mat to leave.')
  doorTransition();audio.play('open')
  go(0,1.98);arrival='entered'
 }
 function leave(animate=true){
  if(!indoors)return
  stop()
  const [,x]=stops[indoors.id]
  indoors=null;editing=false;selection=''
  Object.assign(hero,{x,y:.27,angle:0})
  residents()
  canvas.setAttribute('aria-label',(lane?'Blossom Lane':'Village square')+'. Tap to walk or drag to steer.')
  roomToolbar();resize()
  if(animate){doorTransition();audio.play('close')}
 }
 function decorate(active,item=''){
  if(indoors?.id!=='house')return
  arrangement.cancel()
  if(active&&!editing)arrangement.reset()
  if(!active&&state.house.phase<3){leave(false);homeBuilder();return}
  arrangement.select(item)
  stop();editing=active;selection=item
  const {lit,scroll}=indoors
  indoors={...makeRoom('house'),lit,scroll}
  Object.assign(hero,indoors.routes.nearest(hero.x,hero.y))
  if(!active&&!indoors.routes.route(hero,{x:0,y:4.5}).length)Object.assign(hero,indoors.routes.nearest(0,4.5))
  if(!active)residents()
  canvas.setAttribute('aria-label',active?'Drag furniture, or choose a piece and tap the floor. R turns, arrow keys move, Delete puts away.':'My home. Tap to walk or use the arrow keys.')
  roomToolbar();resize()
 }
 function greet(){
  stop()
  if(indoors?.owner)return talk(indoors.owner)
  const near=p=>Math.hypot(hero.x-p.x,hero.y-p.y)
  const friend=people.filter(p=>p!==buddy).sort((a,b)=>near(a)-near(b))[0]
  if(friend)talk(friend.id)
  else if(indoors.id==='boutique')wardrobe()
  else decorate(true)
 }
 // World units and the image atlas share a floor pivot. The same transform
 // positions the art, the live drag preview and the pixel hit test.
 function artFor(object,turn=0){
  const [size,oy]=propSizes[object],im=assets[object]
  const frames=turns.models[object]
  if(frames){
   const f=frames[turn],scale=size/frames[0].w
   return {image:assets.turns,crop:[f.x,f.y,f.w,f.h],width:f.w*scale,height:f.h*scale,ox:f.ox,oy:f.oy}
  }
  return {image:im,crop:[0,0,im.width,im.height],width:size,height:size*im.height/im.width,ox:.5,oy}
 }
 function drawSwatch(canvas,id,turn){
  const a=artFor(id,turn),scale=Math.min(canvas.width/a.width,canvas.height/a.height)
  const width=a.width*scale,height=a.height*scale
  canvas.getContext('2d').drawImage(a.image,...a.crop,(canvas.width-width)/2,(canvas.height-height)/2,width,height)
 }
 const pickBuffer=document.createElement('canvas')
 pickBuffer.width=pickBuffer.height=1
 const pickContext=pickBuffer.getContext('2d',{willReadFrequently:true})
 function indoorHit(x,y){
  if(!editing&&Math.abs(x)<1.3&&y>4.49)return 'out'
  const list=indoors.props.filter(p=>p.object!=='rug').sort((a,b)=>b.y-a.y)
  if(editing)list.push(...indoors.props.filter(p=>p.object==='rug'))
  let base
  for(const p of list){
   const a=artFor(p.object,p.turn)
   const fx=(x-p.x)/a.width+a.ox,fy=(y-p.y)*K/a.height+a.oy
   if(fx<0||fx>=1||fy<0||fy>=1)continue
   const [sx,sy,sw,sh]=a.crop
   pickContext.clearRect(0,0,1,1)
   pickContext.drawImage(a.image,sx+Math.floor(fx*sw),sy+Math.floor(fy*sh),1,1,0,0,1,1)
   if(pickContext.getImageData(0,0,1,1).data[3]>32)return p
   if(!base&&Math.hypot(x-p.x,(y-p.y)*K)<.4)base=p
  }
  return base
 }
 function objectAt(e){
  const {x,y}=ground(e)
  return indoorHit(x,y)?.object
 }
 function indoorClick(x,y){
  stop()
  const hit=indoorHit(x,y)
  if(editing)return arrangement.tap(hit?.object,x,y)
  if(hit==='out'){go(0,5.55);arrival='out';return}
  if(hit){
   const a=roomLayout.angle(hit),near=roomLayout.shape(hit.object,hit).h+.35
   go(hit.x-Math.sin(a)*near,Math.min(4.92,hit.y+Math.cos(a)*near))
   arrival='use:'+hit.object;return
  }
  go(x,y);audio.play('tap')
 }
 function footmark(p,invalid){
  const {w:half,h:depth}=roomLayout.shape(p.object,p)
  c.save()
  c.translate(X(p.x),Y(p.y))
  c.scale(u,u*K)
  c.rotate(roomLayout.angle(p))
  const a=half+.14,b=depth+.13
  c.fillStyle=invalid?'#fa6e67a6':'#67e7bbad'
  c.strokeStyle='#fffde1'
  c.lineWidth=clamp(2.4/u,.045,.11)
  c.beginPath();c.roundRect(-a,-b,2*a,2*b,.27);c.fill();c.stroke()
  c.fillStyle=invalid?'#ba4045':'#268967'
  c.beginPath();c.moveTo(-.24,b-.02);c.lineTo(.24,b-.02);c.lineTo(0,b+.34);c.closePath();c.fill();c.stroke()
  c.restore()
 }
 function paintFurniture(p){
  const {object,x,y,turn}=p
  const a=artFor(object,turn),width=u*a.width,height=u*a.height
  const atX=X(x),atY=Y(y)
  const selected=editing&&(p.preview||!arrangement.moving&&object===selection)
  if(selected)footmark(p,p.invalid)
  if(propSizes[object][2])shadow(atX+width*.04,atY,width*.64)
  c.save()
  if(p.preview)c.globalAlpha=p.invalid?.65:.93
  else if(object===arrangement.moving)c.globalAlpha=.28
  else if(propSizes[object][2]&&!editing&&Math.abs(x-hero.x)<a.width/2+.35&&hero.y<y&&y-hero.y<a.height/K)c.globalAlpha=.54
  c.drawImage(a.image,...a.crop,atX-width*a.ox,atY-height*a.oy,width,height)
  c.restore()
 }
 function visibleProps(){
  const preview=arrangement.preview
  if(!preview)return indoors.props
  const output=[]
  for(const p of indoors.props){
   if(p.object===preview.id)continue
   if(p.object===preview.other){
    if(preview.swap)output.push({...p,...preview.swap})
   }else output.push(p)
  }
  output.push({object:preview.id,...preview.point,preview:true,invalid:preview.invalid})
  return output
 }
 function drawRoom(time){
  const backdrop=assets[indoors.art]
  // Extend the planks and wallpaper in the zoomed-out decorating view.
  const left=l-10*u,top=t-9*u
  c.drawImage(backdrop,left,top,20*u,18*u)
  if(editing){
   if(top>0)c.drawImage(backdrop,0,0,backdrop.width,5,left,0,20*u,top+1)
   if(top+18*u<h)c.drawImage(backdrop,0,backdrop.height-8,backdrop.width,8,left,top+18*u-1,20*u,h-top-18*u+1)
   if(left>0){
    // Continue the side walls in landscape without stretching the windows.
    const strip=backdrop.width*.15,span=3*u
    for(const side of [-1,1]){
     c.save()
     c.translate(side===1?w-left:left,top)
     c.scale(side,1)
     for(let x=0;x<left;x+=span){
      c.save();c.translate(x,0)
      if((Math.round(x/span)%2===0)===(side===1)){c.translate(span,0);c.scale(-1,1)}
      c.drawImage(backdrop,side===1?backdrop.width-strip:0,0,strip,backdrop.height,-.5,0,span+1,18*u)
      c.restore()
     }
     c.restore()
    }
   }
  }
  if(indoors.owner)paintCottage(c,left,top,u)
  for(const p of visibleProps())if(p.object==='rug')paintFurniture(p)
  paintFurniture({object:'mat',x:0,y:5.54})
  if(!editing){
   const d=clamp(.16*u,8,15),y=Y(6.56)+(reduced?0:Math.sin(time*3)*2)
   c.save();c.translate(X(0),y);c.lineCap='round';c.lineJoin='round'
   c.beginPath();c.moveTo(-d,-d*.4);c.lineTo(0,d*.3);c.lineTo(d,-d*.4)
   c.strokeStyle='#b47a41';c.lineWidth=7;c.stroke();c.strokeStyle='#fff6d9';c.lineWidth=4;c.stroke();c.restore()
  }
 }
 function navigate(next,px,py){
  const x=next?px*laneMap.width+laneMap.left:px*22-9,y=(py*laneMap.depth+laneMap.top)/K
  if(y< -1.2){
   if(next){
    const home=laneHouses.find(h=>Math.abs(h.x-x)<3.17)
    if(home)return travel(home.key,true)
   }else{
    if(Math.abs(x)<2&&y< -4.8)return travel('grove')
    if(x>2&&x<6.8)return travel('shop')
    if(x< -2)return travel('boutique')
   }
  }
  if(!next&&y>7.35&&x> -5.12&&x< -.7)return travel('garden')
  stop();changeArea(next)
  // The whole lane is much longer than a phone screen. Start distant
  // map walks on the same block, keeping taps in the world continuous.
  if(next&&Math.abs(x-hero.x)>9)arriveOnLane(clamp(x,-8.5,59.5))
  go(x,y)
 }
 function arriveOnLane(x){
  visits.cancelOffer()
  Object.assign(hero,{x,y:1.64,angle:4})
  residents();camera(1)
 }
 function travel(id,shortcut=false){
  if(!stops[id])return
  stop()
  if(id==='home_biscuit'&&!state.biscuit)return flash('Claim your first daily gift to meet Biscuit.')
  if(indoors?.id===id)return
  const next=id==='lane'||laneHouses.some(h=>h.key===id)
  changeArea(next)
  const [,x,y]=stops[id]
  if(next&&(shortcut||Math.abs(x-hero.x)>9))arriveOnLane(x)
  go(x,y);arrival=id
 }
 function houseLayer(ctx,x,y,scale,home){
  const frame=home.id?home.frame:homeFrame()
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale)
  ctx.beginPath();ctx.ellipse(.14,.13,2.64,1.1,0,0,tau);ctx.fillStyle='#5f331b2c';ctx.fill()
  ctx.drawImage(home.id?assets.cottages:assets.homestead,frame%4*528,Math.floor(frame/4)*528,528,528,-3.3,-5,6.6,6.6)
  ctx.restore()
 }
 function laneLayer(ctx,origin,top,scale,screenWidth){
  const span=27.6*scale
  for(let i=0;i<3;i++){
   const left=origin-16*scale+i*span
   if(left>=screenWidth||left+span<0)continue
   ctx.drawImage(assets['lane'+i],left,top-12*scale,span+.65,24*scale)
  }
  for(const home of laneHouses){
   const x=origin+home.x*scale
   if(x+3.3*scale<0||x-3.3*scale>screenWidth)continue
   houseLayer(ctx,x,top-4.05*K*scale,scale,home)
  }
 }
 function nameplates(ctx,origin,top,scale,screenWidth,mini=false){
  ctx.save()
  const size=mini?scale*.83:clamp(scale*.37,13,19)
  ctx.font='600 '+size+'px Fredoka, Nunito, sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle'
  for(const {id,x} of laneHouses){
   const cx=origin+x*scale
   if(cx+2.3*scale<0||cx-2.3*scale>screenWidth)continue
   let cy=mini?top-6.18*scale:Math.max(size+4,top-6.94*scale)
   const name=id?villagers[id].name:'My home'
   const width=ctx.measureText(name).width+size*1.5
   if(!mini){
    const half=width/2
    // Only draw complete names. Keep the nearest one clear of the HUD,
    // and fade distant labels as they reach the controls.
    let margin=Math.min(cx-half,screenWidth-cx-half)
    for(const r of labelBounds){
     const gap=Math.max(r.left-cx-half,cx-half-r.right,cy-size-r.bottom,r.top-cy-size)
     if(gap<8&&Math.abs(x-hero.x)<2.5)cy=Math.max(cy,r.bottom+size+8)
     else margin=Math.min(margin,gap)
    }
    ctx.globalAlpha=clamp(margin/8,0,1)
    if(!ctx.globalAlpha)continue
   }
   const ink=id?villagers[id].accent:'#347965'
   ctx.fillStyle='#71391d59'
   ctx.beginPath();ctx.roundRect(cx-width/2,cy-size*.65,width,size*1.6,size*.78);ctx.fill()
   ctx.fillStyle='#fffae9'
   ctx.beginPath();ctx.roundRect(cx-width/2,cy-size*.78,width,size*1.56,size*.78);ctx.fill()
   ctx.strokeStyle=id?villagers[id].color:'#a3d9b9';ctx.lineWidth=size*.15;ctx.stroke()
   ctx.fillStyle=ink;ctx.fillText(name,cx,cy)
  }
  ctx.restore()
 }
 function paintMap(mapCanvas,next){
  const ctx=mapCanvas.getContext('2d'),scale=mapCanvas.width/(next?laneMap.width:22)
  ctx.imageSmoothingQuality='high'
  const x0=next?-laneMap.left:9,z0=-laneMap.top
  if(next){
   laneLayer(ctx,x0*scale,z0*scale,scale,mapCanvas.width)
   nameplates(ctx,x0*scale,z0*scale,scale,mapCanvas.width,true)
  }
  ctx.scale(scale,scale);ctx.translate(x0,z0)
  if(!next)ctx.drawImage(assets.world,-16,-12,32,24)
  if(!next)for(const [id,p] of Object.entries(state.placed)){
   const im=assets[id],ratio=1.4/Math.max(im.width,im.height)
   ctx.drawImage(im,p.x-im.width*ratio*.5,p.y*K-im.height*ratio,im.width*ratio,im.height*ratio)
  }
  const caller=people.find(visits.isCaller)
  const neighbors=roster.filter(p=>available(p)&&p.area===(next?'lane':'square')&&p.id!==caller?.id)
  if(caller&&next===lane)neighbors.push(indoors?{...caller,x:stops[indoors.id][1]+1,y:.25}:caller)
  if(partner&&next===lane)neighbors.push(indoors?{...partner,x:stops[indoors.id][1]+1,y:.25}:partner)
  for(const p of neighbors){
   const i=p.i>=5?p.i-5:5+p.i%2,j=p.i>=5?0:Math.floor(p.i/2)*2
   ctx.drawImage(p.i>=5?assets.neighbors:assets.figures,i*224,j*224,224,224,p.x-1.38,p.y*K-2.3,2.76,2.76)
  }
  if(next===lane){
   const x=indoors?stops[indoors.id][1]:hero.x,y=indoors?stops[indoors.id][2]:hero.y
   ctx.beginPath();ctx.arc(x,y*K,.44,0,tau);ctx.fillStyle='#e96554';ctx.fill()
   ctx.strokeStyle='#fff';ctx.lineWidth=.15;ctx.stroke()
   return (x+x0)/laneMap.width
  }
  return x0/laneMap.width
 }
 async function setLook(look=state.look){
  const sheet=await Avatar.paint(look)
  if(look===state.look)avatarSheet=sheet
 }

 function place(id){
  stop();if(id){visits.cancelOffer();changeArea(false)}placing=id;hover=false;resize()
  document.body.classList.toggle('placing',!!id)
  $('#placing').hidden=!id
  if(id)$('#placing').innerHTML='<div class="surface place-card">'+img(id)+'Tap an open spot</div>'+btn('cancel','Cancel','action light')
 }
 // Each walkable strip opens into the main field. Its last two values
 // are a point shared with that field, so every route has a clear way out.
 // Taps, map stops and manual movement use exactly the same boundaries.
 const squarePaths=[
  [-6.98,6.66,-.28,4.9],[-5.48,5.76,4.6,6.91,0,4.72],
  [-4.03,-1.78,4.6,10.74,-2.22,4.75], // flower garden
  [-.93,1.02,-7.3,.32,.08,.18], // apple grove
  [-5.28,-3.61,-1.25,.33,-4.18,.21],[3.09,5.38,-2.18,.33,4,.22],
  [6.26,11.68,1.44,2.56,6.36,2] // bridge
 ]
 const lanePaths=[
  [-9.45,60,-.18,4.75],[-7.5,58.55,4.5,6.52,0,4.61],
  ...laneHouses.map(({x})=>[x-1.08,x+1.08,-1.19,.33,x,.2])
 ]
 const paths=()=>lane?lanePaths:squarePaths
 const inside=([left,right,top,bottom],x,y)=>x>=left&&x<=right&&y>=top&&y<=bottom
 function legal(x,y){return paths().some(rect=>inside(rect,x,y))}
 if(state.biscuit&&!state.biscuitRoams)welcome()
 else residents()
 function canPlace(x,y){
  if(!legal(x,y)||x>6.43||y<-.05||y>6.9||Math.hypot(hero.x-x,hero.y-y)<1.03)return false
  return !people.some(p=>Math.hypot(p.x-x,(p.y-y)*.74)<1.46)&&
    !Object.entries(state.placed).some(([id,p])=>id!==placing&&Math.hypot(p.x-x,(p.y-y)*.74)<1.58)
 }
 function nearest(x,y){
  const distance=p=>Math.hypot(p.x-x,p.y-y)
  return paths().map(([a,b,d,e])=>({x:clamp(x,a,b),y:clamp(y,d,e)}))
   .sort((a,b)=>distance(a)-distance(b))[0]
 }
 function go(x,y){
  if(indoors){
   const points=indoors.routes.route(hero,{x,y})
   walk=points.length?points:null
   return
  }
  walk=outdoorRoute(hero,nearest(x,y))
 }
 function outdoorRoute(from,dest){
  const field=paths()[0]
  // Corners of the paths overlap. Check the actual line before taking
  // a shortcut, so a diagonal tap never sticks on a hedge or riverbank.
  const direct=(a,b)=>{
   const n=Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)*14)
   for(let i=1;i<n;i++)if(!legal(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false
   return true
  }
  function wayOut(p){
   if(inside(field,p.x,p.y))return []
   const [,,,,x,y]=paths().find(rect=>inside(rect,p.x,p.y))||[0,0,0,0,0,2]
   return [{x,y}]
  }
  const route=[...wayOut(from),...wayOut(dest),dest],result=[]
  while(route.length){
   let i=route.length-1
   while(i>0&&!direct(from,route[i]))i--
   from=route[i];result.push(from);route.splice(0,i+1)
  }
  return result
 }
 // Each full cycle covers 1.6 world units. Use actual displacement so
 // sliding along a wall and slow joystick input keep feet in step.
 function recordStep(ox,oy){
  const dx=hero.x-ox,dy=hero.y-oy,d=Math.hypot(dx,dy)
  if(d<=.0001)return
  hero.moving=true
  hero.stride=(hero.stride+d)%1.6
  const heading=Math.atan2(dx,dy)*4/Math.PI
  const delta=Math.abs(heading-hero.angle)
  // Leave a small dead band at the seams between the eight directions.
  if(Math.min(delta,8-delta)>.58)hero.angle=Math.round(heading)
 }
 function move(dt){
  let dx=+keys.has('right')-keys.has('left'),dy=+keys.has('down')-keys.has('up')
  if(!walk&&arrival){
   const arrived=arrival;arrival='';hero.angle=0;hero.moving=false;landmark(arrived);return
  }
  const manual=!walk
  let step=dt*(walk?3.12:2.74)
  if(steering.power){
   dx=steering.x;dy=steering.y/K;step*=steering.power*(1.02+.15*Math.abs(steering.y))
  }
  if(walk){
   const goal=walk[0]
   dx=goal.x-hero.x;dy=goal.y-hero.y
   const distance=Math.hypot(dx,dy)
   if(distance<=step){step=distance;walk.shift();if(!walk.length)walk=null}
  }
  const len=Math.hypot(dx,dy)
  hero.moving=false
  if(!len)return
  const ox=hero.x,oy=hero.y
  let x=ox+step*dx/len,y=oy+step*dy/len
  if(indoors){
   const point=manual?indoors.routes.step(hero,x-ox,y-oy):{x,y}
   hero.x=point.x;hero.y=point.y
   recordStep(ox,oy)
   if(Math.abs(hero.x)<1.18&&hero.y>5.18&&dy>0)leave()
   return
  }
  if(manual&&!lane&&dy>0&&Math.abs(dx)<.23&&oy>4.48&&oy<7.65&&ox>=-3.8&&ox<.44){
   // Follow the bend toward the garden when steering straight down.
   const middle=-1.18-Math.min(1,(oy-4.48)/3.17)*1.76
   x=ox+clamp(middle-ox,-step,step)
  }
  if(manual&&!lane&&dx>0&&ox>6.33&&ox<6.66&&Math.abs(oy-2)<1.3&&Math.abs(dy)<.45){
   y=oy+clamp(2-oy,-step,step)
  }
  // The two path assists above can steer diagonally. Preserve walking
  // speed through the corner, even with the stick held straight ahead.
  const travel=Math.hypot(x-ox,y-oy)
  if(travel>step){
   x=ox+(x-ox)*step/travel
   y=oy+(y-oy)*step/travel
  }
  if(!lane&&x>11.48&&ox>10.7&&dx>0)return changeArea(true,-8.37,2)
  if(lane&&x< -9.19&&ox< -8.6&&dx<0)return changeArea(false,10.81,2)
  if(legal(x,y)){hero.x=x;hero.y=y}
  else if(x!==ox&&legal(x,oy))hero.x=x
  else if(y!==oy&&legal(ox,y))hero.y=y
  else if(walk){walk=null;arrival=''}
  if(manual&&dy<0&&hero.y<-.93){
   const door=lane?laneHouses.find(p=>Math.abs(p.x-hero.x)<.99)?.key:Math.abs(stops.boutique[1]-hero.x)<.83?'boutique':''
   if(door){stop();landmark(door);return}
  }
  recordStep(ox,oy)
 }
 function ground(e){
  const x=(e.clientX-l)/u,y=(e.clientY-t)/(u*K)
  return {x,y}
 }
 function hit(x,y){
  if(indoors)return indoorHit(x,y)
  if(lane){
   if(y< -1.4&&y> -13.85){
    const home=laneHouses.find(p=>Math.abs(p.x-x)<2.7)
    if(home)return 'travel:'+home.key
   }
   return
  }
  if(orchard.hit(x,y))return 'pickApple'
  for(const [id,p] of Object.entries(state.placed)){
   if(Math.abs(x-p.x)<.83&&y-p.y<.15&&y-p.y> -2.34)return 'bag'
  }
  if(x>2.24&&x<6.5&&y< -2.58&&y> -9.53)return 'shop'
  if(x> -6.8&&x< -2.12&&y< -1.34&&y> -10.1)return 'travel:boutique'
 }
 canvas.addEventListener('pointermove',e=>{
  const {x,y}=ground(e)
  mx=x;my=y;hover=true
  canvas.style.cursor=(!placing&&hit(x,y))?'pointer':'crosshair'
 })
 canvas.addEventListener('pointerleave',()=>hover=false)
 canvas.addEventListener('click',e=>{
  const {x,y}=ground(e)
  if(placing){
   if(!canPlace(x,y))return flash('Try a clear spot in the square or on the grass.')
   G.place(placing,x,y);audio.play('buy');burst(x,y,16);place(null);flash('Decoration placed!');return
  }
  if(indoors)return indoorClick(x,y)
  const cmd=hit(x,y)
  if(cmd){stop();actions(cmd);return}
  audio.play('tap');arrival='';go(x,y)
 })
 const keyMap={ArrowLeft:'left',ArrowUp:'up',ArrowRight:'right',ArrowDown:'down',a:'left',d:'right',w:'up',s:'down'}
 window.addEventListener('keydown',e=>{
  if(openingStory.active||modal.open||e.ctrlKey||e.altKey||e.metaKey)return
  if(indoors&&e.key==='Escape'){e.preventDefault();return editing?decorate(false):leave()}
  if(editing)return
  if(e.key==='Escape'&&placing)return actions('cancel')
  const k=keyMap[e.key]||keyMap[e.key.toLowerCase()]
  if(k&&!placing){e.preventDefault();steering.reset();arrival='';walk=null;keys.add(k)}
  else if(!placing&&!e.repeat){
   const action={j:'tasks',b:'bag',f:'friends',m:'sound'}[e.key.toLowerCase()]
   if(action){stop();actions(action)}
   if((e.key===' '&&e.target===document.body)||e.key.toLowerCase()==='e'){
    if(indoors)return greet()
    const friend=people.find(p=>Math.hypot(hero.x-p.x,hero.y-p.y)<2.1)
    if(friend){stop();talk(friend.id)}
   }
  }
 })
 window.addEventListener('keyup',e=>keys.delete(keyMap[e.key]||keyMap[e.key.toLowerCase()]))
 window.addEventListener('blur',stop)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 function oval(x,y,rx,ry,fill){
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fillStyle=fill;c.fill()
 }
 function shadow(x,y,scale){
  c.save();c.translate(x,y);c.scale(scale,scale*.49)
  const grad=c.createRadialGradient(0,0,.05,0,0,1)
  grad.addColorStop(0,'#73410e6b');grad.addColorStop(.62,'#764a213f');grad.addColorStop(1,'#76572800')
  oval(0,0,1,1,grad);c.restore()
 }
 // Give each resident a small, timed gesture while keeping the feet
 // anchored for turns and the shadow on the ground through a hop.
 function mannerism(p,time){
  let lift=0,tilt=0,rest=false
  const pulse=(period,duration,delay=0)=>{
   const phase=((time+period-delay)%period)/duration
   return phase<1?Math.sin(phase*Math.PI)**2:0
  }
  const hop=(period,duration,delay=0)=>{
   const phase=((time+period-delay)%period)/duration
   return phase<1?4*phase*(1-phase):0
  }
  switch(p.id){
   case 'mallow':tilt=-.084*pulse(6,2.6,1);break
   case 'miso':rest=(time+1.7)%10>7.2;tilt=.09*pulse(10,3.6,5);break
   case 'sprig':lift=.25*pulse(5,2.5);tilt=.08*Math.sin(time*4)*lift*4;break
   case 'pip':tilt=.06*(pulse(4.4,.44,1)-pulse(4.4,.44,1.48));break
   case 'biscuit':if(!p.moving)lift=.09*hop(3.8,.31,.75);break
   case 'poppy':tilt=.1*Math.sin(time*3.1)*pulse(6.6,3.4,.35);break
   case 'mochi':tilt=-.07*pulse(8,3.8,2.7);rest=time%8>4.1&&time%8<4.85;break
   case 'fern':tilt=.12*pulse(5.5,2.35,2);break
   case 'sunny':lift=.14*hop(4.2,.39,1.2)+.22*hop(4.2,.51,1.66);break
   case 'hazel':tilt=.034*Math.sin(time*1.4);break
  }
  return {lift,tilt,rest}
 }
 // Several checks in the journal share one cheer when the village is visible.
 function celebrate(big){
  if(!reduced)pendingCheer=Math.max(pendingCheer,big?45:16)
 }
 function happyHop(age){
  if(age<0||age>.7)return null
  const t=clamp((age-.1)/.43,0,1)
  const dip=Math.sin(Math.PI*clamp(age/.1,0,1))**2
  const land=Math.sin(Math.PI*clamp((age-.53)/.17,0,1))**2
  return {lift:1.06*t*(1-t)-.033*dip-.04*land,tilt:-.084*Math.sin(t*Math.PI),rest:age>.07&&age<.52}
 }
 function hearts(age,k,x,y){
  // Stagger the pop and the upward drift, then let each heart fade.
  for(const [delay,side,height,size,color] of [[.09,-.79,1.27,.146,'#ff6483'],[.19,.78,1.44,.17,'#ff7391'],[.34,-.44,1.86,.11,'#ff9cb1']]){
   const t=(age-delay)/.88
   if(t<=0||t>=1)continue
   const radius=clamp(k*size,6,19)*Math.sin(Math.min(1,t*5)*Math.PI/2)*(1-.33*t)
   c.save()
   c.translate(x+k*(side+.102*Math.sin(t*5)*Math.sign(side)),y-k*(height+.91*t))
   c.rotate(.33*side+.1*Math.sin(t*5))
   c.scale(radius,radius)
   c.globalAlpha*=Math.min(1,4*(1-t))
   c.beginPath();c.moveTo(0,.91)
   c.bezierCurveTo(-.32,.66,-1,.17,-1,-.36)
   c.bezierCurveTo(-1,-1.01,-.29,-1.08,0,-.54)
   c.bezierCurveTo(.29,-1.08,1,-1.01,1,-.36)
   c.bezierCurveTo(1,.17,.32,.66,0,.91)
   c.closePath();c.lineWidth=.2;c.lineJoin='round';c.strokeStyle='#fff6dd';c.stroke();c.fillStyle=color;c.fill()
   oval(-.57,-.47,.16,.12,'#fffbeb')
   c.restore()
  }
 }
 function sprite(p,time){
  const main=p===hero,k=u*p.k
  const bridge=indoors||lane?0:clamp((p.x-6.45)/.93,0,1)
  let x=X(p.x),y=Y(p.y)-.24*u*bridge*bridge*(3-2*bridge)
  const embrace=speaker&&hug>.001&&(main||p===speaker)
  if(embrace){
   const direction=(speaker.x<hero.x?-1:1)*(main?-1:1)
   x+=((X(hero.x)+X(speaker.x))/2+direction*.52*u-x)*hug
   y+=(Y(Math.max(hero.y,speaker.y))+(main?0:.12*u)-y)*hug
  }
  const gesture=reduced?null:main?happyHop(time-cheerStart):p.moving?null:mannerism(p,time)
  const blinking=embrace&&hug>.8||!reduced&&(gesture?.rest||(time+(p.i||0)*1.72)%4.53<.128)
  const facing=main&&speaker?Math.sign(speaker.x-hero.x):p.angle
  const col=main?Math.abs(facing):p.i>=5?p.i-5:5+p.i%2
  const left=main&&facing<0&&col!==4
  const player=left?avatarSheet?.left:avatarSheet
  const row=p.moving?1+Math.round(p.stride*4/1.6)%4:blinking?5:0
  const bob=reduced||p.moving||main?0:Math.sin(time*2.82+(p.i||0)*3.6)*.014
  c.save()
  if(!main&&p!==speaker)c.globalAlpha*=clamp(p.fade??1,0,1)
  shadow(x+k*.066,y-k*.032,k*(main?.54-.55*Math.max(0,gesture?.lift||0):.56))
  c.translate(x,y);if(left)c.scale(-1,1)
  if(gesture){c.translate(0,-gesture.lift*k);c.rotate(gesture.tilt)}
  if(embrace)c.rotate((main?.064:speaker.x<hero.x?.09:-.09)*hug)
  if(!main){
   const sheet=p.i>=5?assets.stroll2:assets.stroll
   const moving=p.moving&&p!==speaker
   const heading=p===speaker?Math.sign(hero.x-p.x):moving||p.social||roster.includes(p)?p.angle:0
   const step=moving?Math.round(p.paw*8)%8:blinking?9:8
   const sx=((heading+8)%8+8*(step>=5))*120,sy=((p.i%5)*5+step%5)*160
   c.drawImage(sheet,sx,sy,120,160,-.9*k,(-2.02-bob)*k,1.8*k,2.4*k)
  }else if((p.moving||p.settling)&&player?.walk&&!speaker){
   const count=player.walk.height/112
   // When a mirrored body takes over, exchange left and right strides.
   // The apple outfit has separate left and right renders.
   const turn=p.stride/1.6+(left&&!player.asymmetric?.5:0),step=Math.round(turn*count)%count
   const theta=turn*tau,yaw=col*Math.PI/4
   // Daisy transfers her weight to the planted foot. The same small
   // lateral shift projects into depth as she turns toward a profile.
   const sway=reduced||count!==24?0:.98*Math.sin(theta+.23)
   const rise=reduced?0:count===24?-1.05+2.83*Math.cos(theta-.59)**2+.53*sway*Math.sin(yaw):-1.5*Math.sin(theta)**2
   c.translate(-1.2*k,-2.02*k)
   c.scale(k/80,k/80)
   c.drawImage(player.walk,col*112,step*112,112,112,40,72,112,112)
   c.drawImage(player.walkHead,col*192,0,192,192,sway*Math.cos(yaw),rise,192,192)
  }else{
   const cell=player?192:224
   c.drawImage(player||assets.figures,col*cell,row*cell,cell,cell,-1.2*k,-2.02*k,2.4*k,2.4*k)
  }
  c.restore()
  if(main&&!placing&&!speaker){
   const a=clamp(u*.146,7,13)
   c.save();c.translate(x,y-k*((state.look.hat===2?2.02:1.94)+(gesture?.lift||0))+Math.sin(time*3.7)*2)
   c.lineWidth=3;c.lineJoin='round';c.strokeStyle='#ffffeb';c.fillStyle='#ffb531'
   c.shadowColor='#9b592b80';c.shadowBlur=3;c.shadowOffsetY=2
   c.beginPath();c.moveTo(-a,-a*.53);c.lineTo(0,a*.57);c.lineTo(a,-a*.53);c.closePath();c.stroke();c.fill()
   c.restore()
   if(time-cheerStart<1.23)hearts(time-cheerStart,k,x,y)
  }
 }
 function decor(id,x,y){
  const item=assets[id],scale=(id==='bench'?2.1:id==='tulips'?1.03:id==='lantern'?1.83:1.7)*u/Math.max(item.width,item.height)
  const width=item.width*scale,height=item.height*scale
  shadow(X(x),Y(y),width*.57)
  c.drawImage(item,X(x)-width/2,Y(y)-height*.94,width,height)
 }
 function burst(x,y,n){
  if(reduced)return
  for(let i=0;i<n;i++){
   const a=i*tau/n
   particles.push({x:X(x),y:Y(y)-u,dx:Math.sin(a)*Math.random()*250,dy:Math.cos(a)*128-165,
    color:['#ff8b83','#fff7ad','#fff','#fcbf4f','#63ddda'][i%5],life:1})
  }
 }
 function star(x,y,a,col){
  c.fillStyle=col;c.beginPath()
  for(let i=0;i<8;i++){
   const radius=i%2?a*.31:a
   c.lineTo(x+Math.cos(i*tau/8)*radius*.76,y+Math.sin(i*tau/8)*radius)
  }
  c.closePath();c.fill()
 }
 function effects(time,dt){
  if(reduced)return
  if(!indoors&&!lane)for(let i=0;i<30;i++){
   const z=(i*2.724)%18-9
   if(z>.35&&z<3.7)continue
   const river=7.42+.84*Math.sin(z*.56+.45)+.32*Math.cos(z*1.07)
   const x=river+1.52+Math.sin(i*17+time*.32)*.92
   star(X(x),Y(z),Math.max(0,Math.sin(i*19+time*2.56))*.095*u,'#ffffffed')
  }
  if(!indoors)for(let i=0;i<26;i++){
   const frac=(time*.036*(1+i%4*.17)+i*.6532)%1
   const x=((i*.468+.15*frac)%1)*w+Math.sin(i+time*.86)*36
   const y=frac*h
   c.save();c.translate(x,y);c.rotate(i+time*.83)
   oval(0,0,(.032+.026*Math.sin(i*5+time*2))*u,.084*u,i%3?'#ffb5c8cf':'#fff4d3dd');c.restore()
  }
  for(let i=particles.length-1;i>=0;i--){
   const p=particles[i]
   p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy+=340*dt;p.life-=dt
   star(p.x,p.y,Math.max(0,10*p.life),p.color)
   if(p.life<0)particles.splice(i,1)
  }
 }
 function animateSteps(dt){
  // Ease back into the passing pose before standing. Never move the
  // player's position after releasing a control.
  hero.settling=false
  if(!hero.moving&&avatarSheet?.walk?.height===2688){
   const delta=1/3+Math.round((hero.stride-1/3)/.8)*.8-hero.stride
   hero.settling=!reduced&&!modal.open&&Math.abs(delta)>dt*4.2
   hero.stride+=hero.settling?Math.sign(delta)*dt*4.2:delta
  }
  for(const p of people){
   if(p.paw===undefined)p.paw=0
   const d=Math.abs((p.stride||0)-(p.lastStride||0))
   if(p.moving)p.paw=(p.paw+Math.min(2.38*dt,d/(.62*p.k)))%1
   p.lastStride=p.stride
  }
 }
 function frame(ms){
  const elapsed=Math.max(0,(ms-prior)/1000),dt=Math.min(.066,elapsed),time=ms/1000;prior=ms
  if(!modal.open)move(dt)
  else if(hero.moving||walk||keys.size||steering.power)stop()
  if(!modal.open&&!document.hidden&&!openingStory.active&&!editing&&!placing){
   rounds.sample(dt)
   syncResidents()
   passNeighbors(dt)
  }
  if(!placing)visits.tick(Math.min(.2,elapsed))
  follow(dt)
  animateSteps(dt)
  camera(dt)
  if(pendingCheer&&!modal.open&&!openingStory.active&&!editing&&!placing&&time-cheerStart>.72){
   if(!hero.moving)hero.angle=0
   cheerStart=time;burst(hero.x,hero.y,pendingCheer);pendingCheer=0
  }
  const originX=l,originY=t,scale=u
  frameChat(dt)
  if(indoors)drawRoom(time)
  else{
   if(lane)laneLayer(c,l,t,u,w)
   else c.drawImage(assets.world,l-16*u,t-12*u,32*u,24*u)
   paintAmbience({c,w,h,u,X,Y,lane,time,reduced,placing,now:new Date()})
   if(!lane)orchard.paint({c,u,X,Y,time,reduced})
   else if(!speaker)nameplates(c,l,t,u,w)
  }
  if(walk){
   let p=walk.at(-1)
   oval(X(p.x),Y(p.y),.28*u,.143*u,'#ffffff90')
   c.lineWidth=2;c.strokeStyle='#fff';c.stroke()
  }
  const layer=indoors?[...(editing?[]:[hero,...people]),...visibleProps().filter(p=>p.object!=='rug')]:[hero,...people,...Object.entries(lane?{}:state.placed).filter(([id])=>placing!==id).map(([id,p])=>({object:id,...p}))]
  if(guest&&speaker)layer.push(guest)
  for(const p of layer.sort((a,b)=>a.y-b.y)){
   if(speaker&&hug>.001&&(p===speaker||p===hero))continue
   if(speaker&&p!==speaker&&p!==hero&&!p.object&&[speaker,hero].some(q=>Math.hypot(q.x-p.x,(q.y-p.y)*K)<1.66))continue
   if(indoors&&p.object)paintFurniture(p)
   else if(p.object)decor(p.object,p.x,p.y)
   else if(!speaker&&p!==hero&&p.y>hero.y&&p.y-hero.y<4.6&&Math.abs(p.x-hero.x)<1.5){
    // Fade a resident just enough to see our feet pass behind them.
    const cover=clamp((1.24-Math.abs(p.x-hero.x))/.79,0,1)*clamp((3.34-p.y+hero.y)/2,0,1)
    c.save();c.globalAlpha=1-.65*cover;sprite(p,time);c.restore()
   }else sprite(p,time)
  }
  if(indoors){
   const front=Y(7.4)
   c.fillStyle='#63331421';c.fillRect(0,front,w,h)
   c.fillStyle='#63331418'
   if(X(-6.63)>0)c.fillRect(0,0,X(-6.63),front)
   if(X(6.63)<w)c.fillRect(X(6.63),0,w-X(6.63),front)
   c.drawImage(assets.threshold,l-10*u,t-9*u,20*u,18*u)
  }
  if(speaker&&hug>.001){
   sprite(hero,time);sprite(speaker,time)
   if(hugTime>0)hearts(reduced?.48:(hugTime-.16)%2.3,u,(X(hero.x)+X(speaker.x))/2,Y(Math.max(hero.y,speaker.y)))
  }
  if(indoors&&!indoors.lit){c.fillStyle='#38174844';c.fillRect(0,0,w,h)}
  effects(time,dt)
  if(placing){
   for(const [x,z] of [[-5.3,2.08],[-3.97,4.73],[-1.51,.36],[1.66,.55],[1.46,3.11],[1.04,5.61],[3.38,6.22],[5.36,3.22],[5.55,.44],[-2.73,6.52]]){
    if(!canPlace(x,z))continue
    c.save();c.translate(X(x),Y(z));c.lineWidth=2;c.strokeStyle='#fffdec'
    oval(0,0,u*.42,u*.36,'#50854bae');c.stroke()
    c.lineCap='round';c.lineWidth=3
    c.beginPath();c.moveTo(-u*.15,0);c.lineTo(u*.15,0);c.moveTo(0,-u*.15);c.lineTo(0,u*.15);c.stroke();c.restore()
   }
  }
  if(placing&&hover){
   c.globalAlpha=.75
   oval(X(mx),Y(my),u*.94,u*.49,canPlace(mx,my)?'#b3ffa6':'#ff968b')
   decor(placing,mx,my);c.globalAlpha=1
  }
  l=originX;t=originY;u=scale
  markers();requestAnimationFrame(frame)
 }
 async function start(){
  await Promise.all(['world','figures','neighbors','stroll','stroll2','homestead','cottages','lane0','lane1','lane2','turns',...roomAssets,...Object.keys(catalog)].map(async id=>{
   const im=assets[id]=new Image()
   im.src='assets/'+id+'.webp'+(["world","lane","homestead","threshold","interior","sky","lilac","studio","bed","sofa","rug","table","books","plant","lamp","plush","rack","mirror","wardrobe","mat"].includes(id)?'?v=5':'')
   await im.decode()
  }))
  await Promise.all([Avatar.load(),setLook()])
  resize();window.addEventListener('resize',resize)
  requestAnimationFrame(frame)
  $('#startup').classList.add('loaded')
  if(!state.introSeen)openingStory.start()
  if(!G.persistent)flash('Storage unavailable. Progress will last for this session.')
 }
 start().catch(err=>{$('#startup').textContent='Couldn’t load the village. Please reload.';console.error(err)})
 return {stop,place,welcome,toggleBiscuit,location,findFriend,walkWith,visits,walkingWith:()=>partner?.id||"",paintMap,previewBuilding(canvas,frame){
  canvas.getContext('2d').drawImage(assets.homestead,frame%4*528,Math.floor(frame/4)*528,528,528,0,0,528,528)
 },navigate,travel,setLook,inLane:()=>lane,visitHome,planRoom,objectAt,ground,drawSwatch,enter,leave,greet,decorate,celebrate}
})()

};
(()=>{var Nn=Object.defineProperty;var sr=t=>{throw TypeError(t)};var Fn=(t,e,r)=>e in t?Nn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r;var i=(t,e,r)=>()=>{if(r)throw r[0];try{return t&&(e=t(t=0)),e}catch(n){throw r=[n],n}};var Vn=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(r){throw e=0,r}};var M=(t,e,r)=>Fn(t,typeof e!="symbol"?e+"":e,r),Et=(t,e,r)=>e.has(t)||sr("Cannot "+r);var u=(t,e,r)=>(Et(t,e,"read from private field"),r?r.call(t):e.get(t)),y=(t,e,r)=>e.has(t)?sr("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,r),f=(t,e,r,n)=>(Et(t,e,"write to private field"),n?n.call(t,r):e.set(t,r),r),g=(t,e,r)=>(Et(t,e,"access private method"),r);var Ot=(t,e,r,n)=>({set _(s){f(t,e,s,r)},get _(){return u(t,e,n)}});var H,D,Oe,Xe,It=i(()=>{H="__convexAuthJWT",D="__convexAuthRefreshToken",Oe=class{constructor(){M(this,"store",{})}getItem(e){return this.store[e]??null}setItem(e,r){this.store[e]=r}removeItem(e){delete this.store[e]}},Xe=class{constructor(e,r){M(this,"storage");M(this,"suffix");this.storage=e,this.suffix=r.replace(/[^a-zA-Z0-9]/g,"")}key(e){return`${e}_${this.suffix}`}get(e){return this.storage.getItem(this.key(e))}set(e,r){return this.storage.setItem(this.key(e),r)}remove(e){return this.storage.removeItem(this.key(e))}forSignIn(e){let r=`__convexAuthProvider_${e}_`;return{get:n=>this.get(`${r}${n}`),set:(n,s)=>this.set(`${r}${n}`,s),remove:n=>this.remove(`${r}${n}`)}}}});async function or(t,e){let r=typeof navigator<"u"?navigator.locks:void 0;return r!==void 0?await r.request(t,e):await Ln(t,e)}function Ln(t,e){return new Promise((r,n)=>{ar(t,()=>e().then(r,n))})}function ar(t,e){let r=Qn(t);r.currentlyRunning===null?r.currentlyRunning=e().finally(()=>{r.currentlyRunning=null;let n=r.waiting.shift();n!==void 0&&ar(t,n)}):r.waiting.push(e)}function Qn(t){let e=ir.get(t);return e===void 0&&(e={currentlyRunning:null,waiting:[]},ir.set(t,e)),e}var ir,ur=i(()=>{ir=new Map});function Ye(t,e){return`${t}/${e}`}var Ie,le,Ze,cr=i(()=>{Ze=class{constructor(){y(this,Ie,new Map);y(this,le,new Map)}get(e){return u(this,Ie).get(e)}set(e,r){u(this,Ie).set(e,r);for(let n of u(this,le).get(e)??[])n()}forSignIn(e){return{get:r=>this.get(Ye(e,r)),set:(r,n)=>{this.set(Ye(e,r),n)}}}forSignInReader(e){return{get:r=>this.get(Ye(e,r)),subscribe:(r,n)=>this.subscribe(Ye(e,r),n)}}subscribe(e,r){let n=u(this,le).get(e)??new Set;return u(this,le).set(e,n),n.add(r),()=>{n.delete(r)}}};Ie=new WeakMap,le=new WeakMap});function jn(t){return t instanceof TypeError&&/network|failed to fetch|load failed/i.test(t.message)}async function lr(t,e){for(let[r,n]of Bn.entries())try{return await t()}catch(s){if(!jn(s))throw s;let o=n+Un*Math.random();e?.(`network error, retry ${r+1} in ${o}ms`),await new Promise(a=>setTimeout(a,o))}return await t()}var Bn,Un,hr=i(()=>{Bn=[500,2e3],Un=100});function Jn(t){return"refreshToken"in t}function dr(){return typeof window>"u"||typeof window.addEventListener!="function"||typeof window.removeEventListener!="function"?null:window}function Wn(t){window.history.replaceState(window.history.state,"",t)}var Dn,de,fe,w,$e,Me,pe,me,v,J,K,ge,Ne,Fe,ye,G,Ve,Le,d,fr,qt,pr,Pt,qe,mr,gr,ee,he,Pe,yr=i(()=>{cr();ur();hr();It();Dn=Object.freeze({isLoading:!0,isAuthenticated:!1,token:null});Pe=class{constructor(e){y(this,d);y(this,de);y(this,fe);y(this,w);y(this,$e);y(this,Me);y(this,pe);y(this,me);y(this,v,null);y(this,J,null);y(this,K,!0);y(this,ge,0);y(this,Ne,!1);y(this,Fe,Dn);y(this,ye,new Set);y(this,G,null);M(this,"subscribe",e=>(u(this,ye).add(e),()=>u(this,ye).delete(e)));M(this,"getSnapshot",()=>u(this,Fe));y(this,Ve,new Ze);y(this,Le,[]);M(this,"setSession",async e=>{await g(this,d,Pt).call(this,e)});M(this,"withSignInPending",async e=>{Ot(this,ge)._++,g(this,d,ee).call(this);try{return await e()}finally{Ot(this,ge)._--,g(this,d,ee).call(this)}});M(this,"signOut",async()=>{try{await u(this,fe).call(this)}catch{}g(this,d,he).call(this,"signed out, erasing tokens"),await g(this,d,qe).call(this,null)});M(this,"fetchAccessToken",async({forceRefreshToken:e})=>{if(!e)return u(this,v);let r=u(this,v);return await or(u(this,Me),async()=>{if(u(this,v)!==r)return g(this,d,he).call(this,"using token refreshed by another tab"),u(this,v);let n=await lr(()=>u(this,de).call(this),s=>g(this,d,he).call(this,`refresh: ${s}`));return await g(this,d,pr).call(this,n),u(this,v)})});if(f(this,w,new Xe(e.storage,e.storageNamespace)),f(this,$e,e.verbose??!1),f(this,Me,u(this,w).key(D)),f(this,pe,e.initialAccessToken??null),f(this,me,e.mode),e.mode==="spa"){let{authApi:r}=e;f(this,de,async()=>{let n=await g(this,d,qt).call(this);if(n===null)return{kind:"noSession"};let s=await r.refreshSession(n);switch(s.kind){case"rotated":return{kind:"rotated",session:s.tokens};case"noSession":return{kind:"noSession"}}}),f(this,fe,async()=>{let n=await g(this,d,qt).call(this);n!==null&&await r.signOut(n)})}else{let{authApi:r}=e;f(this,de,async()=>{let n=await r.refreshSession();return n===null?{kind:"noSession"}:{kind:"rotated",session:n}}),f(this,fe,()=>r.signOut())}g(this,d,fr).call(this,e.ambientSignIns)}getAccessToken(){return u(this,v)}get storage(){return u(this,w)}ambientSignInValues(e){return u(this,Ve).forSignInReader(e)}async init(){if(g(this,d,gr).call(this),u(this,Ne))return;f(this,Ne,!0);for(let{id:n,callback:s}of u(this,Le))try{s()}catch(o){console.error(`[convex-auth] onInit for ambient sign-in "${n}" threw:`,o)}u(this,pe)!==null&&await u(this,w).set(H,u(this,pe));let[e,r]=await Promise.all([u(this,w).get(H),u(this,w).get(D)]);f(this,v,e??null),f(this,J,r??null),g(this,d,he).call(this,`init: token is null: ${u(this,v)===null}`),f(this,K,!1),g(this,d,ee).call(this)}dispose(){let e=dr();u(this,G)!==null&&e!==null&&e.removeEventListener("storage",u(this,G)),f(this,G,null)}};de=new WeakMap,fe=new WeakMap,w=new WeakMap,$e=new WeakMap,Me=new WeakMap,pe=new WeakMap,me=new WeakMap,v=new WeakMap,J=new WeakMap,K=new WeakMap,ge=new WeakMap,Ne=new WeakMap,Fe=new WeakMap,ye=new WeakMap,G=new WeakMap,Ve=new WeakMap,Le=new WeakMap,d=new WeakSet,fr=function(e){if(e===void 0)return;let r=new Set;for(let{id:n,setup:s}of e.signIns){if(!/^[a-zA-Z0-9]+$/.test(n))throw new Error(`Ambient sign-in id "${n}" is invalid; ids must be alphanumeric`);if(r.has(n))throw new Error(`Ambient sign-in id "${n}" is registered twice; each auth method registers once per ConvexAuthProvider`);r.add(n);let o=s({client:this,values:u(this,Ve).forSignIn(n),storage:u(this,w).forSignIn(n),signInApi:e.signInApi,convex:e.convex,replaceUrl:e.replaceUrl??Wn});o?.onInit!==void 0&&u(this,Le).push({id:n,callback:o.onInit})}},qt=async function(){return await u(this,w).get(D)??u(this,J)},pr=async function(e){switch(e.kind){case"noSession":await g(this,d,qe).call(this,null);return;case"rotated":await g(this,d,Pt).call(this,e.session);return}},Pt=async function(e){if(e===null){await g(this,d,qe).call(this,null);return}if(Jn(e)){if(u(this,me)==="ssr")throw new Error("[convex-auth] Received a refresh token in an SSR response. The auth proxy did not move it into the httpOnly cookie; refusing to persist it in browser storage.");await g(this,d,qe).call(this,e)}else{if(u(this,me)==="spa")throw new Error("[convex-auth] Received a session with no refresh token in SPA mode. Without one the session cannot be rotated and would expire silently.");await g(this,d,mr).call(this,e)}},qe=async function(e){e===null?(f(this,v,null),f(this,J,null),await u(this,w).remove(H),await u(this,w).remove(D)):(f(this,v,e.accessToken),f(this,J,e.refreshToken),await u(this,w).set(H,e.accessToken),await u(this,w).set(D,e.refreshToken)),f(this,K,!1),g(this,d,ee).call(this)},mr=async function(e){f(this,J,null),await u(this,w).remove(D),f(this,v,e.accessToken),await u(this,w).set(H,e.accessToken),f(this,K,!1),g(this,d,ee).call(this)},gr=function(){let e=dr();if(e===null||u(this,G)!==null)return;let r=u(this,w).key(H),n=u(this,w).key(D),s=o=>{o.storageArea===u(this,w).storage&&(o.key===r?(f(this,v,o.newValue),g(this,d,he).call(this,`synced access token, is null: ${o.newValue===null}`),f(this,K,!1),g(this,d,ee).call(this)):o.key===n&&f(this,J,o.newValue))};e.addEventListener("storage",s),f(this,G,s)},ee=function(){f(this,Fe,{isLoading:u(this,K)||u(this,ge)>0,isAuthenticated:u(this,v)!==null,token:u(this,v)});for(let e of u(this,ye))e()},he=function(e){u(this,$e)&&console.debug(`${new Date().toISOString()} [convex-auth] ${e}`)}});var wr=i(()=>{It();yr()});var S,E=i(()=>{"use strict";S="1.52.0"});function Hn(t){var e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var r=t.indexOf("=");r===-1&&(r=e);var n=r===e?0:4-r%4;return[r,n]}function Kn(t,e,r){return(e+r)*3/4-r}function we(t){var e,r=Hn(t),n=r[0],s=r[1],o=new zn(Kn(t,n,s)),a=0,h=s>0?n-4:n,l;for(l=0;l<h;l+=4)e=I[t.charCodeAt(l)]<<18|I[t.charCodeAt(l+1)]<<12|I[t.charCodeAt(l+2)]<<6|I[t.charCodeAt(l+3)],o[a++]=e>>16&255,o[a++]=e>>8&255,o[a++]=e&255;return s===2&&(e=I[t.charCodeAt(l)]<<2|I[t.charCodeAt(l+1)]>>4,o[a++]=e&255),s===1&&(e=I[t.charCodeAt(l)]<<10|I[t.charCodeAt(l+1)]<<4|I[t.charCodeAt(l+2)]>>2,o[a++]=e>>8&255,o[a++]=e&255),o}function Gn(t){return L[t>>18&63]+L[t>>12&63]+L[t>>6&63]+L[t&63]}function Xn(t,e,r){for(var n,s=[],o=e;o<r;o+=3)n=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(t[o+2]&255),s.push(Gn(n));return s.join("")}function be(t){for(var e,r=t.length,n=r%3,s=[],o=16383,a=0,h=r-n;a<h;a+=o)s.push(Xn(t,a,a+o>h?h:a+o));return n===1?(e=t[r-1],s.push(L[e>>2]+L[e<<4&63]+"==")):n===2&&(e=(t[r-2]<<8)+t[r-1],s.push(L[e>>10]+L[e>>4&63]+L[e<<2&63]+"=")),s.join("")}var L,I,zn,$t,te,br,et=i(()=>{"use strict";L=[],I=[],zn=Uint8Array,$t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(te=0,br=$t.length;te<br;++te)L[te]=$t[te],I[$t.charCodeAt(te)]=te;I[45]=62;I[95]=63});function q(t){if(t===void 0)return{};if(!Qe(t))throw new Error(`The arguments to a Convex function must be an object. Received: ${t}`);return t}function tt(t){if(typeof t>"u")throw new Error("Client created with undefined deployment address. If you used an environment variable, check that it's set.");if(typeof t!="string")throw new Error(`Invalid deployment address: found ${t}".`);if(!(t.startsWith("http:")||t.startsWith("https:")))throw new Error(`Invalid deployment address: Must start with "https://" or "http://". Found "${t}".`);try{new URL(t)}catch{throw new Error(`Invalid deployment address: "${t}" is not a valid URL. If you believe this URL is correct, use the \`skipConvexDeploymentUrlCheck\` option to bypass this.`)}if(t.endsWith(".convex.site"))throw new Error(`Invalid deployment address: "${t}" ends with .convex.site, which is used for HTTP Actions. Convex deployment URLs typically end with .convex.cloud? If you believe this URL is correct, use the \`skipConvexDeploymentUrlCheck\` option to bypass this.`)}function Qe(t){let e=typeof t=="object",r=Object.getPrototypeOf(t),n=r===null||r===Object.prototype||r?.constructor?.name==="Object";return e&&n}var P=i(()=>{"use strict"});function kr(t){return Number.isNaN(t)||!Number.isFinite(t)||Object.is(t,-0)}function es(t){t<Vt&&(t-=ve+ve);let e=t.toString(16);e.length%2===1&&(e="0"+e);let r=new Uint8Array(new ArrayBuffer(8)),n=0;for(let s of e.match(/.{2}/g).reverse())r.set([parseInt(s,16)],n++),t>>=Yn;return be(r)}function ts(t){let e=we(t);if(e.byteLength!==8)throw new Error(`Received ${e.byteLength} bytes, expected 8 for $integer`);let r=Vt,n=Vt;for(let s of e)r+=BigInt(s)*Zn**n,n++;return r>nt&&(r+=ve+ve),r}function rs(t){if(t<ve||nt<t)throw new Error(`BigInt ${t} does not fit into a 64-bit signed integer.`);let e=new ArrayBuffer(8);return new DataView(e).setBigInt64(0,t,!0),be(new Uint8Array(e))}function ns(t){let e=we(t);if(e.byteLength!==8)throw new Error(`Received ${e.byteLength} bytes, expected 8 for $integer`);return new DataView(e.buffer).getBigInt64(0,!0)}function Lt(t){if(t.length>vr)throw new Error(`Field name ${t} exceeds maximum field name length ${vr}.`);if(t.startsWith("$"))throw new Error(`Field name ${t} starts with a '$', which is reserved.`);for(let e=0;e<t.length;e+=1){let r=t.charCodeAt(e);if(r<32||r>=127)throw new Error(`Field name ${t} has invalid character '${t[e]}': Field names can only contain non-control ASCII characters`)}}function x(t){if(t===null||typeof t=="boolean"||typeof t=="number"||typeof t=="string")return t;if(Array.isArray(t))return t.map(n=>x(n));if(typeof t!="object")throw new Error(`Unexpected type of ${t}`);let e=Object.entries(t);if(e.length===1){let n=e[0][0];if(n==="$bytes"){if(typeof t.$bytes!="string")throw new Error(`Malformed $bytes field on ${t}`);return we(t.$bytes).buffer}if(n==="$integer"){if(typeof t.$integer!="string")throw new Error(`Malformed $integer field on ${t}`);return is(t.$integer)}if(n==="$float"){if(typeof t.$float!="string")throw new Error(`Malformed $float field on ${t}`);let s=we(t.$float);if(s.byteLength!==8)throw new Error(`Received ${s.byteLength} bytes, expected 8 for $float`);let a=new DataView(s.buffer).getFloat64(0,xr);if(!kr(a))throw new Error(`Float ${a} should be encoded as a number`);return a}if(n==="$commitTs"){if(t.$commitTs!==null)throw new Error(`Malformed $commitTs field on ${t}`);return Tr}if(n==="$set")throw new Error("Received a Set which is no longer supported as a Convex type.");if(n==="$map")throw new Error("Received a Map which is no longer supported as a Convex type.")}let r={};for(let[n,s]of Object.entries(t))Lt(n),r[n]=x(s);return r}function re(t){let e=JSON.stringify(t,(r,n)=>n===void 0?"undefined":typeof n=="function"?"[Function]":typeof n=="symbol"?String(n):typeof n=="bigint"?`${n.toString()}n`:n);if(e.length>Sr){let r="[...truncated]",n=Sr-r.length,s=e.codePointAt(n-1);return s!==void 0&&s>65535&&(n-=1),e.substring(0,n)+r}return e}function rt(t,e,r,n){if(t===void 0){let a=r&&` (present at path ${r} in original object ${re(e)})`;throw new Error(`undefined is not a valid Convex value${a}. To learn about Convex's supported types, see https://docs.convex.dev/using/types.`)}if(t===null)return t;if(typeof t=="bigint"){if(t<ve||nt<t)throw new Error(`BigInt ${t} does not fit into a 64-bit signed integer.`);return{$integer:ss(t)}}if(typeof t=="number")if(kr(t)){let a=new ArrayBuffer(8);return new DataView(a).setFloat64(0,t,xr),{$float:be(new Uint8Array(a))}}else return t;if(typeof t=="boolean"||typeof t=="string")return t;if(t instanceof ArrayBuffer)return{$bytes:be(new Uint8Array(t))};if(t instanceof ne)return{$commitTs:null};if(Array.isArray(t))return t.map((a,h)=>rt(a,e,r+`[${h}]`,!1));if(t instanceof Set)throw new Error(Ft(r,"Set",[...t],e));if(t instanceof Map)throw new Error(Ft(r,"Map",[...t],e));if(!Qe(t)){let a=t?.constructor?.name,h=a?`${a} `:"";throw new Error(Ft(r,h,t,e))}let s={},o=Object.entries(t);o.sort(([a,h],[l,m])=>a===l?0:a<l?-1:1);for(let[a,h]of o)h!==void 0?(Lt(a),s[a]=rt(h,e,r+`.${a}`,!1)):n&&(Lt(a),s[a]=os(h,e,r+`.${a}`));return s}function Ft(t,e,r,n){return t?`${e}${re(r)} is not a supported Convex type (present at path ${t} in original object ${re(n)}). To learn about Convex's supported types, see https://docs.convex.dev/using/types.`:`${e}${re(r)} is not a supported Convex type.`}function os(t,e,r){if(t===void 0)return{$undefined:null};if(e===void 0)throw new Error(`Programming error. Current value is ${re(t)} but original value is undefined`);return rt(t,e,r,!1)}function T(t){return rt(t,t,"",!1)}var xr,ve,nt,Vt,Yn,Zn,Nt,ne,Tr,ss,is,vr,Sr,$=i(()=>{"use strict";et();P();xr=!0,ve=BigInt("-9223372036854775808"),nt=BigInt("9223372036854775807"),Vt=BigInt("0"),Yn=BigInt("8"),Zn=BigInt("256"),Nt="This commit timestamp is unresolved: its value is assigned when the mutation commits. Read the document after the mutation completes to get its value.",ne=class{[Symbol.toPrimitive](e){if(e==="string")return this.toString();throw new Error(Nt)}valueOf(){throw new Error(Nt)}toJSON(){throw new Error(Nt)}toString(){return"[unresolved commit timestamp]"}},Tr=new ne;ss=DataView.prototype.setBigInt64?rs:es,is=DataView.prototype.getBigInt64?ns:ts,vr=1024;Sr=16384});function Be(t,e){let r=e!==void 0?` for field "${e}"`:"";throw new Error(`A validator is undefined${r} in ${t}. This is often caused by circular imports. See ${cs} for details.`)}var as,us,p,cs,k,st,Ue,je,it,ot,at,ut,ct,lt,ht,dt,ft,pt,mt,gt,Ar=i(()=>{"use strict";$();as=Object.defineProperty,us=(t,e,r)=>e in t?as(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r,p=(t,e,r)=>us(t,typeof e!="symbol"?e+"":e,r),cs="https://docs.convex.dev/error#undefined-validator";k=class{constructor({isOptional:e}){p(this,"type"),p(this,"fieldPaths"),p(this,"isOptional"),p(this,"isConvexValidator"),this.isOptional=e,this.isConvexValidator=!0}},st=class t extends k{constructor({isOptional:e,tableName:r}){if(super({isOptional:e}),p(this,"tableName"),p(this,"kind","id"),typeof r!="string")throw new Error("v.id(tableName) requires a string");this.tableName=r}get json(){return{type:"id",tableName:this.tableName}}optional(){return new t({isOptional:"optional",tableName:this.tableName})}asOptional(){return this.optional()}},Ue=class t extends k{constructor(){super(...arguments),p(this,"kind","float64")}get json(){return{type:"number"}}optional(){return new t({isOptional:"optional"})}asOptional(){return this.optional()}},je=class t extends k{constructor(){super(...arguments),p(this,"kind","int64")}get json(){return{type:"bigint"}}optional(){return new t({isOptional:"optional"})}asOptional(){return this.optional()}},it=class t extends k{constructor(){super(...arguments),p(this,"kind","commitTs")}get json(){return{type:this.kind}}optional(){return new t({isOptional:"optional"})}asOptional(){return this.optional()}},ot=class t extends k{constructor({isOptional:e,fnType:r,args:n,returns:s}){super({isOptional:e}),p(this,"kind","function"),p(this,"fnType"),p(this,"args"),p(this,"returns"),this.fnType=r,this.args=n,this.returns=s}get json(){return{type:this.kind,...this.fnType===void 0?{}:{fnType:this.fnType},...this.args===void 0?{}:{args:this.args.json},...this.returns===void 0?{}:{returns:this.returns.json}}}optional(){return new t({isOptional:"optional",fnType:this.fnType,args:this.args,returns:this.returns})}asOptional(){return this.optional()}},at=class t extends k{constructor(){super(...arguments),p(this,"kind","boolean")}get json(){return{type:this.kind}}optional(){return new t({isOptional:"optional"})}asOptional(){return this.optional()}},ut=class t extends k{constructor(){super(...arguments),p(this,"kind","bytes")}get json(){return{type:this.kind}}optional(){return new t({isOptional:"optional"})}asOptional(){return this.optional()}},ct=class t extends k{constructor(){super(...arguments),p(this,"kind","string")}get json(){return{type:this.kind}}optional(){return new t({isOptional:"optional"})}asOptional(){return this.optional()}},lt=class t extends k{constructor(){super(...arguments),p(this,"kind","null")}get json(){return{type:this.kind}}optional(){return new t({isOptional:"optional"})}asOptional(){return this.optional()}},ht=class t extends k{constructor(){super(...arguments),p(this,"kind","any")}get json(){return{type:this.kind}}optional(){return new t({isOptional:"optional"})}asOptional(){return this.optional()}},dt=class t extends k{constructor({isOptional:e,fields:r}){super({isOptional:e}),p(this,"fields"),p(this,"kind","object"),globalThis.Object.entries(r).forEach(([n,s])=>{if(s===void 0&&Be("v.object()",n),!s.isConvexValidator)throw new Error("v.object() entries must be validators")}),this.fields=r}get json(){return{type:this.kind,value:globalThis.Object.fromEntries(globalThis.Object.entries(this.fields).map(([e,r])=>[e,{fieldType:r.json,optional:r.isOptional==="optional"}]))}}optional(){return new t({isOptional:"optional",fields:this.fields})}asOptional(){return this.optional()}omit(...e){let r={...this.fields};for(let n of e)delete r[n];return new t({isOptional:this.isOptional,fields:r})}pick(...e){let r={};for(let n of e)r[n]=this.fields[n];return new t({isOptional:this.isOptional,fields:r})}partial(){let e={};for(let[r,n]of globalThis.Object.entries(this.fields))e[r]=n.asOptional();return new t({isOptional:this.isOptional,fields:e})}extend(e){return new t({isOptional:this.isOptional,fields:{...this.fields,...e}})}},ft=class t extends k{constructor({isOptional:e,value:r}){if(super({isOptional:e}),p(this,"value"),p(this,"kind","literal"),typeof r!="string"&&typeof r!="boolean"&&typeof r!="number"&&typeof r!="bigint")throw new Error("v.literal(value) must be a string, number, or boolean");this.value=r}get json(){return{type:this.kind,value:T(this.value)}}optional(){return new t({isOptional:"optional",value:this.value})}asOptional(){return this.optional()}},pt=class t extends k{constructor({isOptional:e,element:r}){super({isOptional:e}),p(this,"element"),p(this,"kind","array"),r===void 0&&Be("v.array()"),this.element=r}get json(){return{type:this.kind,value:this.element.json}}optional(){return new t({isOptional:"optional",element:this.element})}asOptional(){return this.optional()}},mt=class t extends k{constructor({isOptional:e,key:r,value:n}){if(super({isOptional:e}),p(this,"key"),p(this,"value"),p(this,"kind","record"),r===void 0&&Be("v.record()","key"),n===void 0&&Be("v.record()","value"),r.isOptional==="optional")throw new Error("Record validator cannot have optional keys");if(n.isOptional==="optional")throw new Error("Record validator cannot have optional values");if(!r.isConvexValidator||!n.isConvexValidator)throw new Error("Key and value of v.record() must be validators");this.key=r,this.value=n}get json(){return{type:this.kind,keys:this.key.json,values:{fieldType:this.value.json,optional:!1}}}optional(){return new t({isOptional:"optional",key:this.key,value:this.value})}asOptional(){return this.optional()}},gt=class t extends k{constructor({isOptional:e,members:r}){super({isOptional:e}),p(this,"members"),p(this,"kind","union"),r.forEach((n,s)=>{if(n===void 0&&Be("v.union()",`member at index ${s}`),!n.isConvexValidator)throw new Error("All members of v.union() must be validators")}),this.members=r}get json(){return{type:this.kind,value:this.members.map(e=>e.json)}}optional(){return new t({isOptional:"optional",members:this.members})}asOptional(){return this.optional()}}});function De(t){return t?.isConvexValidator===!0}function yt(t){return De(t)?t:c.object(t)}var c,Se=i(()=>{"use strict";Ar();c={id:t=>new st({isOptional:"required",tableName:t}),null:()=>new lt({isOptional:"required"}),number:()=>new Ue({isOptional:"required"}),float64:()=>new Ue({isOptional:"required"}),bigint:()=>new je({isOptional:"required"}),int64:()=>new je({isOptional:"required"}),commitTs:()=>new it({isOptional:"required"}),function:t=>new ot({isOptional:"required",fnType:t?.fnType,args:t?.args&&yt(t.args),returns:t?.returns&&yt(t.returns)}),boolean:()=>new at({isOptional:"required"}),string:()=>new ct({isOptional:"required"}),bytes:()=>new ut({isOptional:"required"}),literal:t=>new ft({isOptional:"required",value:t}),array:t=>new pt({isOptional:"required",element:t}),object:t=>new dt({isOptional:"required",fields:t}),record:(t,e)=>new mt({isOptional:"required",key:t,value:e}),union:(...t)=>new gt({isOptional:"required",members:t}),any:()=>new ht({isOptional:"required"}),optional:t=>t.asOptional(),nullable:t=>c.union(t,c.null())}});var ls,hs,Qt,Cr,Rr,ds,Q,Je=i(()=>{"use strict";$();ls=Object.defineProperty,hs=(t,e,r)=>e in t?ls(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r,Qt=(t,e,r)=>hs(t,typeof e!="symbol"?e+"":e,r),ds=Symbol.for("ConvexError"),Q=class extends(Rr=Error,Cr=ds,Rr){constructor(e){super(typeof e=="string"?e:re(e)),Qt(this,"name","ConvexError"),Qt(this,"data"),Qt(this,Cr,!0),this.data=e}}});var _r,pi,mi,Er=i(()=>{"use strict";_r=()=>Array.from({length:4},()=>0),pi=_r(),mi=_r()});var Or=i(()=>{"use strict";$();Er()});var Ir=i(()=>{"use strict";$();P()});var A=i(()=>{"use strict";$();Se();et();Je();Or();Ir()});function gs(t){switch(t){case"query":return"Q";case"mutation":return"M";case"action":return"A";case"any":return"?"}}function Bt(t){let e=new wt(t);return e.addLogLineListener((r,...n)=>{switch(r){case"debug":console.debug(...n);break;case"info":console.log(...n);break;case"warn":console.warn(...n);break;case"error":console.error(...n);break;default:console.log(...n)}}),e}function Ut(t){return new wt(t)}function se(t,e,r,n,s){let o=gs(r);if(typeof s=="object"&&(s=`ConvexError ${JSON.stringify(s.errorData,null,2)}`),e==="info"){let a=s.match(/^\[.*?\] /);if(a===null){t.error(`[CONVEX ${o}(${n})] Could not parse console.log`);return}let h=s.slice(1,a[0].length-2),l=s.slice(a[0].length);t.log(`%c[CONVEX ${o}(${n})] [${h}]`,ms,l)}else t.error(`[CONVEX ${o}(${n})] ${s}`)}var fs,ps,qr,ms,wt,xe=i(()=>{"use strict";fs=Object.defineProperty,ps=(t,e,r)=>e in t?fs(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r,qr=(t,e,r)=>ps(t,typeof e!="symbol"?e+"":e,r),ms="color:rgb(0, 145, 255)";wt=class{constructor(e){qr(this,"_onLogLineFuncs"),qr(this,"_verbose"),this._onLogLineFuncs={},this._verbose=e.verbose}addLogLineListener(e){let r=Math.random().toString(36).substring(2,15);for(let n=0;n<10&&this._onLogLineFuncs[r]!==void 0;n++)r=Math.random().toString(36).substring(2,15);return this._onLogLineFuncs[r]=e,()=>{delete this._onLogLineFuncs[r]}}logVerbose(...e){if(this._verbose)for(let r of Object.values(this._onLogLineFuncs))r("debug",`${new Date().toISOString()}`,...e)}log(...e){for(let r of Object.values(this._onLogLineFuncs))r("info",...e)}warn(...e){for(let r of Object.values(this._onLogLineFuncs))r("warn",...e)}error(...e){for(let r of Object.values(this._onLogLineFuncs))r("error",...e)}}});var Te=i(()=>{"use strict";A()});var Mr=i(()=>{"use strict";A();Te()});var Nr=i(()=>{"use strict";A();xe()});var ie,bt=i(()=>{"use strict";ie=Symbol.for("functionName")});function Vr(t){return t[Fr]??null}function ys(t){return t.startsWith("function://")}function W(t){let e;if(typeof t=="string")ys(t)?e={functionHandle:t}:e={name:t};else if(t[ie])e={name:t[ie]};else{let r=Vr(t);if(!r)throw new Error(`${t} is not a functionReference`);e={reference:r}}return e}var Fr,X=i(()=>{"use strict";bt();Fr=Symbol.for("toReferencePath")});function z(t){let e=W(t);if(e.name===void 0)throw e.functionHandle!==void 0?new Error(`Expected function reference like "api.file.func" or "internal.file.func", but received function handle ${e.functionHandle}`):e.reference!==void 0?new Error(`Expected function reference in the current component like "api.file.func" or "internal.file.func", but received reference ${e.reference}`):new Error(`Expected function reference like "api.file.func" or "internal.file.func", but received ${JSON.stringify(e)}`);if(typeof t=="string")return t;let r=t[ie];if(!r)throw new Error(`${t} is not a functionReference`);return r}function Lr(t=[]){let e={get(r,n){if(typeof n=="string"){let s=[...t,n];return Lr(s)}else if(n===ie){if(t.length<2){let a=["api",...t].join(".");throw new Error(`API path is expected to be of the form \`api.moduleName.functionName\`. Found: \`${a}\``)}let s=t.slice(0,-1).join("/"),o=t[t.length-1];return o==="default"?s:s+":"+o}else return n===Symbol.toStringTag?"FunctionReference":void 0}};return new Proxy({},e)}var Y,ke=i(()=>{"use strict";bt();X();Y=Lr()});var Qr=i(()=>{"use strict";ke();P();xe();Te();Je()});var vs,Ss,jt,oe,Br,Ur,We,xs,Ts,vt=i(()=>{"use strict";vs=Object.defineProperty,Ss=(t,e,r)=>e in t?vs(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r,jt=(t,e,r)=>Ss(t,typeof e!="symbol"?e+"":e,r),oe=class t{constructor(e,r){jt(this,"low"),jt(this,"high"),jt(this,"__isUnsignedLong__"),this.low=e|0,this.high=r|0,this.__isUnsignedLong__=!0}static isLong(e){return(e&&e.__isUnsignedLong__)===!0}static fromBytesLE(e){return new t(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24)}toBytesLE(){let e=this.high,r=this.low;return[r&255,r>>>8&255,r>>>16&255,r>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]}static fromNumber(e){return isNaN(e)||e<0?Br:e>=xs?Ts:new t(e%We|0,e/We|0)}toString(){return(BigInt(this.high)*BigInt(We)+BigInt(this.low)).toString()}equals(e){return t.isLong(e)||(e=t.fromValue(e)),this.high>>>31===1&&e.high>>>31===1?!1:this.high===e.high&&this.low===e.low}notEquals(e){return!this.equals(e)}comp(e){return t.isLong(e)||(e=t.fromValue(e)),this.equals(e)?0:e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1}lessThanOrEqual(e){return this.comp(e)<=0}static fromValue(e){return typeof e=="number"?t.fromNumber(e):new t(e.low,e.high)}},Br=new oe(0,0),Ur=65536,We=Ur*Ur,xs=We*We,Ts=new oe(-1,-1)});var jr=i(()=>{"use strict";A();vt();xe()});var Dr=i(()=>{"use strict";A();vt()});var Jr=i(()=>{"use strict";Dr()});var Wr=i(()=>{"use strict"});var Dt,Jt=i(()=>{"use strict";Dt=class extends Error{};Dt.prototype.name="InvalidTokenError"});var go,zr=i(()=>{"use strict";Jt();go=480*60*60*1e3});var Hr=i(()=>{"use strict"});var Wt=i(()=>{"use strict";E();A();xe();Mr();Nr();Qr();jr();Te();Jr();Wr();zr();Hr();P();Je();Jt()});var Kr=i(()=>{"use strict"});var Gr=i(()=>{"use strict";Te();Kr();vt()});var Xr=i(()=>{"use strict";P();ke();Wt();Gr();Te()});function xt(t,e){return e.data=x(t),e}var Cs,Rs,B,St,ze,Ae,Yr=i(()=>{"use strict";ke();P();E();A();xe();Cs=Object.defineProperty,Rs=(t,e,r)=>e in t?Cs(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r,B=(t,e,r)=>Rs(t,typeof e!="symbol"?e+"":e,r),St=560,Ae=class{constructor(e,r){if(B(this,"address"),B(this,"auth"),B(this,"adminAuth"),B(this,"encodedTsPromise"),B(this,"debug"),B(this,"fetchOptions"),B(this,"fetch"),B(this,"logger"),B(this,"mutationQueue",[]),B(this,"isProcessingQueue",!1),typeof r=="boolean")throw new Error("skipConvexDeploymentUrlCheck as the second argument is no longer supported. Please pass an options object, `{ skipConvexDeploymentUrlCheck: true }`.");(r??{}).skipConvexDeploymentUrlCheck!==!0&&tt(e),this.logger=r?.logger===!1?Ut({verbose:!1}):r?.logger!==!0&&r?.logger?r.logger:Bt({verbose:!1}),this.address=e,this.debug=!0,this.auth=void 0,this.adminAuth=void 0,this.fetch=r?.fetch,r?.auth&&this.setAuth(r.auth)}backendUrl(){return`${this.address}/api`}get url(){return this.address}setAuth(e){this.clearAuth(),this.auth=e}setAdminAuth(e,r){if(this.clearAuth(),r!==void 0){let n=new TextEncoder().encode(JSON.stringify(r)),s=btoa(String.fromCodePoint(...n));this.adminAuth=`${e}:${s}`}else this.adminAuth=e}clearAuth(){this.auth=void 0,this.adminAuth=void 0}setDebug(e){this.debug=e}setFetchOptions(e){this.fetchOptions=e}async consistentQuery(e,...r){let n=q(r[0]),s=this.getTimestamp();return await this.queryInner(e,n,{timestampPromise:s})}async getTimestamp(){return this.encodedTsPromise?this.encodedTsPromise:this.encodedTsPromise=this.getTimestampInner()}async getTimestampInner(){let e=this.fetch||ze||fetch,r={"Content-Type":"application/json","Convex-Client":`npm-${S}`},n=await e(`${this.address}/api/query_ts`,{...this.fetchOptions,method:"POST",headers:r});if(!n.ok)throw new Error(await n.text());let{ts:s}=await n.json();return s}async query(e,...r){let n=q(r[0]);return await this.queryInner(e,n,{})}async queryInner(e,r,n){let s=z(e),o=[T(r)],a={"Content-Type":"application/json","Convex-Client":`npm-${S}`};this.adminAuth?a.Authorization=`Convex ${this.adminAuth}`:this.auth&&(a.Authorization=`Bearer ${this.auth}`);let h=this.fetch||ze||fetch,l=n.timestampPromise?await n.timestampPromise:void 0,m=JSON.stringify({path:s,format:"convex_encoded_json",args:o,...l?{ts:l}:{}}),b=l?`${this.address}/api/query_at_ts`:`${this.address}/api/query`,j=await h(b,{...this.fetchOptions,body:m,method:"POST",headers:a});if(!j.ok&&j.status!==St)throw new Error(await j.text());let C=await j.json();if(this.debug)for(let Rt of C.logLines??[])se(this.logger,"info","query",s,Rt);switch(C.status){case"success":return x(C.value);case"error":throw C.errorData!==void 0?xt(C.errorData,new Q(C.errorMessage)):new Error(C.errorMessage);default:throw new Error(`Invalid response: ${JSON.stringify(C)}`)}}async mutationInner(e,r){let n=z(e),s=JSON.stringify({path:n,format:"convex_encoded_json",args:[T(r)]}),o={"Content-Type":"application/json","Convex-Client":`npm-${S}`};this.adminAuth?o.Authorization=`Convex ${this.adminAuth}`:this.auth&&(o.Authorization=`Bearer ${this.auth}`);let h=await(this.fetch||ze||fetch)(`${this.address}/api/mutation`,{...this.fetchOptions,body:s,method:"POST",headers:o});if(!h.ok&&h.status!==St)throw new Error(await h.text());let l=await h.json();if(this.debug)for(let m of l.logLines??[])se(this.logger,"info","mutation",n,m);switch(l.status){case"success":return x(l.value);case"error":throw l.errorData!==void 0?xt(l.errorData,new Q(l.errorMessage)):new Error(l.errorMessage);default:throw new Error(`Invalid response: ${JSON.stringify(l)}`)}}async processMutationQueue(){if(!this.isProcessingQueue){for(this.isProcessingQueue=!0;this.mutationQueue.length>0;){let{mutation:e,args:r,resolve:n,reject:s}=this.mutationQueue.shift();try{let o=await this.mutationInner(e,r);n(o)}catch(o){s(o)}}this.isProcessingQueue=!1}}enqueueMutation(e,r){return new Promise((n,s)=>{this.mutationQueue.push({mutation:e,args:r,resolve:n,reject:s}),this.processMutationQueue()})}async mutation(e,...r){let[n,s]=r,o=q(n);return s?.skipQueue?await this.mutationInner(e,o):await this.enqueueMutation(e,o)}async action(e,...r){let n=q(r[0]),s=z(e),o=JSON.stringify({path:s,format:"convex_encoded_json",args:[T(n)]}),a={"Content-Type":"application/json","Convex-Client":`npm-${S}`};this.adminAuth?a.Authorization=`Convex ${this.adminAuth}`:this.auth&&(a.Authorization=`Bearer ${this.auth}`);let l=await(this.fetch||ze||fetch)(`${this.address}/api/action`,{...this.fetchOptions,body:o,method:"POST",headers:a});if(!l.ok&&l.status!==St)throw new Error(await l.text());let m=await l.json();if(this.debug)for(let b of m.logLines??[])se(this.logger,"info","action",s,b);switch(m.status){case"success":return x(m.value);case"error":throw m.errorData!==void 0?xt(m.errorData,new Q(m.errorMessage)):new Error(m.errorMessage);default:throw new Error(`Invalid response: ${JSON.stringify(m)}`)}}async function(e,r,...n){let s=q(n[0]),o=typeof e=="string"?e:z(e),a=JSON.stringify({componentPath:r,path:o,format:"convex_encoded_json",args:T(s)}),h={"Content-Type":"application/json","Convex-Client":`npm-${S}`};this.adminAuth?h.Authorization=`Convex ${this.adminAuth}`:this.auth&&(h.Authorization=`Bearer ${this.auth}`);let m=await(this.fetch||ze||fetch)(`${this.address}/api/function`,{...this.fetchOptions,body:a,method:"POST",headers:h});if(!m.ok&&m.status!==St)throw new Error(await m.text());let b=await m.json();if(this.debug)for(let j of b.logLines??[])se(this.logger,"info","any",o,j);switch(b.status){case"success":return x(b.value);case"error":throw b.errorData!==void 0?xt(b.errorData,new Q(b.errorMessage)):new Error(b.errorMessage);default:throw new Error(`Invalid response: ${JSON.stringify(b)}`)}}}});var Zr=i(()=>{"use strict"});var en=i(()=>{"use strict";Wt();Xr();Yr();Zr()});var tn=i(()=>{"use strict"});var _=i(()=>{"use strict";Je();$()});var Z=i(()=>{"use strict"});var zt=i(()=>{"use strict";A();E();_();P();X();Z()});var rn=i(()=>{"use strict"});var nn=i(()=>{"use strict";_();E();rn();Z();$()});var sn=i(()=>{"use strict";E();_()});var on=i(()=>{"use strict"});var an=i(()=>{"use strict";$();on()});var un=i(()=>{"use strict"});var cn=i(()=>{"use strict";$();un()});var Kt=i(()=>{"use strict"});var ln=i(()=>{"use strict";$();Kt();Z()});var Gt=i(()=>{"use strict";A();_();an();cn();ln();Z();E()});var dn=i(()=>{"use strict";A();_();Gt();Z();E();$()});var fn=i(()=>{"use strict";A();E();_();P();Z();X()});var pn=i(()=>{"use strict";E();et();_();Z()});var mn=i(()=>{"use strict";A();_()});var gn=i(()=>{"use strict";A();zt();nn();sn();dn();Gt();fn();pn();P();_();Se();X();mn()});var gc,yn=i(()=>{"use strict";Se();gc=c.object({numItems:c.number(),cursor:c.union(c.string(),c.null()),endCursor:c.optional(c.union(c.string(),c.null())),id:c.optional(c.number()),maximumRowsRead:c.optional(c.number()),maximumBytesRead:c.optional(c.number())})});var wn=i(()=>{"use strict"});var bn=i(()=>{"use strict";ke();P();A();X()});var vn=i(()=>{"use strict";_()});var Tt=i(()=>{"use strict";A();E();_();X();bt();P();Se();X()});var Os,Is,qs,Ps,$s,Ms,Xt=i(()=>{"use strict";Os=Symbol("var.requestId"),Is=Symbol("var.ip"),qs=Symbol("var.userAgent"),Ps=Symbol("var.now"),$s=Symbol("var.convexActor"),Ms={[Os]:"requestId",[Is]:"ip",[qs]:"userAgent",[Ps]:"now",[$s]:"convexActor"}});var Sn=i(()=>{"use strict";E();_();Xt()});var xn=i(()=>{"use strict";Sn();Xt()});var Tn=i(()=>{"use strict";E();_()});function Yt(t){return De(t)?new kt(t):new kt(c.object(t))}function An(t,e){switch(e.kind){case"object":return e.extend({_id:c.id(t),_creationTime:c.number()});case"union":return c.union(...e.members.map(r=>An(t,r)));case"any":return e;default:throw new Error(`Invalid validator for table "${t}": a table's documents must be objects, or a union of objects (see https://docs.convex.dev/database/schemas)`)}}function Cn(t,e){return An(t,e.validator)}function kn(t,e){let r=t.tables[e];if(r===void 0)throw new Error(`Table "${e}" is not in this schema. Tables in this schema: ${Object.keys(t.tables).join(", ")}`);return r}function Rn(t,e){return new Zt(t,e)}var Ns,Fs,F,kt,Zt,Kc,_n=i(()=>{"use strict";Se();Ns=Object.defineProperty,Fs=(t,e,r)=>e in t?Ns(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r,F=(t,e,r)=>Fs(t,typeof e!="symbol"?e+"":e,r),kt=class{constructor(e){F(this,"indexes"),F(this,"stagedDbIndexes"),F(this,"searchIndexes"),F(this,"stagedSearchIndexes"),F(this,"vectorIndexes"),F(this,"stagedVectorIndexes"),F(this,"validator"),F(this,"stagedValidator"),this.indexes=[],this.stagedDbIndexes=[],this.searchIndexes=[],this.stagedSearchIndexes=[],this.vectorIndexes=[],this.stagedVectorIndexes=[],this.validator=e}" indexes"(){return this.indexes}index(e,r){return Array.isArray(r)?this.indexes.push({indexDescriptor:e,fields:r}):r.staged?this.stagedDbIndexes.push({indexDescriptor:e,fields:r.fields}):this.indexes.push({indexDescriptor:e,fields:r.fields}),this}searchIndex(e,r){return r.staged?this.stagedSearchIndexes.push({indexDescriptor:e,searchField:r.searchField,filterFields:r.filterFields||[]}):this.searchIndexes.push({indexDescriptor:e,searchField:r.searchField,filterFields:r.filterFields||[]}),this}vectorIndex(e,r){return r.staged?this.stagedVectorIndexes.push({indexDescriptor:e,vectorField:r.vectorField,dimensions:r.dimensions,filterFields:r.filterFields||[]}):this.vectorIndexes.push({indexDescriptor:e,vectorField:r.vectorField,dimensions:r.dimensions,filterFields:r.filterFields||[]}),this}staged(e){if(this.stagedValidator!==void 0)throw new Error("Table cannot have more than one staged validator.");if(De(e))this.stagedValidator=e;else{if(this.validator.kind!=="object"&&this.validator.kind!=="any")throw new Error("Specifying top-level field changes is only supported for simple table definitions. For a table defined with a union or record validator, you must stage a fully defined object or union validator.");let r=this.validator.kind==="object"?this.validator.fields:{},n=Object.fromEntries(Object.entries({...r,...e}).filter(s=>s[1]!==void 0));this.stagedValidator=c.object(n)}return this.self()}self(){return this}export(){let e=this.validator.json;if(typeof e!="object")throw new Error("Invalid validator: please make sure that the parameter of `defineTable` is valid (see https://docs.convex.dev/database/schemas)");let r;if(this.stagedValidator!==void 0&&(r=this.stagedValidator.json,typeof r!="object"))throw new Error("Invalid staged validator: please make sure that the parameter of `.staged()` is valid (see https://docs.convex.dev/database/schemas)");return{indexes:this.indexes,stagedDbIndexes:this.stagedDbIndexes,searchIndexes:this.searchIndexes,stagedSearchIndexes:this.stagedSearchIndexes,vectorIndexes:this.vectorIndexes,stagedVectorIndexes:this.stagedVectorIndexes,documentType:e,stagedDocumentType:r}}};Zt=class{constructor(e,r){F(this,"tables"),F(this,"strictTableNameTypes"),F(this,"schemaValidation"),this.tables=e,this.schemaValidation=r?.schemaValidation===void 0?!0:r.schemaValidation}doc(e){return Cn(e,kn(this,e))}id(e){return kn(this,e),c.id(e)}export(){return JSON.stringify({tables:Object.entries(this.tables).map(([e,r])=>{let{indexes:n,stagedDbIndexes:s,searchIndexes:o,stagedSearchIndexes:a,vectorIndexes:h,stagedVectorIndexes:l,documentType:m,stagedDocumentType:b}=r.export();return{tableName:e,indexes:n,stagedDbIndexes:s,searchIndexes:o,stagedSearchIndexes:a,vectorIndexes:h,stagedVectorIndexes:l,documentType:m,stagedDocumentType:b}}),schemaValidation:this.schemaValidation})}};Kc=Rn({_scheduled_functions:Yt({name:c.string(),args:c.array(c.any()),scheduledTime:c.float64(),completedTime:c.optional(c.float64()),state:c.union(c.object({kind:c.literal("pending")}),c.object({kind:c.literal("inProgress")}),c.object({kind:c.literal("success")}),c.object({kind:c.literal("failed"),error:c.string()}),c.object({kind:c.literal("canceled")}))}),_storage:Yt({sha256:c.string(),size:c.float64(),contentType:c.optional(c.string())})})});var En=i(()=>{"use strict";tn();gn();zt();yn();Kt();wn();bn();vn();ke();Tt();Tt();Tt();xn();Tn();_n()});var Qs=Vn(()=>{wr();en();En();var rr="https://small-wildcat-49.convex.cloud",er=new Ae(rr,{logger:!1}),O=t=>document.getElementById(t),qn=O("accountForm"),On=O("accountSubmit"),tr=O("accountSwitch"),ue=O("accountError"),_e=O("password"),At=O("username"),Vs=O("village"),He;try{He=window.localStorage,He.setItem("clover.storageTest","1"),He.removeItem("clover.storageTest")}catch{He=new Oe}var V=new Pe({mode:"spa",storage:He,storageNamespace:"clover-"+rr,authApi:{refreshSession:t=>er.mutation(Y.auth.refreshSession,{refreshToken:t}),signOut:t=>er.mutation(Y.auth.signOut,{refreshToken:t})}}),U=!0,ce=!0,Pn=!1,ae=!1,$n="We couldn\u2019t reach the village. Check your connection and try again.";function Ke(){for(let t of[At,_e,tr,On])t.disabled=ce;qn.setAttribute("aria-busy",ce),O("accountTitle")&&(O("accountTitle").textContent=U?"Create a game account":"Welcome back"),On.textContent=ce?"Opening the gate\u2026":U?"Create account":"Sign in",tr.textContent=U?"Already have an account? Sign in":"New to the cove? Create an account",_e.autocomplete=U?"new-password":"current-password"}tr.addEventListener("click",()=>{U=!U,ue.textContent=_e.value="",Ke(),At.value?_e.focus():At.focus()});qn.addEventListener("submit",async t=>{if(t.preventDefault(),ce||Pn)return;let e={username:At.value.trim().toLowerCase(),password:_e.value};if(!/^[a-z0-9_]{3,24}$/.test(e.username)){ue.textContent="Pick 3\u201324 letters, numbers or underscores.";return}if(e.password.trim()!==e.password||e.password.length<10||e.password.length>100){ue.textContent="Use 10\u2013100 characters with no spaces at either end.";return}ue.textContent="",ce=!0,Ke();try{let r=U?Y.auth.signUpWithUsernamePassword:Y.auth.signInWithUsernamePassword,n=await er.mutation(r,e);if(n.status!=="complete"){let s=n.userError.error;ue.textContent=s==="USERNAME_TAKEN"?"That username is taken. Try another or sign in.":s==="RATE_LIMITED"?"Too many tries. Take a short break and try again.":U?"We couldn\u2019t create your account. Try another username.":"Check your username and password, then try again.";return}_e.value="",U=!1,await V.setSession(n.tokens),await Mn()}catch{ue.textContent=$n}finally{ce=!1,Ke()}});function Re(t){if(!t)return{};try{return JSON.parse(atob(t.split(".")[1].replace(/-/g,"+").replace(/_/g,"/")))}catch{return{}}}var Ct;async function In(){let t=V.getAccessToken(),e=!t||!(Re(t).exp>Date.now()/1e3+60),r=await V.fetchAccessToken({forceRefreshToken:e});if(!r||!Re(r).sub||Ct&&Re(r).sub!==Ct)throw new Error("Session changed");let n=new Ae(rr,{logger:!1});return n.setAuth(r),n}async function Mn(){let t=await In(),e=Re(V.getAccessToken()).sub,r=await t.query(Y.saves.read,{});if(!e||e!==Re(V.getAccessToken()).sub)throw new Error("Session changed");Ct=e;let n=r.snapshot,s=r.snapshot,o=r.revision,a="Saved with Convex. Daily tasks reset at local midnight.",h,l,m=!1;function b(R){a=R;let Ee=O("saveStatus");Ee&&(Ee.textContent=R)}function j(R,Ee,Ge){let _t=O("syncWarning");_t.querySelector("span").textContent=R;let nr=_t.querySelector("button");nr.textContent=Ee,nr.onclick=Ge,_t.hidden=!1,b(R)}async function C(){if(clearTimeout(l),h)return h;if(m||ae)return!1;h=(async()=>{try{for(;n!==s;){b("Saving your village\u2026");let R=n,Ge=await(await In()).mutation(Y.saves.write,{revision:o,snapshot:R});if(!Ge.ok)return m=!0,j("A newer save exists on another device. Reload to use it.","Reload",()=>location.reload()),!1;s=R,o=Ge.revision}return O("syncWarning").hidden=!0,b("Saved with Convex. Daily tasks reset at local midnight."),!0}catch{return j("Changes haven\u2019t synced yet. Keep this tab open.","Retry",C),l=setTimeout(C,8e3),!1}})();try{return await h}finally{h=null}}async function Rt(){ae||!m&&!await C()||(ae=!0,await V.signOut(),location.reload())}window.coveAccount={snapshot:r.snapshot,get status(){return a},save(R){n===R||ae||m||(n=R,queueMicrotask(C))},signOut:Rt},window.addEventListener("online",C),window.addEventListener("beforeunload",R=>{n!==s&&!ae&&!m&&(R.preventDefault(),R.returnValue=!0)}),V.subscribe(()=>{!ae&&Re(V.getAccessToken()).sub!==Ct&&(ae=!0,location.reload())}),Pn=!0,O("account").remove(),Vs.hidden=!1,window.startCove()}async function Ls(){Ke();try{await V.init(),V.getAccessToken()&&(U=!1,await Mn())}catch{ue.textContent=V.getAccessToken()?$n:"Please sign in again to open your village."}finally{ce=!1,Ke()}}Ls()});Qs();})();
