/* Infinitum AI analytics: official Amplitude Browser SDK 2.49.2 (vendored).
   US region. Page views and sessions only. Everything else off.
   The public API key is injected at build time into <meta name="amplitude-key">. */
(function () {
  var meta = document.querySelector('meta[name="amplitude-key"]');
  var key = meta && meta.getAttribute('content');
  if (!key || !window.amplitude) return;
  window.amplitude.init(key, {
    serverZone: 'US',
    fetchRemoteConfig: false,
    enableDiagnostics: false,
    diagnosticsSampleRate: 0,
    trackingOptions: { ipAddress: false },
    autocapture: {
      pageViews: true,
      sessions: true,
      attribution: false,
      formInteractions: false,
      fileDownloads: false,
      elementInteractions: false,
      frustrationInteractions: false,
      pageUrlEnrichment: false,
      networkTracking: false,
      webVitals: false
    }
  });
})();
