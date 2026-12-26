export type Mode = "arcade" | "pro";

export const MODE_KEY = "nelmkt-mode";

export function setMode(mode: Mode) {
  document.documentElement.dataset.mode = mode;
  try {
    localStorage.setItem(MODE_KEY, mode);
  } catch {}
}

export function toggleMode() {
  setMode(document.documentElement.dataset.mode === "pro" ? "arcade" : "pro");
}

export const THEME_KEY = "nelmkt-theme";

export function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {}
}

// nelmkt.com/?view=pro or ?view=arcade opens that version directly, then leaves the address so a later choice stays
export const modeBootScript = `try{var d=document.documentElement,v=new URLSearchParams(location.search).get("view");if(v==="pro"||v==="arcade"){localStorage.setItem("${MODE_KEY}",v);sessionStorage.setItem("nelmkt-started","1")}if(sessionStorage.getItem("nelmkt-started"))d.dataset.started="1";if(/^\\/(ar\\/?)?$/.test(location.pathname)&&sessionStorage.getItem("nelmkt-started")&&localStorage.getItem("${MODE_KEY}")==="pro")d.dataset.mode="pro";d.dataset.theme=localStorage.getItem("${THEME_KEY}")||"light";if(location.pathname.indexOf("/ar")===0||localStorage.getItem("nelmkt-lang")==="ar"){d.lang="ar";d.dir="rtl";document.title="نيللي المكتوم"}if(v){var u=new URL(location.href);u.searchParams.delete("view");history.replaceState(null,"",u)}}catch(e){}`;
