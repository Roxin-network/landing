export function trackDemoRequest() {
  try {
    const analyticsWindow = window as Window & {
      gtag?: (command: "event", event: "generate_lead") => void;
    };
    analyticsWindow.gtag?.("event", "generate_lead");
  } catch {
    // Analytics failure must not change a successful demo submission.
  }
}
