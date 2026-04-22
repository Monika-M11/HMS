// export const Colors = {
//   light: {
//     primary: "#5BC0DE",
//     primaryLight: "#CFECF3",
//     primaryDark: "#2A9DB5",
//     //#74c8e2

//     secondary: "#F6FFDC",
//     success: "#DAF9DE",
//     accent: "#F9B2D7",

//     background: "#FFFFFF",
//     card: "#F6FFDC",

//     textPrimary: "#1A1A1A",
//     textSecondary: "#6B7280",

//     border: "#E5E7EB",
//     error: "#FF6B6B",
//   },
// };

export const Colors = {
  light: {
    // ── Gradient (unchanged)
    gradientStart: "#5BC0DE",  // sky blue
    gradientEnd: "#F9A8D4",    // soft pink

    // ── Primary: deep teal — darkened from the blue gradient end
    // high contrast on both gradient bg and white screens
    primary: "#0E7FAB",        // deep sky teal — buttons, active icons, links
    primaryLight: "#D6F0F7",   // pale ice blue — chip/tag backgrounds
    primaryDark: "#095E80",    // dark ocean — pressed state, bold headings

    // ── Secondary: deep rose — darkened from the pink gradient end
    secondary: "#F9A8D4",      // matches gradient pink — soft backgrounds
    secondaryDark: "#C7547A",  // deep rose — secondary buttons, badges

    // ── Accent: a mid-point between teal & pink = soft violet
    accent: "#A78BFA",         // muted violet — FAB, notification dots, highlights

    // ── Semantic
    success: "#D1FAE5",
    successDark: "#059669",
    error: "#FFE4E6",
    errorDark: "#E11D48",
    warning: "#FEF3C7",
    warningDark: "#D97706",

    // ── Surfaces
    background: "#FFFFFF",
    card: "#F0FAFD",           // ice tint — echoes the blue gradient start
    border: "#CCE9F2",         // soft teal border
    borderFocus: "#0E7FAB",    // matches primary

    // ── Text
    textPrimary: "#0C2D3A",    // very dark teal — feels native to the palette
    textSecondary: "#6B7280",
    textInverse: "#FFFFFF",
    textMuted: "#9CA3AF",
  },
};

/*
  USAGE GUIDE
  ───────────────────────────────────────────────────────
  Primary buttons      → primary bg   + textInverse
  Secondary buttons    → primaryLight bg + primaryDark text
  Ghost/outline btns   → transparent  + primary border + primary text
  Input focus border   → borderFocus
  Active icons / links → primary
  Card backgrounds     → card  (on white screens) or overlay (on gradient)
  Error states         → errorDark text + error bg tint
  Success states       → successDark text + success bg tint
  Accent dot / badge   → accent
  ───────────────────────────────────────────────────────
*/