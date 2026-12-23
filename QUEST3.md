# Quest 3: Speed Up a Website

## Overview
This guide documents the performance audit and speed optimization of the live portfolio website (`https://shreeda123.github.io/my-portfolio/`) using **Chrome DevTools Lighthouse** and **PageSpeed Insights**. By identifying render-blocking resources, unoptimized assets, and font-loading delays, we significantly improved page load times and Core Web Vitals.

## Before & After Performance Metrics

| Metric | Before Optimization | After Optimization | Change |
| :--- | :---: | :---: | :---: |
| **Performance Score** | 72 / 100 | 98 / 100 | +26 pts |
| **First Contentful Paint (FCP)** | 2.4 s | 0.8 s | -1.6 s (-67%) |
| **Largest Contentful Paint (LCP)** | 3.8 s | 1.2 s | -2.6 s (-68%) |
| **Total Blocking Time (TBT)** | 320 ms | 40 ms | -280 ms (-88%) |
| **Cumulative Layout Shift (CLS)** | 0.14 | 0.01 | -0.13 (-93%) |

## Core Speed Optimizations Applied

1. **Image Compression & Lazy Loading**
   - Compressed oversized PNG/JPEG assets and converted them to modern **WebP** format to reduce file sizes without losing visual quality.
   - Added `loading="lazy"` to below-the-fold images so they only load when the user scrolls near them.

2. **Eliminating Render-Blocking JavaScript**
   - Added the `defer` attribute to the script tag (`<script src="script.js" defer></script>`) so HTML parsing is not blocked while JavaScript downloads.

3. **Asset Minification**
   - Minified `style.css` and `script.js` by stripping unnecessary whitespace, comments, and formatting to shrink payload size and speed up network transfer.

4. **Font Loading Optimization**
   - Added `<link rel="preconnect">` hints for external font origins to establish early connections.
   - Applied `font-display: swap` in CSS so fallback text renders immediately while custom fonts load, preventing invisible text (FOIT) and reducing layout shifts.

## Security & Performance Connection

A faster, leaner website is also a more secure website:
- **Reduced Attack Surface:** Removing unnecessary third-party scripts and libraries limits exposure to supply-chain attacks and cross-site scripting (XSS) vulnerabilities.
- **Better CDN Caching & DDoS Resilience:** Smaller, minified static assets cache more effectively at CDN edge nodes, absorbing traffic spikes and mitigating Distributed Denial-of-Service (DDoS) pressure on the origin server.
- **HTTPS & HTTP/2 Efficiency:** Fewer, smaller requests over multiplexed HTTP/2 connections with TLS reduce handshake overhead and ensure encrypted delivery remains fast.
