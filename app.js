(() => {
  const STORAGE_KEYS = {
    theme: "kyushu2026_theme_d1",
    checks: "kyushu2026_checks",
    fxRate: "kyushu2026_fxRate",
    activeTab: "kyushu2026_activeTab",
    savedPass: "kyushu2026_pass",
    weatherCache: "kyushu2026_weather_v1"
  };

  const DAY_DATES = {
    day1: { date: "2026-12-26", cityKey: "beppu", cityLabel: "벳푸 간나와" },
    day2: { date: "2026-12-27", cityKey: "yufuin", cityLabel: "유후인" },
    day3: { date: "2026-12-28", cityKey: "fukuoka", cityLabel: "다자이후 · 후쿠오카" },
    day4: { date: "2026-12-29", cityKey: "fukuoka", cityLabel: "후쿠오카 · 모모치" },
    day5: { date: "2026-12-30", cityKey: "fukuoka", cityLabel: "후쿠오카" }
  };

  const WEATHER_COORDS = {
    beppu: { lat: 33.2846, lon: 131.4912, label: "벳푸" },
    yufuin: { lat: 33.2665, lon: 131.3550, label: "유후인" },
    fukuoka: { lat: 33.5902, lon: 130.4017, label: "후쿠오카" }
  };

  let weatherData = loadJSON(STORAGE_KEYS.weatherCache, null);
  let weatherLoading = false;

  let DATA = null;
  let appInitialized = false;

  let state = {
    activeTab: "day1",
    lastDayTab: "day1",
    categoryFilter: "전체",
    checklistFilter: "전체",
    searchQuery: "",
    accordionsExpanded: null, // null = auto (open on desktop, collapsed on mobile)
    checks: loadJSON(STORAGE_KEYS.checks, {}),
    fxRate: parseFloat(localStorage.getItem(STORAGE_KEYS.fxRate) || "9.3") || 9.3
  };

  function isMobileViewport() {
    return window.matchMedia && window.matchMedia("(max-width: 720px)").matches;
  }

  function shouldExpandDetails(forceOpen = false) {
    if (forceOpen) return true;
    if (state.accordionsExpanded !== null) return state.accordionsExpanded;
    return !isMobileViewport();
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function b64ToBytes(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  async function decryptTripData(password) {
    const enc = window.ENCRYPTED_TRIP;
    if (!enc) throw new Error("암호화된 데이터를 찾을 수 없습니다.");

    const salt = b64ToBytes(enc.salt);
    const iv = b64ToBytes(enc.iv);
    const mac = b64ToBytes(enc.mac);
    const ct = b64ToBytes(enc.ct);

    const pwBytes = new TextEncoder().encode(password);
    const baseKey = await crypto.subtle.importKey("raw", pwBytes, "PBKDF2", false, ["deriveBits"]);
    const derived = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt, iterations: enc.iter, hash: "SHA-256" },
      baseKey,
      512
    );

    const keyBytes = new Uint8Array(derived);
    const encKeyRaw = keyBytes.slice(0, 32);
    const macKeyRaw = keyBytes.slice(32, 64);

    const macKey = await crypto.subtle.importKey(
      "raw",
      macKeyRaw,
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );

    const macInput = new Uint8Array(iv.length + ct.length);
    macInput.set(iv, 0);
    macInput.set(ct, iv.length);

    const valid = await crypto.subtle.verify("HMAC", macKey, mac, macInput);
    if (!valid) throw new Error("INVALID_PASSWORD");

    const encKey = await crypto.subtle.importKey("raw", encKeyRaw, { name: "AES-CBC" }, false, ["decrypt"]);
    const plainBuf = await crypto.subtle.decrypt({ name: "AES-CBC", iv }, encKey, ct);
    const jsonText = new TextDecoder().decode(plainBuf);
    return JSON.parse(jsonText);
  }

  function getJstNow() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utcMs + 9 * 3600000);
  }

  function getJstDateString() {
    const d = getJstNow();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getTodayTripDayId() {
    const todayStr = getJstDateString();
    for (const [dayId, info] of Object.entries(DAY_DATES)) {
      if (info.date === todayStr) return dayId;
    }
    return null;
  }

  function parseTimeRangeMinutes(timeStr = "") {
    const m = timeStr.match(/(\d{1,2}):(\d{2})\s*[~-]\s*(\d{1,2}):(\d{2})/);
    if (!m) return null;
    return {
      start: parseInt(m[1], 10) * 60 + parseInt(m[2], 10),
      end: parseInt(m[3], 10) * 60 + parseInt(m[4], 10)
    };
  }

  function getDayTimelineStatus(day) {
    const todayDayId = getTodayTripDayId();
    if (todayDayId !== day.id) return { isToday: false, statuses: [], focusIndex: -1 };

    const jst = getJstNow();
    const nowMin = jst.getHours() * 60 + jst.getMinutes();
    let nextAssigned = false;
    let focusIndex = -1;

    const statuses = day.items.map((item, idx) => {
      const range = parseTimeRangeMinutes(item.time);
      if (!range) return null;
      if (nowMin >= range.start && nowMin <= range.end) {
        if (focusIndex === -1) focusIndex = idx;
        return { kind: "now", label: "지금 진행 중" };
      }
      if (nowMin < range.start && !nextAssigned) {
        nextAssigned = true;
        if (focusIndex === -1) focusIndex = idx;
        const diff = range.start - nowMin;
        const waitText = diff >= 60
          ? `${Math.floor(diff / 60)}시간 ${diff % 60 ? (diff % 60) + "분 " : ""}후`
          : `${diff}분 후`;
        return { kind: "next", label: `다음 일정 · ${waitText}` };
      }
      if (nowMin > range.end) {
        return { kind: "past", label: "완료" };
      }
      return null;
    });

    return { isToday: true, statuses, focusIndex };
  }

  function wmoToInfo(code) {
    if (code === 0) return { icon: "☀️", text: "맑음" };
    if (code <= 2) return { icon: "⛅", text: "구름 조금" };
    if (code === 3) return { icon: "☁️", text: "흐림" };
    if (code === 45 || code === 48) return { icon: "🌫️", text: "안개" };
    if (code >= 51 && code <= 67) return { icon: "🌧️", text: "비" };
    if (code >= 71 && code <= 77) return { icon: "❄️", text: "눈" };
    if (code >= 80 && code <= 82) return { icon: "🌦️", text: "소나기" };
    if (code >= 85 && code <= 86) return { icon: "🌨️", text: "눈보라" };
    if (code >= 95) return { icon: "⛈️", text: "뇌우" };
    return { icon: "🌤️", text: "변동" };
  }

  async function fetchKyushuWeather() {
    if (weatherLoading) return;
    const now = Date.now();
    if (weatherData && weatherData.fetchedAt && now - weatherData.fetchedAt < 30 * 60 * 1000) {
      return;
    }
    if (!navigator.onLine) return;

    weatherLoading = true;
    try {
      const entries = await Promise.all(
        Object.entries(WEATHER_COORDS).map(async ([key, c]) => {
          const url = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FTokyo&forecast_days=14`;
          const res = await fetch(url);
          if (!res.ok) throw new Error("Weather HTTP " + res.status);
          const json = await res.json();
          return [key, json];
        })
      );
      weatherData = {
        fetchedAt: Date.now(),
        cities: Object.fromEntries(entries)
      };
      localStorage.setItem(STORAGE_KEYS.weatherCache, JSON.stringify(weatherData));
      if (DATA) render();
    } catch {
      // Keep cached weather or fail silently offline
    } finally {
      weatherLoading = false;
    }
  }

  function renderWeatherStrip(day) {
    const meta = DAY_DATES[day.id];
    if (!meta) return "";
    const city = weatherData && weatherData.cities && weatherData.cities[meta.cityKey];

    if (!city) {
      return `
        <div class="weather-strip weather-loading">
          <span>🌤️ ${escapeHtml(meta.cityLabel)} 현지 날씨 불러오는 중...</span>
        </div>
      `;
    }

    const cur = city.current;
    const curInfo = cur ? wmoToInfo(cur.weather_code) : null;
    const daily = city.daily;
    let forecastHtml = "";
    let tipBadge = "";

    if (daily && daily.time) {
      const idx = daily.time.indexOf(meta.date);
      if (idx !== -1) {
        const dInfo = wmoToInfo(daily.weather_code[idx]);
        const tMin = Math.round(daily.temperature_2m_min[idx]);
        const tMax = Math.round(daily.temperature_2m_max[idx]);
        const rain = daily.precipitation_probability_max ? daily.precipitation_probability_max[idx] : null;
        forecastHtml = `
          <div class="weather-main">
            <span class="weather-icon" aria-hidden="true">${dInfo.icon}</span>
            <div>
              <div class="weather-title">${escapeHtml(meta.cityLabel)} · ${escapeHtml(day.date)} 예보</div>
              <div class="weather-metrics mono-num">
                <strong>${dInfo.text}</strong>
                <span>최저 ${tMin}° / 최고 ${tMax}°</span>
                ${rain !== null && rain !== undefined ? `<span>강수 ${rain}%</span>` : ""}
              </div>
            </div>
          </div>
        `;
        if (rain >= 40) tipBadge = `<span class="weather-tip warn">☔ 우산 챙기기</span>`;
        else if (tMin <= 4) tipBadge = `<span class="weather-tip">🧣 아침·저녁 방한 필수</span>`;
      }
    }

    const currentHtml = cur && curInfo ? `
      <div class="weather-now">
        <span class="weather-now-label">현지 현재</span>
        <strong class="mono-num">${curInfo.icon} ${Math.round(cur.temperature_2m)}°</strong>
        <span class="weather-now-sub">체감 ${Math.round(cur.apparent_temperature)}°</span>
        ${tipBadge}
      </div>
    ` : "";

    return `
      <div class="weather-strip">
        ${forecastHtml || `<div class="weather-main"><strong>${escapeHtml(meta.cityLabel)} 현지 날씨</strong></div>`}
        ${currentHtml}
      </div>
    `;
  }

  function loadActiveTab() {
    const hash = window.location.hash.replace("#", "");
    const valid = [...DATA.days.map(d => d.id), "reservations", "checklist"];
    if (valid.includes(hash)) return hash;
    const todayTripDay = getTodayTripDayId();
    if (todayTripDay) return todayTripDay;
    const saved = localStorage.getItem(STORAGE_KEYS.activeTab);
    return valid.includes(saved) ? saved : "day1";
  }

  function escapeHtml(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function linkifyPhones(text = "") {
    const safe = escapeHtml(text);
    return safe.replace(/(\+81-\d{2,3}-\d{2,4}-\d{4}|\b0\d{1,2}-\d{3,4}-\d{4}\b)/g, (m) => {
      const tel = m.replace(/[^+\d]/g, "");
      return `<a href="tel:${tel}" title="전화 걸기">${m}</a>`;
    });
  }

  function formatJPY(n) {
    return "¥" + Number(n).toLocaleString("ko-KR");
  }

  function formatKRW(jpy) {
    return "₩" + Math.round(Number(jpy) * state.fxRate).toLocaleString("ko-KR");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  async function copyText(text, label = "텍스트") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} 복사 완료!`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`${label} 복사 완료!`);
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const moon = document.querySelector(".icon-moon");
    const sun = document.querySelector(".icon-sun");
    if (!moon || !sun) return;
    if (theme === "dark") {
      moon.classList.add("hidden");
      sun.classList.remove("hidden");
    } else {
      moon.classList.remove("hidden");
      sun.classList.add("hidden");
    }
  }

  // D-1 defaults to crisp Pocket Guidebook Light Mode unless user toggles dark
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    applyTheme(saved || "light");
  }

  function updateDDay() {
    const badge = document.getElementById("ddayBadge");
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const start = new Date(2026, 11, 26);
    const end = new Date(2026, 11, 30);
    const diff = Math.round((start - today) / (1000 * 60 * 60 * 24));
    if (diff > 0) {
      badge.textContent = `D-${diff}`;
    } else if (today <= end) {
      const dayNum = Math.round((today - start) / (1000 * 60 * 60 * 24)) + 1;
      badge.textContent = `DAY ${dayNum}`;
    } else {
      badge.textContent = "4박 5일";
    }
  }

  function updateChecklistSummary() {
    const total = DATA.checklist.length;
    const done = DATA.checklist.filter(item => state.checks[item.id]).length;
    const pill = document.getElementById("heroCheckPill");
    if (pill) pill.textContent = `체크 ${done}/${total}`;
    const mobBadge = document.getElementById("mobCheckBadge");
    if (mobBadge) mobBadge.textContent = `${done}/${total}`;
  }

  function updateMobileBottomNav() {
    const nav = document.getElementById("mobileBottomNav");
    if (!nav) return;
    const activeKey = state.activeTab === "reservations"
      ? "reservations"
      : state.activeTab === "checklist"
        ? "checklist"
        : "itinerary";
    nav.querySelectorAll("[data-mob-nav]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.mobNav === activeKey);
    });
  }

  function openContactsSheet() {
    const sheet = document.getElementById("contactsSheet");
    const body = document.getElementById("contactsSheetBody");
    if (!sheet || !body) return;

    const contacts = [
      {
        role: "숙소 1 · 벳푸",
        name: "오니야마 호텔 (おにやまホテル)",
        sub: "체크인 15:00~18:00 (18시 이후 지연 시 필수 연락) · 확정번호 20261126282200298",
        phone: "+81-977-66-1121",
        mapUrl: ONIYAMA_MAP_URL
      },
      {
        role: "숙소 2 · 하카타",
        name: "에어비앤비 운영사 (주식회사 구스쿠)",
        sub: "영업 10:00~19:00 · 긴급 22:00까지 · 미노시마 3丁目22-42",
        phone: "+81-92-753-6509",
        mapUrl: AIRBNB_MAP_URL
      },
      {
        role: "고속버스",
        name: "고속버스 예약센터 (47910 / 47905편)",
        sub: "12/26 47910편 취소 마감 12:21 · 항공 지연 시 연락",
        phone: "092-734-2727"
      },
      {
        role: "벳푸 식당",
        name: "오기야 칸나와점 (야키토리)",
        sub: "18:00~00:30 (화 휴무) · 전화 예약 권장",
        phone: "+81-977-67-7722",
        mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ2yZiGaKnRjURQoVM00cg7Iw"
      }
    ];

    body.innerHTML = contacts.map(c => `
      <div class="contact-item">
        <div class="contact-top">
          <span class="contact-name">${escapeHtml(c.name)}</span>
          <span class="contact-role">${escapeHtml(c.role)}</span>
        </div>
        <div class="contact-sub">${escapeHtml(c.sub)}</div>
        <div class="contact-actions">
          <a class="cta-link" href="tel:${c.phone.replace(/[^+\d]/g, "")}">📞 ${escapeHtml(c.phone)} 전화</a>
          ${c.mapUrl ? `<a class="map-pill-link" href="${escapeHtml(c.mapUrl)}" target="_blank" rel="noopener noreferrer">📍 지도 ↗</a>` : ""}
        </div>
      </div>
    `).join("");

    sheet.classList.add("open");
    sheet.setAttribute("aria-hidden", "false");
  }

  function closeContactsSheet() {
    const sheet = document.getElementById("contactsSheet");
    if (!sheet) return;
    sheet.classList.remove("open");
    sheet.setAttribute("aria-hidden", "true");
  }

  function renderTabs() {
    const container = document.getElementById("tabsContainer");
    const doneCount = DATA.checklist.filter(i => state.checks[i.id]).length;
    const totalChecks = DATA.checklist.length;

    const todayDayId = getTodayTripDayId();
    const tabs = [
      ...DATA.days.map(d => ({
        id: d.id,
        label: d.shortLabel,
        sub: d.date.split(" ")[0],
        isToday: d.id === todayDayId
      })),
      { id: "reservations", label: "확정 예약 · 비용", accent: true },
      { id: "checklist", label: "체크리스트", badge: `${doneCount}/${totalChecks}` }
    ];

    container.innerHTML = tabs.map(t => {
      const isActive = state.activeTab === t.id && !state.searchQuery;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          class="tab-btn ${t.accent ? "tab-accent" : ""} ${isActive ? "active" : ""}"
          data-tab="${t.id}"
        >
          <span>${t.label}</span>
          ${t.sub ? `<span class="tab-sub">${t.sub}</span>` : ""}
          ${t.isToday ? `<span class="today-dot-badge">오늘</span>` : ""}
          ${t.badge ? `<span class="tab-badge">${t.badge}</span>` : ""}
        </button>
      `;
    }).join("");

    container.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.dataset.tab;
        if (state.activeTab.startsWith("day")) state.lastDayTab = state.activeTab;
        state.categoryFilter = "전체";
        if (state.searchQuery) {
          state.searchQuery = "";
          document.getElementById("globalSearch").value = "";
          document.getElementById("clearSearch").classList.add("hidden");
        }
        localStorage.setItem(STORAGE_KEYS.activeTab, state.activeTab);
        history.replaceState(null, "", `#${state.activeTab}`);
        render();
      });
    });
  }

  const ONIYAMA_MAP_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("おにやまホテル 大分県別府市鉄輪335-1");
  const AIRBNB_MAP_URL = "https://maps.app.goo.gl/2CszbbEwfZePvczN8";

  function gmapSearch(query) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
  }

  function getPlaceMapLinks(item) {
    const t = item.title || "";
    const links = [];

    if (t.includes("오니야마 호텔")) {
      links.push({ label: "오니야마 호텔 지도", url: ONIYAMA_MAP_URL });
    }
    if (t.includes("간나와 지옥순례")) {
      links.push(
        { label: "우미지고쿠 지도", url: gmapSearch("海地獄 別府") },
        { label: "오니야마 지옥 지도", url: gmapSearch("鬼山地獄 別府") },
        { label: "가마도 지옥 지도", url: gmapSearch("かまど地獄 別府") }
      );
    }
    if (t.includes("긴린코 호수")) {
      links.push({ label: "긴린코 호수 지도", url: gmapSearch("金鱗湖 由布院") });
    }
    if (t.includes("유노쓰보 거리")) {
      links.push(
        { label: "유노쓰보 거리 지도", url: gmapSearch("湯の坪街道 由布院") },
        { label: "플로랄 빌리지 지도", url: gmapSearch("湯布院フローラルヴィレッジ") }
      );
    }
    if (t.includes("오후 유후인 산책")) {
      links.push({ label: "유후인역 족욕 지도", url: gmapSearch("由布院駅 足湯") });
    }
    if (t.includes("다자이후 텐만구")) {
      links.push(
        { label: "다자이후 텐만구 지도", url: gmapSearch("太宰府天満宮") },
        { label: "스타벅스 다자이후 지도", url: gmapSearch("スターバックス コーヒー 太宰府天満宮表参道店") },
        { label: "코묘젠지 지도", url: gmapSearch("光明禅寺 太宰府") }
      );
    }
    if (t.includes("하카타역 일루미네이션")) {
      links.push({ label: "하카타역 앞 광장 지도", url: gmapSearch("JR博多駅前広場") });
    }
    if (t.includes("치이카와 랜드")) {
      links.push({ label: "치이카와 랜드(파르코 8F) 지도", url: gmapSearch("ちいかわらんど 福岡パルコ店") });
    }
    if (t.includes("구시다 신사")) {
      links.push(
        { label: "구시다 신사 지도", url: gmapSearch("櫛田神社 福岡") },
        { label: "가와바타 상점가 지도", url: gmapSearch("川端通商店街 福岡") }
      );
    }
    if (t.includes("캐널시티")) {
      links.push({ label: "캐널시티 하카타 지도", url: gmapSearch("キャナルシティ博多") });
    }
    if (t.includes("텐진 지하상가")) {
      links.push({ label: "텐진 지하상가 지도", url: gmapSearch("天神地下街 福岡") });
    }
    if (t.includes("오호리 공원")) {
      links.push({ label: "오호리 공원 지도", url: gmapSearch("大濠公園 福岡") });
    }
    if (t.includes("후쿠오카 타워")) {
      links.push({ label: "후쿠오카 타워 지도", url: gmapSearch("福岡タワー") });
    }
    if (t.includes("모모치하마 해변")) {
      links.push({ label: "모모치하마 해변 지도", url: gmapSearch("シーサイドももち海浜公園") });
    }
    if (t.includes("나카스 리버크루즈")) {
      links.push({ label: "리버크루즈 승선장(후쿠하쿠 데아이 다리) 지도", url: gmapSearch("福博であい橋 乗船場 福岡") });
    }
    if (t.includes("나카스 히카리노")) {
      links.push({ label: "나카스 강변 지도", url: gmapSearch("中洲川端 福岡") });
    }
    if (t.includes("에어비앤비 체크아웃")) {
      links.push({ label: "에어비앤비 숙소 지도", url: AIRBNB_MAP_URL });
    }
    if (t.includes("아뮤플라자") || t.includes("한큐 백화점")) {
      links.push(
        { label: "하카타 한큐 백화점 지도", url: gmapSearch("博多阪急") },
        { label: "아뮤플라자 하카타 지도", url: gmapSearch("アミュプラザ博多") },
        { label: "하카타 데이토스 지도", url: gmapSearch("博多デイトス") }
      );
    }

    return links;
  }

  function getStayMapUrl(stayText = "") {
    if (stayText.includes("오니야마")) return ONIYAMA_MAP_URL;
    if (stayText.includes("Hakata Rivage") || stayText.includes("미노시마")) return AIRBNB_MAP_URL;
    return "";
  }

  function getSpotPhotos(item) {
    const t = item.title || "";
    if (t.includes("간나와 지옥순례")) {
      return [
        {
          caption: "우미지고쿠 (코발트빛 열탕)",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Beppu_Umi-jigoku04n4272.jpg/960px-Beppu_Umi-jigoku04n4272.jpg",
          mapUrl: gmapSearch("海地獄 別府")
        },
        {
          caption: "벳푸 온천가 증기 풍경",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Beppu_City.jpg/960px-Beppu_City.jpg",
          mapUrl: gmapSearch("鉄輪温泉 別府")
        }
      ];
    }
    if (t.includes("긴린코 호수")) {
      return [
        {
          caption: "긴린코 호수 (金鱗湖)",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Lake_Kinrin_in_Yufuin%2C_Oita_-_Aug_24%2C_2018_%281%29.jpg/960px-Lake_Kinrin_in_Yufuin%2C_Oita_-_Aug_24%2C_2018_%281%29.jpg",
          mapUrl: gmapSearch("金鱗湖 由布院")
        }
      ];
    }
    if (t.includes("유노쓰보 거리")) {
      return [
        {
          caption: "유노쓰보 거리 & 유후다케 전망",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Mount_Yufudake_from_Yunotsubo_Street.JPG/960px-Mount_Yufudake_from_Yunotsubo_Street.JPG",
          mapUrl: gmapSearch("湯の坪街道 由布院")
        }
      ];
    }
    if (t.includes("다자이후 텐만구")) {
      return [
        {
          caption: "다자이후 텐만구 본전",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/20100719_Dazaifu_Tenmangu_Shrine_3328.jpg/960px-20100719_Dazaifu_Tenmangu_Shrine_3328.jpg",
          mapUrl: gmapSearch("太宰府天満宮")
        },
        {
          caption: "쿠마 겐고 스타벅스 다자이후",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Dazaifu-sutaba.JPG/960px-Dazaifu-sutaba.JPG",
          mapUrl: gmapSearch("スターバックス コーヒー 太宰府天満宮表参道店")
        }
      ];
    }
    if (t.includes("하카타역 일루미네이션")) {
      return [
        {
          caption: "하카타역 겨울 일루미네이션",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Fukuoka-hakata-station-winter-illumination-2018.jpg/960px-Fukuoka-hakata-station-winter-illumination-2018.jpg",
          mapUrl: gmapSearch("JR博多駅前広場")
        }
      ];
    }
    if (t.includes("구시다 신사")) {
      return [
        {
          caption: "구시다 신사 (櫛田神社)",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Kushidajinjafukuoka01.jpg/960px-Kushidajinjafukuoka01.jpg",
          mapUrl: gmapSearch("櫛田神社 福岡")
        }
      ];
    }
    if (t.includes("캐널시티")) {
      return [
        {
          caption: "캐널시티 하카타",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Canal_City_HAKATA_%2C_%E3%82%AD%E3%83%A3%E3%83%8A%E3%83%AB%E3%82%B7%E3%83%86%E3%82%A3%E5%8D%9A%E5%A4%9A_-_panoramio.jpg/960px-Canal_City_HAKATA_%2C_%E3%82%AD%E3%83%A3%E3%83%8A%E3%83%AB%E3%82%B7%E3%83%86%E3%82%A3%E5%8D%9A%E5%A4%9A_-_panoramio.jpg",
          mapUrl: gmapSearch("キャナルシティ博多")
        }
      ];
    }
    if (t.includes("텐진 지하상가")) {
      return [
        {
          caption: "텐진 지하상가 (天神地下街)",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Tenjin-underground-mall.jpg/960px-Tenjin-underground-mall.jpg",
          mapUrl: gmapSearch("天神地下街 福岡")
        }
      ];
    }
    if (t.includes("오호리 공원")) {
      return [
        {
          caption: "오호리 공원 (大濠公園)",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/%E5%A4%A7%E6%BF%A0%E5%85%AC%E5%9C%92_%283359545709%29.jpg/960px-%E5%A4%A7%E6%BF%A0%E5%85%AC%E5%9C%92_%283359545709%29.jpg",
          mapUrl: gmapSearch("大濠公園 福岡")
        }
      ];
    }
    if (t.includes("후쿠오카 타워")) {
      return [
        {
          caption: "후쿠오카 타워 (福岡タワー)",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Fukuoka_Tower_2010-01-18.jpg/960px-Fukuoka_Tower_2010-01-18.jpg",
          mapUrl: gmapSearch("福岡タワー")
        }
      ];
    }
    if (t.includes("모모치하마 해변")) {
      return [
        {
          caption: "시사이드 모모치 해변공원",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Seaside_Momochi_Seaside_Park_Jigy%C5%8Dhama_Ch%C5%AB%C5%8D-ku_Momochihama_Sawara-ku_Fukuoka_City_20221225.jpg/960px-Seaside_Momochi_Seaside_Park_Jigy%C5%8Dhama_Ch%C5%AB%C5%8D-ku_Momochihama_Sawara-ku_Fukuoka_City_20221225.jpg",
          mapUrl: gmapSearch("シーサイドももち海浜公園")
        }
      ];
    }
    if (t.includes("나카스 히카리노") || t.includes("나카스 리버크루즈")) {
      return [
        {
          caption: "나카스 강변 야경 (리버크루즈)",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Nakasu02.jpg/960px-Nakasu02.jpg",
          mapUrl: gmapSearch("福博であい橋 乗船場 福岡")
        }
      ];
    }
    return [];
  }

  function openPhotoLightbox(url, caption, mapUrl) {
    let lb = document.getElementById("photoLightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "photoLightbox";
      lb.className = "lightbox";
      lb.innerHTML = `
        <div class="lightbox-dialog" role="dialog" aria-modal="true">
          <button type="button" class="lightbox-close" aria-label="닫기">&times;</button>
          <img class="lightbox-img" src="" alt="" referrerpolicy="no-referrer" />
          <div class="lightbox-footer">
            <span class="lightbox-caption"></span>
            <a class="cta-link lightbox-map" href="#" target="_blank" rel="noopener noreferrer">📍 구글 지도 열기 ↗</a>
          </div>
        </div>
      `;
      lb.addEventListener("click", (e) => {
        if (e.target === lb || e.target.closest(".lightbox-close")) {
          lb.classList.remove("open");
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") lb.classList.remove("open");
      });
      document.body.appendChild(lb);
    }
    lb.querySelector(".lightbox-img").src = url;
    lb.querySelector(".lightbox-img").alt = caption;
    lb.querySelector(".lightbox-caption").textContent = caption;
    const mapA = lb.querySelector(".lightbox-map");
    if (mapUrl) {
      mapA.href = mapUrl;
      mapA.classList.remove("hidden");
    } else {
      mapA.classList.add("hidden");
    }
    lb.classList.add("open");
  }

  function getRestaurantWaitInfo(name = "") {
    if (name.includes("카메쇼")) return { level: "high", time: "저녁 피크 40분~1시간+", tip: "재료 소진 조기 마감 잦음 · 17시대 이른 방문 추천" };
    if (name.includes("로바타 진")) return { level: "low", time: "예약 시 대기 없음", tip: "인기 화로구이 이자카야 · 주말 사전 예약 권장" };
    if (name.includes("야키니쿠 본")) return { level: "low", time: "예약 시 대기 없음", tip: "한국어 메뉴 · 주말 저녁 만석 대비 예약 권장" };
    if (name.includes("유후마부시 신")) return { level: "high", time: "12시 피크 1시간~1.5시간+", tip: "10:00~10:30 사전 접수 또는 13:30 이후 추천" };
    if (name.includes("코하루 우동")) return { level: "mid", time: "12시 피크 20~40분", tip: "유후마부시 대안 1위 · 회전 빠른 편" };
    if (name.includes("유노타케안")) return { level: "low", time: "예약 시 대기 없음 (워크인 20~30분)", tip: "11시 오픈 직후 또는 사전 예약 추천" };
    if (name.includes("나미만")) return { level: "mid", time: "13시대 20~40분", tip: "13:30 이후 대기 감소 · 재료 소진 유의" };
    if (name.includes("카구라")) return { level: "mid", time: "13시대 20~30분", tip: "참배길 초입 인기 덮밥 · 회전 무난" };
    if (name.includes("이치란 다자이후")) return { level: "mid", time: "13시대 20~40분", tip: "오각형 합격 라멘 · 1인석 많아 회전 빠름" };
    if (name.includes("마에다야 하카타점")) return { level: "high", time: "19시 워크인 40분~1시간+", tip: "연말 피크 · 온라인 사전 예약 필수" };
    if (name.includes("오오야마")) return { level: "mid", time: "19시 워크인 40~50분+", tip: "하카타역 직결 혼잡 · 사전 예약 권장" };
    if (name.includes("하나미도리")) return { level: "mid", time: "19시 워크인 만석 잦음", tip: "예약 비중 높음 · 온라인 사전 예약 권장" };
    if (name.includes("효탄 스시")) return { level: "mid", time: "11:30 기준 30분~1시간", tip: "오픈 직후 줄 형성 · 11시 오픈런 추천" };
    if (name.includes("사시스")) return { level: "mid", time: "11:30 기준 30~50분", tip: "오픈 직후 방문 유리 · 테이블 회전 빠른 편" };
    if (name.includes("신신 라멘") && name.includes("텐진")) return { level: "mid", time: "11:30 기준 20~40분", tip: "라멘 특성상 회전 빠름 · 12시 전 방문 유리" };
    if (name.includes("니쿠이치")) return { level: "high", time: "19:30 워크인 거의 불가", tip: "후쿠오카 1위 와규 · 온라인 사전 예약 필수" };
    if (name.includes("마에다야 총본점")) return { level: "high", time: "19:30 워크인 1시간+", tip: "연말 저녁 피크 · 온라인 사전 예약 필수" };
    if (name.includes("탄야 하카타")) return { level: "low", time: "10:15 기준 10~20분 (여유)", tip: "아침 피크(7:30~8:30) 이후라 수월 · 아침정식 10시 마감" };
    if (name.includes("다이치노 우동")) return { level: "low", time: "11시 오픈 직후 10~20분", tip: "키오스크 주문 · 회전 매우 빠름 (11:30 이후 혼잡)" };
    if (name.includes("신신 라멘") && name.includes("데이토스")) return { level: "low", time: "10:15 기준 10~15분 (여유)", tip: "10시 오픈 직후라 대기 짧음 · 역 구내 이동 편리" };
    return null;
  }

  function getRestaurantMapUrl(r) {
    if (r.mapUrl) return r.mapUrl;
    if (r.name && r.name.includes("오기야")) {
      return "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ2yZiGaKnRjURQoVM00cg7Iw";
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((r.name || "") + " 벳푸")}`;
  }

  function renderScheduleRow(item, dayTagLabel = "", forceExpand = false, liveStatus = null, rowId = "") {
    const expandOpen = shouldExpandDetails(forceExpand || (liveStatus && (liveStatus.kind === "now" || liveStatus.kind === "next")));

    const restCardsHtml = item.restaurants && item.restaurants.length ? `
      <div class="restaurants-grid">
        ${item.restaurants.map(r => {
          const mapUrl = getRestaurantMapUrl(r);
          const waitInfo = getRestaurantWaitInfo(r.name);
          const badgeCls = r.badge.includes("필수")
            ? "badge-required"
            : r.badge.includes("권장") || r.badge.includes("부분")
              ? "badge-recommended"
              : "badge-walkin";
          return `
            <div class="rest-card" data-map-url="${escapeHtml(mapUrl)}" role="link" tabindex="0" title="${escapeHtml(r.name)} — 구글 지도 열기">
              <div class="rest-top">
                <span class="rest-name">${escapeHtml(r.name)}</span>
                <span class="rest-badge ${badgeCls}">${escapeHtml(r.badge)}</span>
              </div>
              <div class="rest-menu">${escapeHtml(r.menu)}</div>
              ${waitInfo ? `
                <div class="rest-wait wait-${waitInfo.level}">
                  <strong>⏱ ${escapeHtml(waitInfo.time)}</strong>
                  <span>${escapeHtml(waitInfo.tip)}</span>
                </div>
              ` : ""}
              ${(r.rating || r.location) ? `
                <div class="rest-meta">
                  ${r.rating ? `<span class="rest-rating">★ ${escapeHtml(r.rating)}</span>` : ""}
                  ${r.location ? `<span>${escapeHtml(r.location)}</span>` : ""}
                </div>
              ` : ""}
              ${r.hours ? `<div class="rest-hours">${linkifyPhones(r.hours)}</div>` : ""}
              <div class="rest-map-btn">
                <a href="${escapeHtml(mapUrl)}" target="_blank" rel="noopener noreferrer">구글 지도 열기 ↗</a>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    ` : "";

    const restHtml = item.restaurants && item.restaurants.length ? `
      <details class="detail-accordion" ${expandOpen ? "open" : ""}>
        <summary>🍽️ ${escapeHtml(item.restaurantsLabel || "추천 식당 후보")} (${item.restaurants.length}곳 · 지도 이동)</summary>
        <div class="detail-accordion-body">${restCardsHtml}</div>
      </details>
    ` : "";

    const existingLinks = item.links || [];
    const autoMapLinks = getPlaceMapLinks(item).filter(
      ml => !existingLinks.some(el => el.url === ml.url)
    );
    const allLinks = [...autoMapLinks.map(l => ({ ...l, isMap: true })), ...existingLinks];

    const linksHtml = allLinks.length ? `
      <div class="action-links">
        ${allLinks.map(l => `
          <a class="${l.isMap ? "map-pill-link" : "cta-link"}" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${l.isMap ? "📍 " : ""}${escapeHtml(l.label)} ↗</a>
        `).join("")}
      </div>
    ` : "";

    const alertsHtml = item.alerts && item.alerts.length ? item.alerts.map(a => `
      <div class="callout callout-alert">
        <span class="callout-label">주의</span>${linkifyPhones(a)}
      </div>
    `).join("") : "";

    const planBHtml = item.planB ? `
      <div class="callout callout-planb">
        <span class="callout-label">Plan B</span>${linkifyPhones(item.planB)}
      </div>
    ` : "";

    const tipsNeedFold = item.tips && (item.tips.length >= 2 || (item.tips[0] && item.tips[0].length > 90));
    const tipsHtml = item.tips && item.tips.length ? (
      tipsNeedFold ? `
        <details class="detail-accordion" ${expandOpen ? "open" : ""}>
          <summary>💡 상세 팁 · 볼거리 (${item.tips.length})</summary>
          <div class="detail-accordion-body">
            <ul class="tips-list" style="margin-top:0;">
              ${item.tips.map(t => `<li>${linkifyPhones(t)}</li>`).join("")}
            </ul>
          </div>
        </details>
      ` : `
        <ul class="tips-list">
          ${item.tips.map(t => `<li>${linkifyPhones(t)}</li>`).join("")}
        </ul>
      `
    ) : "";

    const spotPhotos = getSpotPhotos(item);
    const photosHtml = spotPhotos.length ? `
      <div class="spot-photos ${spotPhotos.length === 1 ? "single" : ""}">
        ${spotPhotos.map(p => `
          <figure class="spot-photo-card" data-photo-url="${escapeHtml(p.url)}" data-photo-caption="${escapeHtml(p.caption)}" data-photo-map="${escapeHtml(p.mapUrl || "")}" tabindex="0" role="button" title="${escapeHtml(p.caption)} 크게 보기">
            <img src="${escapeHtml(p.url)}" alt="${escapeHtml(p.caption)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('.spot-photo-card').style.display='none'" />
            <figcaption>${escapeHtml(p.caption)}</figcaption>
          </figure>
        `).join("")}
      </div>
    ` : "";

    const statusCls = liveStatus ? `row-status-${liveStatus.kind}` : "";
    const statusBadgeHtml = liveStatus
      ? `<span class="live-badge live-${liveStatus.kind}">${escapeHtml(liveStatus.label)}</span>`
      : "";

    return `
      <article class="schedule-row ${statusCls}" ${rowId ? `id="${rowId}"` : ""}>
        <div class="row-left">
          <div>
            ${dayTagLabel ? `<div class="row-day-tag">${escapeHtml(dayTagLabel)}</div>` : ""}
            <div class="row-time mono-num">${escapeHtml(item.time)}</div>
            ${statusBadgeHtml}
          </div>
          <span class="row-cat cat-${escapeHtml(item.category)}">
            <span class="cat-dot" aria-hidden="true"></span>
            ${escapeHtml(item.category)}
          </span>
        </div>

        <div class="row-body">
          <h3 class="row-title">${escapeHtml(item.title)}</h3>
          ${photosHtml}
          ${item.transit ? `<p class="row-transit">${linkifyPhones(item.transit)}</p>` : ""}
          ${item.cost && item.cost !== "-" ? `
            <div class="tag-row">
              <span class="info-tag">💴 ${linkifyPhones(item.cost)}</span>
            </div>
          ` : ""}
          ${alertsHtml}
          ${planBHtml}
          ${tipsHtml}
          ${linksHtml}
          ${restHtml}
        </div>
      </article>
    `;
  }

  function renderDayView(day) {
    const categories = ["전체", ...new Set(day.items.map(i => i.category))];
    const filtered = state.categoryFilter === "전체"
      ? day.items
      : day.items.filter(i => i.category === state.categoryFilter);

    const stayMapUrl = getStayMapUrl(day.stay);
    const stayHtml = stayMapUrl
      ? `<a class="day-strip-stay day-stay-link" href="${escapeHtml(stayMapUrl)}" target="_blank" rel="noopener noreferrer">🏨 ${escapeHtml(day.stay)} · 지도 ↗</a>`
      : `<span class="day-strip-stay">🏨 ${escapeHtml(day.stay)}</span>`;

    const allExpanded = shouldExpandDetails(false);
    const liveInfo = getDayTimelineStatus(day);
    const focusItem = liveInfo.focusIndex >= 0 ? day.items[liveInfo.focusIndex] : null;
    const focusStatus = liveInfo.focusIndex >= 0 ? liveInfo.statuses[liveInfo.focusIndex] : null;

    const liveBannerHtml = liveInfo.isToday && focusItem && focusStatus ? `
      <div class="live-today-bar">
        <div class="live-today-text">
          <span class="live-badge live-${focusStatus.kind}">${escapeHtml(focusStatus.label)}</span>
          <strong>${escapeHtml(focusItem.time)} · ${escapeHtml(focusItem.title)}</strong>
        </div>
        <button type="button" class="copy-btn" id="jumpLiveItem">바로 이동 ↓</button>
      </div>
    ` : "";

    return `
      <div class="day-strip">
        <h2 class="day-strip-title">DAY ${day.dayNumber} · ${escapeHtml(day.fullTitle)}</h2>
        ${stayHtml}
      </div>

      ${renderWeatherStrip(day)}
      ${liveBannerHtml}

      <div class="filter-bar-wrap">
        <div class="filter-bar" role="group" aria-label="카테고리 필터">
          ${categories.map(cat => `
            <button type="button" class="filter-chip ${state.categoryFilter === cat ? "active" : ""}" data-cat="${cat}">
              ${cat}
            </button>
          `).join("")}
        </div>
        <button type="button" id="toggleAllDetails" class="accordion-toggle-all">
          ${allExpanded ? "상세 모두 접기 ▴" : "상세 모두 펼치기 ▾"}
        </button>
      </div>

      <div class="schedule-list">
        ${filtered.map(item => {
          const origIdx = day.items.indexOf(item);
          const st = liveInfo.isToday ? liveInfo.statuses[origIdx] : null;
          const rid = origIdx === liveInfo.focusIndex ? "liveFocusCard" : "";
          return renderScheduleRow(item, "", false, st, rid);
        }).join("")}
      </div>
    `;
  }

  function renderReservationsView() {
    const totalJPY = DATA.costs.confirmedTotal;
    const perPersonJPY = Math.round(totalJPY / DATA.meta.travelerCount);

    const resCards = DATA.reservations.map(r => {
      const resLinks = [...(r.links || [])];
      if (r.title && r.title.includes("오니야마") && !resLinks.some(l => l.url === ONIYAMA_MAP_URL)) {
        resLinks.unshift({ label: "구글 지도", url: ONIYAMA_MAP_URL });
      }
      return `
      <article class="res-card">
        <div class="res-card-top">
          <span class="res-type">${escapeHtml(r.type)}</span>
          <span class="res-pax">${escapeHtml(r.pax)}</span>
        </div>
        <h3 class="res-title">${escapeHtml(r.title)}</h3>
        <div class="res-datetime mono-num">📅 ${escapeHtml(r.datetime)}</div>

        <div class="res-code-row">
          <div>
            <small style="color:var(--text-muted);display:block;font-size:0.71rem;font-weight:700;">${escapeHtml(r.codeLabel || "예약번호 / 편명")}</small>
            <span class="res-code">${escapeHtml(r.code)}</span>
          </div>
          <button type="button" class="copy-btn" data-copy="${escapeHtml(r.code)}" data-label="예약번호">복사</button>
        </div>

        <div class="res-status ${r.urgentDeadline ? "urgent" : ""}">
          ${escapeHtml(r.paymentStatus)}
        </div>

        ${r.address ? `
          <div class="res-info-line">
            <span>📍 ${escapeHtml(r.address)}</span>
            <button type="button" class="copy-btn" data-copy="${escapeHtml(r.address)}" data-label="주소">주소 복사</button>
          </div>
        ` : ""}

        ${r.phone ? `
          <div class="res-info-line">
            <span>📞 ${linkifyPhones(r.phone)}</span>
          </div>
        ` : ""}

        ${r.notes && r.notes.length ? `
          <ul class="tips-list" style="margin-top:2px;">
            ${r.notes.map(n => `<li>${linkifyPhones(n)}</li>`).join("")}
          </ul>
        ` : ""}

        ${resLinks.length ? `
          <div class="action-links" style="margin-top:4px;">
            ${resLinks.map(l => `
              <a class="cta-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${l.label.includes("지도") ? "📍 " : ""}${escapeHtml(l.label)} ↗</a>
            `).join("")}
          </div>
        ` : ""}
      </article>
    `;
    }).join("");

    return `
      <h2 class="section-title">확정 예약 요약 <span class="info-tag">성인 3명 기준</span></h2>
      <div class="res-grid">${resCards}</div>

      <h2 class="section-title">확정 비용 요약 &amp; 1/N 환산</h2>
      <div class="budget-panel">
        <div class="fx-bar">
          <label class="fx-input-group">
            <span>적용 환율: ¥1 =</span>
            <input id="fxRateInput" type="number" step="0.1" min="1" max="50" value="${state.fxRate}" />
            <span>원</span>
          </label>
          <div class="fx-summary">
            <span>팀 합계: <strong class="mono-num">${formatJPY(totalJPY)}</strong> (<span id="fxTotalKRW" class="mono-num">${formatKRW(totalJPY)}</span>)</span>
            <span>1인 (÷3): <strong class="mono-num">${formatJPY(perPersonJPY)}</strong> (<span id="fxPerPersonKRW" class="mono-num">${formatKRW(perPersonJPY)}</span>)</span>
          </div>
        </div>

        <div class="table-wrap">
          <table class="cost-table">
            <thead>
              <tr>
                <th>구분</th>
                <th>항목</th>
                <th class="num">단가</th>
                <th class="num">수량</th>
                <th class="num">금액 (JPY)</th>
                <th class="num">원화 환산</th>
                <th>비고</th>
              </tr>
            </thead>
            <tbody>
              ${DATA.costs.confirmed.map(c => `
                <tr>
                  <td>${escapeHtml(c.category)}</td>
                  <td><strong>${escapeHtml(c.item)}</strong></td>
                  <td class="num">${formatJPY(c.unitPrice)}</td>
                  <td class="num">${c.qty}</td>
                  <td class="num">${formatJPY(c.total)}</td>
                  <td class="num fx-cell" data-jpy="${c.total}">${formatKRW(c.total)}</td>
                  <td style="color:var(--text-muted);font-size:0.8rem;">${escapeHtml(c.note)}</td>
                </tr>
              `).join("")}
              <tr class="total-row">
                <td colspan="4">확정 비용 합계 (${escapeHtml(DATA.costs.confirmedNote)})</td>
                <td class="num">${formatJPY(totalJPY)}</td>
                <td class="num fx-cell" data-jpy="${totalJPY}">${formatKRW(totalJPY)}</td>
                <td>1인 ${formatJPY(perPersonJPY)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <h3 class="section-title" style="font-size:1rem;margin-top:22px;">참고 비용 (미확정 · 정가 기준, 합계 제외)</h3>
      <div class="budget-panel">
        <div class="table-wrap">
          <table class="cost-table">
            <thead>
              <tr>
                <th>구분</th>
                <th>항목</th>
                <th class="num">단가</th>
                <th class="num">수량</th>
                <th class="num">예상 금액</th>
                <th class="num">원화 환산</th>
                <th>비고</th>
              </tr>
            </thead>
            <tbody>
              ${DATA.costs.reference.map(c => `
                <tr>
                  <td>${escapeHtml(c.category)}</td>
                  <td>${escapeHtml(c.item)}</td>
                  <td class="num">${formatJPY(c.unitPrice)}</td>
                  <td class="num">${c.qty}</td>
                  <td class="num">${formatJPY(c.total)}</td>
                  <td class="num fx-cell" data-jpy="${c.total}">${formatKRW(c.total)}</td>
                  <td style="color:var(--text-muted);font-size:0.8rem;">${escapeHtml(c.note)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderChecklistView() {
    const total = DATA.checklist.length;
    const done = DATA.checklist.filter(i => state.checks[i.id]).length;
    const pct = Math.round((done / total) * 100);

    const filters = ["전체", "미완료", "완료", "마감 주의"];
    const items = DATA.checklist.filter(i => {
      if (state.checklistFilter === "미완료") return !state.checks[i.id];
      if (state.checklistFilter === "완료") return !!state.checks[i.id];
      if (state.checklistFilter === "마감 주의") return !!i.urgent;
      return true;
    });

    return `
      <div class="checklist-header-card">
        <div class="progress-row">
          <div>
            <strong style="font-size:1.05rem;">출발 전 체크리스트</strong>
            <span class="mono-num" style="color:var(--text-muted);font-size:0.84rem;margin-left:8px;">${done} / ${total}건 완료 (${pct}%)</span>
          </div>
          ${done > 0 ? `<button type="button" id="resetChecks" class="copy-btn">초기화</button>` : ""}
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <div class="filter-bar">
        ${filters.map(f => `
          <button type="button" class="filter-chip ${state.checklistFilter === f ? "active" : ""}" data-chk-filter="${f}">
            ${f}
          </button>
        `).join("")}
      </div>

      <div class="checklist-list">
        ${items.length ? items.map(item => {
          const isDone = !!state.checks[item.id];
          return `
            <div class="chk-card ${isDone ? "done" : ""}">
              <input type="checkbox" class="chk-box" id="${item.id}" data-chk="${item.id}" ${isDone ? "checked" : ""} />
              <div class="chk-body">
                <div class="chk-badges">
                  <span class="chk-cat">${escapeHtml(item.category)}</span>
                  <span class="chk-target">${escapeHtml(item.target)}</span>
                  <span class="chk-deadline ${item.urgent ? "urgent" : ""}">⏰ ${escapeHtml(item.deadline)}</span>
                </div>
                <label class="chk-title" for="${item.id}">${escapeHtml(item.task)}</label>
                <p class="chk-note">${linkifyPhones(item.note)}</p>
                ${item.links && item.links.length ? `
                  <div class="action-links" style="margin-top:8px;">
                    ${item.links.map(l => `
                      <a class="cta-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>
                    `).join("")}
                  </div>
                ` : ""}
              </div>
            </div>
          `;
        }).join("") : `<div class="empty-state">해당 조건의 체크리스트 항목이 없습니다.</div>`}
      </div>
    `;
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matches = [];

    DATA.days.forEach(day => {
      day.items.forEach(item => {
        const blob = JSON.stringify(item).toLowerCase();
        if (blob.includes(q)) {
          matches.push({ day, item });
        }
      });
    });

    return `
      <div class="search-banner">
        <span><strong>"${escapeHtml(query)}"</strong> 검색 결과: <strong>${matches.length}건</strong></span>
        <button type="button" class="copy-btn" id="exitSearchBtn">검색 닫기</button>
      </div>
      ${matches.length ? `
        <div class="schedule-list">
          ${matches.map(m => renderScheduleRow(m.item, `${m.day.shortLabel} ${m.day.date}`, true)).join("")}
        </div>
      ` : `
        <div class="empty-state">일치하는 일정이나 식당을 찾지 못했습니다.</div>
      `}
    `;
  }

  function bindContentEvents() {
    const main = document.getElementById("mainContent");

    const jumpLiveBtn = document.getElementById("jumpLiveItem");
    if (jumpLiveBtn) {
      jumpLiveBtn.addEventListener("click", () => {
        const el = document.getElementById("liveFocusCard");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    const toggleAllBtn = document.getElementById("toggleAllDetails");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        const next = !shouldExpandDetails(false);
        state.accordionsExpanded = next;
        render();
      });
    }

    main.querySelectorAll("[data-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.categoryFilter = btn.dataset.cat;
        render();
      });
    });

    main.querySelectorAll("[data-chk-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.checklistFilter = btn.dataset.chkFilter;
        render();
      });
    });

    main.querySelectorAll(".spot-photo-card[data-photo-url]").forEach(fig => {
      const open = () => openPhotoLightbox(fig.dataset.photoUrl, fig.dataset.photoCaption, fig.dataset.photoMap);
      fig.addEventListener("click", open);
      fig.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    main.querySelectorAll(".rest-card[data-map-url]").forEach(card => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const url = card.dataset.mapUrl;
        if (url) window.open(url, "_blank", "noopener,noreferrer");
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const url = card.dataset.mapUrl;
          if (url) window.open(url, "_blank", "noopener,noreferrer");
        }
      });
    });

    main.querySelectorAll("[data-copy]").forEach(btn => {
      btn.addEventListener("click", () => {
        copyText(btn.dataset.copy, btn.dataset.label || "텍스트");
      });
    });

    main.querySelectorAll("[data-chk]").forEach(box => {
      box.addEventListener("change", () => {
        state.checks[box.dataset.chk] = box.checked;
        localStorage.setItem(STORAGE_KEYS.checks, JSON.stringify(state.checks));
        updateChecklistSummary();
        render();
      });
    });

    const resetBtn = document.getElementById("resetChecks");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.checks = {};
        localStorage.setItem(STORAGE_KEYS.checks, JSON.stringify(state.checks));
        updateChecklistSummary();
        showToast("체크리스트를 초기화했습니다.");
        render();
      });
    }

    const fxInput = document.getElementById("fxRateInput");
    if (fxInput) {
      fxInput.addEventListener("input", () => {
        const val = parseFloat(fxInput.value);
        if (!isNaN(val) && val > 0) {
          state.fxRate = val;
          localStorage.setItem(STORAGE_KEYS.fxRate, String(val));
          const totalJPY = DATA.costs.confirmedTotal;
          const perPersonJPY = Math.round(totalJPY / DATA.meta.travelerCount);
          document.getElementById("fxTotalKRW").textContent = formatKRW(totalJPY);
          document.getElementById("fxPerPersonKRW").textContent = formatKRW(perPersonJPY);
          main.querySelectorAll(".fx-cell").forEach(cell => {
            cell.textContent = formatKRW(cell.dataset.jpy);
          });
        }
      });
    }

    const exitSearch = document.getElementById("exitSearchBtn");
    if (exitSearch) {
      exitSearch.addEventListener("click", () => {
        state.searchQuery = "";
        document.getElementById("globalSearch").value = "";
        document.getElementById("clearSearch").classList.add("hidden");
        render();
      });
    }
  }

  function render() {
    renderTabs();
    updateMobileBottomNav();
    const main = document.getElementById("mainContent");

    if (state.searchQuery.trim()) {
      main.innerHTML = renderSearchResults(state.searchQuery);
    } else if (state.activeTab === "reservations") {
      main.innerHTML = renderReservationsView();
    } else if (state.activeTab === "checklist") {
      main.innerHTML = renderChecklistView();
    } else {
      const day = DATA.days.find(d => d.id === state.activeTab) || DATA.days[0];
      main.innerHTML = renderDayView(day);
    }

    bindContentEvents();
  }

  function bootApp(decryptedData) {
    DATA = decryptedData;
    state.activeTab = loadActiveTab();

    const perPersonJPY = Math.round(DATA.costs.confirmedTotal / DATA.meta.travelerCount);
    document.title = `${DATA.meta.title} 4박 5일 가이드`;
    document.getElementById("heroTitle").textContent = DATA.meta.title;
    document.getElementById("heroSubtitle").textContent =
      `${DATA.meta.dateRange} · ${DATA.meta.travelers} · 확정 예산 ${formatJPY(DATA.costs.confirmedTotal)} (1인 ${formatJPY(perPersonJPY)})`;
    document.getElementById("footerTitle").textContent = `${DATA.meta.title} 4박 5일 포켓 가이드`;
    document.getElementById("sheetLink").href = DATA.meta.sheetUrl;

    document.getElementById("lockScreen").classList.add("hidden");
    document.getElementById("appShell").classList.remove("hidden");

    updateDDay();
    updateChecklistSummary();
    fetchKyushuWeather();

    if (!appInitialized) {
      appInitialized = true;

      const topbarContactsBtn = document.getElementById("topbarContactsBtn");
      if (topbarContactsBtn) {
        topbarContactsBtn.addEventListener("click", openContactsSheet);
      }

      document.getElementById("themeToggle").addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        localStorage.setItem(STORAGE_KEYS.theme, next);
      });

      document.getElementById("lockBtn").addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEYS.savedPass);
        sessionStorage.removeItem(STORAGE_KEYS.savedPass);
        DATA = null;
        document.title = "가족 여행 가이드 | 2026";
        document.getElementById("appShell").classList.add("hidden");
        document.getElementById("lockScreen").classList.remove("hidden");
        document.getElementById("passwordInput").value = "";
        document.getElementById("lockError").classList.add("hidden");
        document.getElementById("passwordInput").focus();
        showToast("일정이 잠겼습니다.");
      });

      const searchInput = document.getElementById("globalSearch");
      const clearBtn = document.getElementById("clearSearch");

      searchInput.addEventListener("input", () => {
        state.searchQuery = searchInput.value;
        clearBtn.classList.toggle("hidden", !state.searchQuery);
        render();
      });

      clearBtn.addEventListener("click", () => {
        state.searchQuery = "";
        searchInput.value = "";
        clearBtn.classList.add("hidden");
        render();
      });

      document.querySelectorAll("[data-jump]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.activeTab = btn.dataset.jump;
          if (state.activeTab.startsWith("day")) state.lastDayTab = state.activeTab;
          state.searchQuery = "";
          searchInput.value = "";
          clearBtn.classList.add("hidden");
          localStorage.setItem(STORAGE_KEYS.activeTab, state.activeTab);
          history.replaceState(null, "", `#${state.activeTab}`);
          render();
          document.querySelector(".tabs-bar").scrollIntoView({ behavior: "smooth" });
        });
      });

      document.querySelectorAll("[data-mob-nav]").forEach(btn => {
        btn.addEventListener("click", () => {
          const target = btn.dataset.mobNav;
          if (target === "contacts") {
            openContactsSheet();
            return;
          }
          state.activeTab = target === "itinerary" ? (state.lastDayTab || "day1") : target;
          state.searchQuery = "";
          searchInput.value = "";
          clearBtn.classList.add("hidden");
          localStorage.setItem(STORAGE_KEYS.activeTab, state.activeTab);
          history.replaceState(null, "", `#${state.activeTab}`);
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      const sheet = document.getElementById("contactsSheet");
      const closeSheetBtn = document.getElementById("closeContactsSheet");
      if (closeSheetBtn) closeSheetBtn.addEventListener("click", closeContactsSheet);
      if (sheet) {
        sheet.addEventListener("click", (e) => {
          if (e.target === sheet) closeContactsSheet();
        });
      }
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeContactsSheet();
      });
    }

    render();
  }

  function initOfflinePWA() {
    const banner = document.getElementById("offlineBanner");
    const readyBadge = document.getElementById("offlineReadyBadge");

    const syncOnlineStatus = () => {
      if (!banner) return;
      banner.classList.toggle("hidden", navigator.onLine);
    };

    window.addEventListener("online", () => {
      syncOnlineStatus();
      showToast("인터넷에 다시 연결되었습니다.");
    });
    window.addEventListener("offline", () => {
      syncOnlineStatus();
      showToast("오프라인 모드: 저장된 일정으로 계속 볼 수 있습니다.");
    });
    syncOnlineStatus();

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").then(() => {
        return navigator.serviceWorker.ready;
      }).then(() => {
        if (readyBadge) readyBadge.classList.remove("hidden");
      }).catch(() => {
        // Ignore registration errors on non-HTTPS local file previews
      });
    }
  }

  async function initGate() {
    initTheme();
    initOfflinePWA();

    const form = document.getElementById("unlockForm");
    const input = document.getElementById("passwordInput");
    const btn = document.getElementById("unlockBtn");
    const remember = document.getElementById("rememberPass");
    const errEl = document.getElementById("lockError");
    const card = document.getElementById("lockCard");

    async function tryUnlock(pw, silent = false) {
      btn.disabled = true;
      btn.textContent = "확인 중...";
      errEl.classList.add("hidden");

      try {
        const decrypted = await decryptTripData(pw);
        if (!silent) {
          if (remember.checked) {
            localStorage.setItem(STORAGE_KEYS.savedPass, pw);
          } else {
            sessionStorage.setItem(STORAGE_KEYS.savedPass, pw);
            localStorage.removeItem(STORAGE_KEYS.savedPass);
          }
        }
        bootApp(decrypted);
      } catch (e) {
        if (silent) {
          localStorage.removeItem(STORAGE_KEYS.savedPass);
          sessionStorage.removeItem(STORAGE_KEYS.savedPass);
        } else {
          errEl.textContent = e.message === "INVALID_PASSWORD"
            ? "비밀번호가 올바르지 않습니다. 다시 확인해 주세요."
            : "복호화 중 오류가 발생했습니다. HTTPS 환경에서 열어주세요.";
          errEl.classList.remove("hidden");
          card.classList.remove("shake");
          void card.offsetWidth;
          card.classList.add("shake");
          input.select();
        }
      } finally {
        btn.disabled = false;
        btn.textContent = "열기";
      }
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const pw = input.value.trim();
      if (!pw) return;
      tryUnlock(pw, false);
    });

    const saved = localStorage.getItem(STORAGE_KEYS.savedPass) || sessionStorage.getItem(STORAGE_KEYS.savedPass);
    if (saved) {
      await tryUnlock(saved, true);
    }
  }

  document.addEventListener("DOMContentLoaded", initGate);
})();
