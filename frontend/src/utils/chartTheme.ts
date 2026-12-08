import type { Theme } from '../context/ThemeContext';

/** Chart.js can't read CSS variables, so the palette lives here per theme. */
export interface ChartTheme {
    up: string;          // "r, g, b" for rgba() gradients
    down: string;
    benchmark: string;
    accent: string;
    grid: string;
    tick: string;
    pointBorder: string;
    tooltipBg: string;
    tooltipTitle: string;
    tooltipBody: string;
    tooltipBorder: string;
    doughnutBorder: string;
    palette: string[];
}

const LIGHT: ChartTheme = {
    up: '18, 128, 74',
    down: '200, 55, 45',
    benchmark: 'rgba(47, 90, 168, 0.85)',
    accent: '#e8590c',
    grid: 'rgba(20,20,15,0.06)',
    tick: '#9a958a',
    pointBorder: '#ffffff',
    tooltipBg: '#141412',
    tooltipTitle: '#bdb7aa',
    tooltipBody: '#f6f4ee',
    tooltipBorder: 'rgba(20,20,15,0.2)',
    doughnutBorder: '#ffffff',
    palette: ['#1d6b47', '#141412', '#e8590c', '#2f5aa8', '#b7791f', '#7a4e8c', '#8aa89a', '#bdb7aa'],
};

const DARK: ChartTheme = {
    up: '69, 185, 127',
    down: '238, 107, 95',
    benchmark: 'rgba(134, 166, 230, 0.9)',
    accent: '#f0793a',
    grid: 'rgba(255,252,240,0.06)',
    tick: '#7a766c',
    pointBorder: '#1a1916',
    tooltipBg: '#2b2a26',
    tooltipTitle: '#a5a094',
    tooltipBody: '#efebe2',
    tooltipBorder: '#3a3934',
    doughnutBorder: '#1a1916',
    palette: ['#4fae7f', '#efebe2', '#f0793a', '#86a6e6', '#dcaa48', '#b08cc4', '#8aa89a', '#6f6b62'],
};

export const chartTheme = (theme: Theme): ChartTheme => (theme === 'dark' ? DARK : LIGHT);
