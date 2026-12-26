// Original small monochrome controls with generous hit areas for touch.
const outlines={
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.3 4.3l2 2m11.4 11.4 2 2M4.3 19.7l2-2M17.7 6.3l2-2"/>',
 dusk:'<path d="M2 17h20M6 21h12M6.5 13a5.5 5.5 0 0 1 11 0M12 2v3M3.7 5.5l2.1 2.1m12.4 0 2.1-2.1M1.5 12h2m17 0h2"/>',
 moon:'<path d="M11 2a9.8 9.8 0 1 0 11 11A8 8 0 0 1 11 2Z"/>',
 sliders:'<path d="M3 7h4m5 0h9M3 17h9m5 0h4"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/>',
 camera:'<path d="M3 6.7h4l2-3h6l2 3h4a1.4 1.4 0 0 1 1.4 1.4v10.1a1.6 1.6 0 0 1-1.6 1.6H3.2a1.6 1.6 0 0 1-1.6-1.6V8.1A1.4 1.4 0 0 1 3 6.7Z"/><circle cx="12" cy="13" r="4.1"/>',
 map:'<path d="M2.4 5.7 9 3l6 2.7L21.6 3v15.3L15 21l-6-2.7L2.4 21zM9 3v15.3m6-12.6V21"/>',
 album:'<path d="M5 7v13a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1Zm-3 9V4q0-1 1-1h13M5 17l4-4 2.5 2 3.5-4 6 6"/><circle cx="9" cy="10" r="1"/>',
 volume:'<path d="M3 9h4l5-5v16l-5-5H3ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3Zm13 .5 5 5m0-5-5 5"/>',
 route:'<circle cx="5" cy="18" r="2.6"/><path d="M8 18h10a3 3 0 0 0 0-6H6a3 3 0 0 1 0-6h5M14 5.6a3.7 3.7 0 1 1 7.4 0c0 2.1-3.7 5-3.7 5S14 7.7 14 5.6Z"/><circle cx="17.7" cy="5.5" r=".8"/>',
 pin:'<path d="M4.5 10a7.5 7.5 0 1 1 15 0c0 4.3-7.5 11.5-7.5 11.5S4.5 14.3 4.5 10Z"/><circle cx="12" cy="10" r="2.5"/>',
 bike:'<circle cx="5.3" cy="16.6" r="4"/><circle cx="18.7" cy="16.6" r="4"/><path d="m5.3 16.6 4.4-8h6.2l-4.4 8H5.3m6.2 0L8.2 5.5M6.6 5.5h3.8m8.3 11.1L15 4h3.4"/>',
 run:'<path d="m7 10 4-3 4 2 3 2h3M13 8l-3 5 5 2 2 6M10 13l-3 4-5-1"/><circle cx="15" cy="4" r="1.9"/>',
 mouse:'<rect width="12.4" height="19" x="5.8" y="2.5" rx="6.2"/><path d="M12 6v3"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="3.2"/>',
 play:'<path d="m7 4 13 8-13 8Z" fill="currentColor"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',minus:'<path d="M4 12h16"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',check:'<path d="m4 12 5 5L20 6"/>',
 back:'<path d="M20 12H4m7 7-7-7 7-7"/>',return:'<path d="M3 12a9 9 0 1 0 2-5M3 3v6h6"/>',
 fit:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
 locate:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 5V2m0 20v-3M5 12H2m20 0h-3"/>',
 trash:'<path d="M3 6h18M9 6V3h6v3M6 7l1 14h10l1-14M10 10v7m4-7v7"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5"/>'
}
export const icon=name=>'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.68" stroke-linecap="round" stroke-linejoin="round">'+(outlines[name]||'')+'</svg>'
export const leaf='<svg aria-hidden="true" viewBox="0 0 48 52" fill="currentColor"><path d="m24 0 4.3 9 4.1-2.9-1.6 12.3 6.6-5.6 1.3 4.5 9.3-.5-5.7 8.9 4 1.3L32 36.5l1.9 5.4-9-2.7.5 11-2.8.5.3-11.4-9 2.6 1.9-5.5L1.3 27l3.9-1.3L0 16.8l9.3.5 1.3-4.5 6.6 5.6-1.6-12.3 4 2.9Z"/><path d="M23.9 39.1V9m0 24L6.6 21.5M24 33l17.6-11.6M24 35l7.5 2.7M24 35l-6.9 2.3" stroke="#8e3b1f" stroke-width="1.22" opacity=".55" fill="none"/></svg>'
