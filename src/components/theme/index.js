
import { createTheme } from "@mui/material/styles";

const colors = {
    // Brand
    amber: {
        50: "#FFF8E8",
        100: "#F9E9C5",
        200: "#F0D28D",
        300: "#E5BC69",
        400: "#D6A64B",
        500: "#C18F35",
        600: "#A87527",
        700: "#80551D",
        800: "#5C3D18",
    },

    silver: {
        main: "#C7CDD0",
        light: "#E5E7EB",
        dark: "#929BA0",
    },

    // Backgrounds
    background: {
        default: "#090B0A",
        sidebar: "#0D110F",
        paper: "#131815",
        elevated: "#1A211C",
        input: "#0D110F",
    },

    // Borders
    border: {
        default: "#29332D",
        hover: "#3A4940",
        active: "#6C572F",
    },

    // Text
    text: {
        primary: "#F5F5F5",
        secondary: "#B8C0BA",
        muted: "#7F8982",
        silver: "#E5E7EB",
    },

    // Semantic
    success: {
        main: "#22C55E",
        light: "#86EFAC",
        dark: "#15803D",
    },

    warning: {
        main: "#EAB308",
        light: "#FDE68A",
        dark: "#A16207",
    },

    error: {
        main: "#EF4444",
        light: "#FCA5A5",
        dark: "#B91C1C",
    },

    info: {
        main: "#3B82F6",
        light: "#93C5FD",
        dark: "#1D4ED8",
    },
};

const theme = createTheme({
    palette: {
        mode: "dark",

        primary: {
            main: colors.amber[400],
            light: colors.amber[300],
            dark: colors.amber[600],
            contrastText: "#17130B",
        },

        secondary: {
            main: colors.silver.main,
            light: colors.silver.light,
            dark: colors.silver.dark,
            contrastText: "#111613",
        },

        background: {
            default: colors.background.default,
            paper: colors.background.paper,
        },

        text: {
            primary: colors.text.primary,
            secondary: colors.text.secondary,
            disabled: colors.text.muted,
        },

        divider: colors.border.default,

        success: colors.success,
        warning: colors.warning,
        error: colors.error,
        info: colors.info,

        action: {
            active: colors.silver.light,
            hover: "rgba(229, 188, 105, 0.07)",
            selected: "rgba(214, 166, 75, 0.12)",
            disabled: "rgba(245, 245, 245, 0.30)",
            disabledBackground: "rgba(245, 245, 245, 0.06)",
            focus: "rgba(214, 166, 75, 0.18)",
        },
    },

    typography: {
        fontFamily: [
            "Inter",
            "Roboto",
            "Arial",
            "sans-serif",
        ].join(","),

        h1: {
            fontWeight: 700,
        },

        h2: {
            fontWeight: 700,
        },

        h3: {
            fontWeight: 650,
        },

        h4: {
            fontWeight: 650,
        },

        h5: {
            fontWeight: 600,
        },

        h6: {
            fontWeight: 600,
        },

        button: {
            fontWeight: 600,
            textTransform: "none",
        },
    },

    shape: {
        borderRadius: 10,
    },

    // Custom HopLink design tokens
    hoplink: {
        background: colors.background,
        surface: {
            default: colors.background.paper,
            elevated: colors.background.elevated,
            sidebar: colors.background.sidebar,
            input: colors.background.input,
        },

        border: colors.border,

        amber: colors.amber,
        silver: colors.silver,

        text: colors.text,

        // Chart colors
        chart: {
            primary: colors.amber[400],
            secondary: colors.silver.main,
            tertiary: "#829B8A",
            muted: "#46534B",
            grid: "#29332D",
        },

        // Subtle amber backgrounds
        highlight: {
            subtle: "rgba(214, 166, 75, 0.08)",
            default: "rgba(214, 166, 75, 0.12)",
            strong: "rgba(214, 166, 75, 0.18)",
        },
    },

    components: {
        // Buttons
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 9,
                    padding: "9px 16px",
                    fontWeight: 600,
                    boxShadow: "none",
                    transition: "background-color 150ms ease, border-color 150ms ease, color 150ms ease, transform 120ms ease",
                },

                containedPrimary: {
                    background: `linear-gradient(180deg, ${colors.amber[300]} 0%, ${colors.amber[400]} 100%)`,
                    color: "#17130B",
                    border: `1px solid ${colors.amber[300]}`,

                    "&:hover": {
                        background: `linear-gradient(180deg, ${colors.amber[200]} 0%, ${colors.amber[300]} 100%)`,
                        borderColor: colors.amber[200],
                        boxShadow: "0 4px 16px rgba(214, 166, 75, 0.22)",
                    },

                    "&.Mui-disabled": {
                        background: "rgba(214, 166, 75, 0.20)",
                        color: "rgba(23, 19, 11, 0.65)",
                        borderColor: "transparent",
                    },
                },

                containedSecondary: {
                    backgroundColor: "#29332D",
                    color: colors.silver.light,

                    "&:hover": {
                        backgroundColor: "#3A4940",
                    },
                },

                outlined: {
                    borderColor: colors.border.default,
                    color: colors.text.secondary,

                    "&:hover": {
                        borderColor: colors.border.hover,
                        backgroundColor: "rgba(255,255,255,0.03)",
                    },
                },

                text: {
                    color: colors.text.secondary,

                    "&:hover": {
                        backgroundColor: "rgba(229, 188, 105, 0.07)",
                        color: colors.amber[300],
                    },
                },
            },
        },

        // Cards and Papers
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                    backgroundColor: colors.background.paper,
                    border: `1px solid ${colors.border.default}`,
                },

                elevation1: {
                    boxShadow: "none",
                },

                elevation2: {
                    boxShadow: "0 8px 24px rgba(0,0,0,0.20)",
                },
            },
        },

        MuiCard: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                    backgroundColor: colors.background.paper,
                    border: `1px solid ${colors.border.default}`,
                    borderRadius: 12,
                    boxShadow: "none",
                },
            },
        },

        // Sidebar / Drawer
        MuiDrawer: {
            styleOverrides: {
                paper: {
                    backgroundColor: colors.background.sidebar,
                    borderRight: `1px solid ${colors.border.default}`,
                    backgroundImage: "none",
                },
            },
        },

        // Inputs
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    backgroundColor: colors.background.input,
                    borderRadius: 9,

                    "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: colors.border.default,
                    },

                    "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: colors.border.hover,
                    },

                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: colors.amber[400],
                        borderWidth: 1,
                    },
                },

                input: {
                    color: colors.text.primary,

                    "&::placeholder": {
                        color: colors.text.muted,
                        opacity: 1,
                    },
                },
            },
        },

        MuiInputLabel: {
            styleOverrides: {
                root: {
                    color: colors.text.secondary,

                    "&.Mui-focused": {
                        color: colors.amber[300],
                    },
                },
            },
        },

        // Tables
        MuiTableCell: {
            styleOverrides: {
                root: {
                    borderBottom: `1px solid ${colors.border.default}`,
                    color: colors.text.secondary,
                    padding: "14px 16px",
                },

                head: {
                    color: colors.text.muted,
                    fontWeight: 600,
                    backgroundColor: colors.background.sidebar,
                },
            },
        },

        MuiTableRow: {
            styleOverrides: {
                root: {
                    "&:hover": {
                        backgroundColor: "rgba(255,255,255,0.02)",
                    },
                },
            },
        },

        // Chips / Badges
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 7,
                    fontWeight: 600,
                },

                colorPrimary: {
                    backgroundColor: "rgba(214,166,75,0.12)",
                    color: colors.amber[300],
                },

                colorSecondary: {
                    backgroundColor: "rgba(199,205,208,0.10)",
                    color: colors.silver.light,
                },

                colorSuccess: {
                    backgroundColor: "rgba(34,197,94,0.12)",
                    color: colors.success.light,
                },

                colorWarning: {
                    backgroundColor: "rgba(234,179,8,0.12)",
                    color: colors.warning.light,
                },

                colorError: {
                    backgroundColor: "rgba(239,68,68,0.12)",
                    color: colors.error.light,
                },

                colorInfo: {
                    backgroundColor: "rgba(59,130,246,0.12)",
                    color: colors.info.light,
                },
            },
        },

        // Dialogs
        MuiDialog: {
            styleOverrides: {
                paper: {
                    backgroundColor: colors.background.elevated,
                    border: `1px solid ${colors.border.default}`,
                    borderRadius: 14,
                    backgroundImage: "none",
                },
            },
        },

        // Tooltips
        MuiTooltip: {
            styleOverrides: {
                tooltip: {
                    backgroundColor: "#252D27",
                    color: colors.text.primary,
                    border: `1px solid ${colors.border.default}`,
                    fontSize: 12,
                    borderRadius: 7,
                },

                arrow: {
                    color: "#252D27",
                },
            },
        },

        // Switches
        MuiSwitch: {
            styleOverrides: {
                switchBase: {
                    "&.Mui-checked": {
                        color: colors.amber[400],
                    },

                    "&.Mui-checked + .MuiSwitch-track": {
                        backgroundColor: colors.amber[500],
                        opacity: 0.6,
                    },
                },

                track: {
                    backgroundColor: colors.border.hover,
                    opacity: 1,
                },
            },
        },

        // Checkboxes
        MuiCheckbox: {
            styleOverrides: {
                root: {
                    color: colors.text.muted,

                    "&.Mui-checked": {
                        color: colors.amber[400],
                    },
                },
            },
        },

        // Progress
        MuiLinearProgress: {
            styleOverrides: {
                root: {
                    backgroundColor: colors.border.default,
                    borderRadius: 10,
                },

                bar: {
                    backgroundColor: colors.amber[400],
                    borderRadius: 10,
                },
            },
        },

        // Menu
        MuiMenu: {
            styleOverrides: {
                paper: {
                    backgroundColor: colors.background.elevated,
                    border: `1px solid ${colors.border.default}`,
                    borderRadius: 10,
                    backgroundImage: "none",
                    boxShadow: "0 12px 32px rgba(0, 0, 0, 0.42)",
                },
            },
        },

        // Skeleton
        MuiSkeleton: {
            styleOverrides: {
                root: {
                    backgroundColor: "rgba(184, 192, 186, 0.08)",
                },
            },
        },

        // Divider
        MuiDivider: {
            styleOverrides: {
                root: {
                    borderColor: colors.border.default,
                },
            },
        },

        // Tabs
        MuiTabs: {
            styleOverrides: {
                indicator: {
                    backgroundColor: colors.amber[400],
                },
            },
        },

        MuiTab: {
            styleOverrides: {
                root: {
                    textTransform: "none",
                    fontWeight: 600,
                    color: colors.text.secondary,
                    "&.Mui-selected": {
                        color: colors.amber[300],
                    },
                },
            },
        },

        // Alert
        MuiAlert: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    border: `1px solid ${colors.border.default}`,
                },
            },
        },
    },
});

export default theme;
export { colors };