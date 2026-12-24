/**
 * Runs in <head> before first paint, so phones and tablets never flash the Mac download.
 * The question is "which OS", not "can it hover", so this reads the user agent. iPadOS reports itself as a Mac with touch.
 */
export const DEVICE_SCRIPT = `(function(){var n=navigator,u=n.userAgent;if(/iPhone|iPad|iPod|Android/i.test(u)||(/Macintosh/.test(u)&&n.maxTouchPoints>1))document.documentElement.dataset.device="handheld"})()`;

export function isHandheld() {
  return document.documentElement.dataset.device === "handheld";
}
