/* ==========================================================================
   ARCHITECTURE LAYER VISUALS
   Inline SVG iconography and miniature scenes for the 4-tier system stack.
   Decorative only: every scene is paired with real copy and ARIA labels.
   ========================================================================== */
(function () {
  const ICONS = {
    "04": `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="3" y="4" width="18" height="16" rx="2.5"/>
        <path d="M3 8.3h18"/>
        <path d="M6.4 6.2h.01M8.8 6.2h.01"/>
        <path d="M7.2 16.2v-3.1M10.8 16.2v-5.6M14.4 16.2v-2.2M18 16.2v-6.1"/>
      </svg>`,
    "03": `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <ellipse cx="8.2" cy="5.4" rx="4.8" ry="2.1"/>
        <path d="M3.4 5.4v11.2c0 1.2 2.1 2.1 4.8 2.1s4.8-.9 4.8-2.1V5.4"/>
        <path d="M3.4 11c0 1.2 2.1 2.1 4.8 2.1s4.8-.9 4.8-2.1"/>
        <rect x="14.4" y="4" width="6.8" height="6.8" rx="1.5"/>
        <rect x="14.4" y="13.2" width="6.8" height="6.8" rx="1.5"/>
      </svg>`,
    "02": `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="2.5" y="4" width="9.8" height="6.2" rx="1.8"/>
        <rect x="2.5" y="13.8" width="9.8" height="6.2" rx="1.8"/>
        <path d="M5.4 7.1h.01M8 7.1h1.8M5.4 16.9h.01M8 16.9h1.8"/>
        <path d="M18.2 3.6l3.7 1.4v4.1c0 2.7-1.5 4.6-3.7 5.6-2.2-1-3.7-2.9-3.7-5.6V5l3.7-1.4z"/>
        <path d="M16.7 9l1.1 1.1 2-2.2"/>
      </svg>`,
    "01": `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
        <rect x="8.1" y="10.9" width="8.2" height="3" rx="1"/>
        <rect x="8.1" y="14.7" width="8.2" height="3" rx="1"/>
        <path d="M10.2 12.4h.01M12.2 12.4h1.8M10.2 16.2h.01M12.2 16.2h1.8"/>
      </svg>`
  };

  const SCENES = {
    /* 04 — Application & ERP: app window, invoice/PDF card, code badge, API pills */
    "04": `
      <svg class="av-svg" viewBox="0 0 180 126" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        <path d="M8 38C24 12 66 6 112 14" class="av-stroke-soft av-dash"/>
        <circle cx="168" cy="30" r="2" class="av-fill-strong" opacity=".45"/>
        <path d="M170 108v8M166 112h8" class="av-stroke-soft"/>

        <rect x="12" y="20" width="106" height="80" rx="9" class="av-surface"/>
        <path d="M12 33h106" class="av-ink"/>
        <circle cx="21" cy="26.5" r="1.8" class="av-fill-strong"/>
        <circle cx="27" cy="26.5" r="1.8" class="av-ink-fill"/>
        <circle cx="33" cy="26.5" r="1.8" class="av-ink-fill"/>
        <rect x="57" y="22.5" width="48" height="8" rx="4" class="av-fill-soft"/>

        <rect x="19" y="40" width="17" height="53" rx="4" class="av-fill-soft"/>
        <rect x="23.5" y="46" width="8" height="3" rx="1.5" class="av-fill-strong"/>
        <rect x="23.5" y="53.5" width="8" height="3" rx="1.5" class="av-ink-fill-soft"/>
        <rect x="23.5" y="61" width="8" height="3" rx="1.5" class="av-ink-fill-soft"/>
        <rect x="23.5" y="68.5" width="8" height="3" rx="1.5" class="av-ink-fill-soft"/>

        <rect x="44" y="41" width="28" height="4" rx="2" class="av-ink-fill"/>
        <rect x="44" y="49" width="16" height="3" rx="1.5" class="av-ink-fill-soft"/>
        <rect x="44" y="72" width="5.5" height="15" rx="2.2" class="av-fill-soft"/>
        <rect x="52" y="65" width="5.5" height="22" rx="2.2" class="av-fill-strong"/>
        <rect x="60" y="75" width="5.5" height="12" rx="2.2" class="av-fill-soft"/>
        <rect x="68" y="60" width="5.5" height="27" rx="2.2" class="av-fill-strong"/>
        <path d="M43 88h33" class="av-ink"/>

        <rect x="79" y="59" width="32" height="12" rx="4" class="av-fill-soft"/>
        <path d="M83.5 65l1.7 1.7 3.1-3.4" class="av-stroke"/>
        <rect x="92" y="63.5" width="14" height="3" rx="1.5" class="av-ink-fill"/>
        <rect x="79" y="74.5" width="32" height="12" rx="4" class="av-fill-soft"/>
        <circle cx="85" cy="80.5" r="2" class="av-fill-strong"/>
        <rect x="92" y="79" width="12" height="3" rx="1.5" class="av-ink-fill"/>

        <g class="av-float-card">
          <rect x="112" y="47" width="49" height="61" rx="9" class="av-surface"/>
          <rect x="118" y="55" width="15" height="4" rx="2" class="av-fill-strong"/>
          <text x="155" y="59" text-anchor="end" class="av-text-accent">PDF</text>
          <rect x="118" y="65" width="35" height="3" rx="1.5" class="av-ink-fill"/>
          <rect x="118" y="71" width="26" height="3" rx="1.5" class="av-ink-fill-soft"/>
          <rect x="118" y="77" width="31" height="3" rx="1.5" class="av-ink-fill-soft"/>
          <rect x="118" y="83" width="21" height="3" rx="1.5" class="av-ink-fill-soft"/>
          <circle cx="147" cy="94" r="8" class="av-fill-soft"/>
          <path d="M143.5 94l2.3 2.3 4.2-4.6" class="av-stroke"/>
        </g>

        <rect x="132" y="16" width="33" height="19" rx="6" class="av-surface"/>
        <text x="148.5" y="28.8" text-anchor="middle" class="av-text-accent av-text-lg">&lt;/&gt;</text>
        <path d="M132 28c-7 1-11 0-14-3" class="av-stroke-soft av-dash"/>

        <rect x="14" y="106" width="35" height="14" rx="7" class="av-surface"/>
        <circle cx="21" cy="113" r="2" class="av-fill-strong"/>
        <text x="26" y="115.4" class="av-text">ERP</text>
        <rect x="53" y="106" width="35" height="14" rx="7" class="av-surface"/>
        <circle cx="60" cy="113" r="2" class="av-fill-strong"/>
        <text x="65" y="115.4" class="av-text">API</text>
      </svg>`,

    /* 03 — Data & Containers: PostgreSQL, Docker containers, MinIO bucket, Redis cache */
    "03": `
      <svg class="av-svg" viewBox="0 0 180 126" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        <path d="M6 18c22 8 34 8 54 2" class="av-stroke-soft av-dash"/>
        <path d="M166 10v8M162 14h8" class="av-stroke-soft"/>

        <path d="M15 36v50c0 4 8 7.2 18 7.2s18-3.2 18-7.2V36Z" class="av-surface"/>
        <ellipse cx="33" cy="36" rx="18" ry="6.4" class="av-soft-stroke"/>
        <path d="M15 52.5c0 4 8 7.2 18 7.2s18-3.2 18-7.2M15 69c0 4 8 7.2 18 7.2s18-3.2 18-7.2" class="av-stroke"/>
        <text x="33" y="101" text-anchor="middle" class="av-text">POSTGRES</text>

        <path d="M51 61h10" class="av-stroke-soft av-dash"/>
        <path d="M59 58l3 3-3 3" class="av-stroke"/>

        <rect x="88" y="10" width="20" height="15" rx="4" class="av-surface"/>
        <path d="M94 13.5v8M98.5 13.5v8M103 13.5v8" class="av-ink"/>
        <path d="M98 25v11" class="av-stroke-soft av-dash"/>
        <path d="M95.5 33.5l2.5 3 2.5-3" class="av-stroke-soft"/>

        <rect x="68" y="40" width="27" height="21" rx="4.5" class="av-soft-stroke"/>
        <path d="M76 45v11M81.5 45v11M87 45v11" class="av-ink"/>
        <rect x="99" y="40" width="27" height="21" rx="4.5" class="av-soft-stroke"/>
        <path d="M107 45v11M112.5 45v11M118 45v11" class="av-ink"/>
        <rect x="68" y="65" width="27" height="21" rx="4.5" class="av-soft-stroke"/>
        <path d="M76 70v11M81.5 70v11M87 70v11" class="av-ink"/>
        <rect x="99" y="65" width="27" height="21" rx="4.5" class="av-soft-stroke"/>
        <path d="M107 70v11M112.5 70v11M118 70v11" class="av-ink"/>
        <text x="97" y="101" text-anchor="middle" class="av-text">DOCKER</text>

        <path d="M130 61h7" class="av-stroke-soft av-dash"/>
        <path d="M135 58l3 3-3 3" class="av-stroke"/>

        <path d="M142 42C142 23 168 23 168 42" class="av-ink"/>
        <path d="M140 42l5.2 40c.5 3.2 4.2 5.4 9.8 5.4s9.3-2.2 9.8-5.4L170 42Z" class="av-surface"/>
        <ellipse cx="155" cy="42" rx="15" ry="5" class="av-soft-stroke"/>
        <text x="155" y="69" text-anchor="middle" class="av-text-accent av-text-lg">S3</text>
        <text x="155" y="101" text-anchor="middle" class="av-text">MINIO</text>

        <rect x="79" y="109" width="46" height="14" rx="7" class="av-surface"/>
        <path d="M89.5 111.6l-3.2 4.8h3l-1 3.9 4.4-5.4h-3l1-3.3z" class="av-fill-strong"/>
        <text x="96" y="118.4" class="av-text">REDIS</text>
      </svg>`,

    /* 02 — Server & Network: globe, NGINX rack, TLS shield */
    "02": `
      <svg class="av-svg" viewBox="0 0 180 126" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        <circle cx="90" cy="62" r="52" class="av-stroke-soft av-dash" opacity=".45"/>
        <circle cx="16" cy="22" r="3" class="av-surface"/>
        <path d="M18.5 24.5l5 12" class="av-stroke-soft av-dash"/>
        <path d="M162 104v8M158 108h8" class="av-stroke-soft"/>

        <circle cx="34" cy="60" r="23" class="av-soft-stroke"/>
        <ellipse cx="34" cy="60" rx="9.5" ry="23" class="av-stroke-soft"/>
        <path d="M12 53c13 5 31 5 44 0M12 67c13-5 31-5 44 0" class="av-stroke-soft"/>
        <circle cx="22" cy="44" r="2.4" class="av-fill-strong"/>
        <circle cx="46" cy="74" r="2.4" class="av-fill-strong"/>
        <text x="34" y="101" text-anchor="middle" class="av-text">NET</text>

        <path d="M58 60h8" class="av-stroke-soft av-dash"/>
        <path d="M64 57l3.5 3-3.5 3" class="av-stroke"/>

        <rect x="67" y="10" width="46" height="17" rx="8.5" class="av-surface"/>
        <text x="90" y="21.8" text-anchor="middle" class="av-text-accent">NGINX</text>
        <path d="M90 27v9" class="av-stroke-soft av-dash"/>

        <rect x="72" y="36" width="36" height="68" rx="8" class="av-surface"/>
        <rect x="77" y="43" width="26" height="14" rx="3.5" class="av-soft-stroke"/>
        <circle cx="81.8" cy="50" r="1.5" class="av-fill-strong"/>
        <path d="M87 50h11" class="av-ink"/>
        <rect x="77" y="60.5" width="26" height="14" rx="3.5" class="av-soft-stroke"/>
        <circle cx="81.8" cy="67.5" r="1.5" class="av-dot"/>
        <path d="M87 67.5h11" class="av-ink"/>
        <rect x="77" y="78" width="26" height="14" rx="3.5" class="av-soft-stroke"/>
        <circle cx="81.8" cy="85" r="1.5" class="av-fill-strong"/>
        <path d="M87 85h11" class="av-ink"/>
        <text x="90" y="116" text-anchor="middle" class="av-text">UBUNTU</text>

        <path d="M109 60h13" class="av-stroke-soft av-dash"/>
        <path d="M118 57l3.5 3-3.5 3" class="av-stroke"/>
        <text x="116.5" y="54" text-anchor="middle" class="av-text-accent av-text-sm">443</text>

        <path d="M146 34l19 7.5v15c0 12-7.8 21-19 25.5-11.2-4.5-19-13.5-19-25.5v-15L146 34z" class="av-soft-stroke"/>
        <rect x="137" y="56" width="18" height="14" rx="3.5" class="av-surface"/>
        <path d="M140.5 56v-4.2a5.5 5.5 0 0 1 11 0V56" class="av-stroke"/>
        <circle cx="146" cy="61.5" r="1.7" class="av-fill-strong"/>
        <path d="M146 62.5v3.6" class="av-stroke"/>
        <text x="146" y="101" text-anchor="middle" class="av-text">TLS 1.3</text>
      </svg>`,

    /* 01 — Infrastructure: cloud with KVM/LXC nodes above two Proxmox racks */
    "01": `
      <svg class="av-svg" viewBox="0 0 180 126" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        <path d="M6 16c12-6 22-6 34-2" class="av-stroke-soft av-dash"/>
        <path d="M158 14v8M154 18h8" class="av-stroke-soft"/>

        <g transform="translate(39.6 -18) scale(4.2)">
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" class="av-soft-stroke" vector-effect="non-scaling-stroke"/>
        </g>
        <rect x="65" y="42" width="24" height="14" rx="4" class="av-surface"/>
        <text x="77" y="51.7" text-anchor="middle" class="av-text-accent">KVM</text>
        <rect x="101" y="41" width="24" height="14" rx="4" class="av-surface"/>
        <text x="113" y="50.7" text-anchor="middle" class="av-text-accent">LXC</text>

        <path d="M90 62v15M54 77h72M54 77v5M126 77v5" class="av-stroke-soft"/>
        <path d="M51 79l3 3.5 3-3.5M123 79l3 3.5 3-3.5" class="av-stroke"/>
        <circle cx="90" cy="77" r="7.5" class="av-surface"/>
        <path d="M86.5 77l2.4 2.4 4.5-4.8" class="av-stroke"/>

        <rect x="26" y="82" width="56" height="32" rx="6" class="av-surface"/>
        <rect x="31" y="86" width="46" height="7.2" rx="2" class="av-soft-stroke"/>
        <circle cx="35.2" cy="89.6" r="1.2" class="av-fill-strong"/>
        <path d="M40 89.6h33" class="av-ink"/>
        <rect x="31" y="94.4" width="46" height="7.2" rx="2" class="av-soft-stroke"/>
        <circle cx="35.2" cy="98" r="1.2" class="av-fill-strong"/>
        <path d="M40 98h33" class="av-ink"/>
        <rect x="31" y="102.8" width="46" height="7.2" rx="2" class="av-soft-stroke"/>
        <circle cx="35.2" cy="106.4" r="1.2" class="av-fill-strong"/>
        <path d="M40 106.4h33" class="av-ink"/>

        <rect x="98" y="82" width="56" height="32" rx="6" class="av-surface"/>
        <rect x="103" y="86" width="46" height="7.2" rx="2" class="av-soft-stroke"/>
        <circle cx="107.2" cy="89.6" r="1.2" class="av-fill-strong"/>
        <path d="M112 89.6h33" class="av-ink"/>
        <rect x="103" y="94.4" width="46" height="7.2" rx="2" class="av-soft-stroke"/>
        <circle cx="107.2" cy="98" r="1.2" class="av-fill-strong"/>
        <path d="M112 98h33" class="av-ink"/>
        <rect x="103" y="102.8" width="46" height="7.2" rx="2" class="av-soft-stroke"/>
        <circle cx="107.2" cy="106.4" r="1.2" class="av-fill-strong"/>
        <path d="M112 106.4h33" class="av-ink"/>

        <text x="54" y="122" text-anchor="middle" class="av-text">NODE 01</text>
        <text x="90" y="122" text-anchor="middle" class="av-text-accent">ZFS</text>
        <text x="126" y="122" text-anchor="middle" class="av-text">NODE 02</text>
      </svg>`
  };

  window.ARCH_VISUALS = {
    icon(key) {
      return ICONS[key] || "";
    },
    scene(key) {
      return SCENES[key] || "";
    }
  };
})();
