export interface ThemeColors {
  primary: string;
  planMode: string;
  selection: string;
  thinking: string;
  success: string;
  error: string;
  info: string;
  background: string;
  surface: string;
  dialogSurface: string;
  thinkingBorder: string;
  dimSeparator: string;
}

export interface Theme {
  name: string;
  colors: ThemeColors;
}

export const THEMES: Theme[] = [
  {
    name: "Nightfox",
    colors: {
      primary: "#56D6C2",
      planMode: "#CF8EF4",
      selection: "#89B4FA",
      thinking: "#CF8EF4",
      success: "#82E0AA",
      error: "#E74C5E",
      info: "#56D6C2",
      background: "#0D0D12",
      surface: "#1A1A24",
      dialogSurface: "#0A0A10",
      thinkingBorder: "#34344A",
      dimSeparator: "#4E4E66",
    }
  },
  {
    name: "Catppuccin Mocha",
    colors: {
      primary: "#89B4FA",
      planMode: "#CBA6F7",
      selection: "#45475A",
      thinking: "#CBA6F7",
      success: "#A6E3A1",
      error: "#F38BA8",
      info: "#94E2D5",
      background: "#1E1E2E",
      surface: "#313244",
      dialogSurface: "#181825",
      thinkingBorder: "#585B70",
      dimSeparator: "#6C7086",
    }
  },
  {
    name: "Dracula",
    colors: {
      primary: "#BD93F9",
      planMode: "#FF79C6",
      selection: "#44475A",
      thinking: "#FF79C6",
      success: "#50FA7B",
      error: "#FF5555",
      info: "#8BE9FD",
      background: "#282A36",
      surface: "#343746",
      dialogSurface: "#21222C",
      thinkingBorder: "#6272A4",
      dimSeparator: "#6272A4",
    }
  },
  {
    name: "Tokyo Night",
    colors: {
      primary: "#7AA2F7",
      planMode: "#BB9AF7",
      selection: "#33467C",
      thinking: "#BB9AF7",
      success: "#9ECE6A",
      error: "#F7768E",
      info: "#7DCFFF",
      background: "#1A1B26",
      surface: "#24283B",
      dialogSurface: "#16161E",
      thinkingBorder: "#3D59A1",
      dimSeparator: "#565F89",
    }
  },
  {
    name: "Gruvbox Dark",
    colors: {
      primary: "#FE8019",
      planMode: "#D3869B",
      selection: "#504945",
      thinking: "#D3869B",
      success: "#B8BB26",
      error: "#FB4934",
      info: "#83C07C",
      background: "#282828",
      surface: "#3C3836",
      dialogSurface: "#1D2021",
      thinkingBorder: "#665C54",
      dimSeparator: "#928374",
    }
  },
  {
    name: "Nord",
    colors: {
      primary: "#88C0D0",
      planMode: "#B48EAD",
      selection: "#434C5E",
      thinking: "#B48EAD",
      success: "#A3BE8C",
      error: "#BF616A",
      info: "#81A1C1",
      background: "#2E3440",
      surface: "#3B4252",
      dialogSurface: "#242933",
      thinkingBorder: "#4C566A",
      dimSeparator: "#697D96",
    }
  },
  {
    name: "Rosé Pine",
    colors: {
      primary: "#C4A7E7",
      planMode: "#EBBCBA",
      selection: "#403D52",
      thinking: "#EBBCBA",
      success: "#9CCFD8",
      error: "#EB6F92",
      info: "#31748F",
      background: "#191724",
      surface: "#1F1D2E",
      dialogSurface: "#141321",
      thinkingBorder: "#524F67",
      dimSeparator: "#6E6A86",
    }
  },
  {
    name: "Kanagawa",
    colors: {
      primary: "#7FB4CA",
      planMode: "#957FB8",
      selection: "#2D4F67",
      thinking: "#957FB8",
      success: "#98BB6C",
      error: "#E46876",
      info: "#7AA89F",
      background: "#1F1F28",
      surface: "#2A2A3A",
      dialogSurface: "#16161D",
      thinkingBorder: "#54546D",
      dimSeparator: "#727169",
    }
  },
  {
    name: "Solarized Dark",
    colors: {
      primary: "#268BD2",
      planMode: "#D33682",
      selection: "#073642",
      thinking: "#D33682",
      success: "#859900",
      error: "#DC322F",
      info: "#2AA198",
      background: "#002B36",
      surface: "#073642",
      dialogSurface: "#001E26",
      thinkingBorder: "#094B56",
      dimSeparator: "#586E75",
    }
  },
];

export const DEFAULT_THEME = THEMES.find((t) => t.name === "Nightfox")!;