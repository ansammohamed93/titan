import { palette } from './site-palette.js';
const shots = [
  { p:0, r:31, elev:.35, az:.59, tx:7.1, ty:4.1 },
  { p:.48, r:28.5, elev:.30, az:.78, tx:6.6, ty:3.75 },
  { p:1, r:33, elev:.42, az:.48, tx:7.5, ty:3.7 },
];
const shotsLtr = [
  { p:0, r:33, elev:.33, az:-.55, tx:-7.3, ty:4.05 },
  { p:.48, r:30.5, elev:.31, az:-.75, tx:-6.7, ty:3.75 },
  { p:1, r:34, elev:.41, az:-.46, tx:-7.7, ty:3.65 },
];
const common = { id:'titan', shots, shotsLtr, introTo:.83, introSeconds:2.6, mobileRadius:1.05, mobileRadiusLtr:1.05, mobileLift:-1.45, fullWidthArt:true };
const light = { ...common, palette: palette({
  field:'#aaaF85', band:'#e1e7b1', ground:'#a8b28d', horizon:'#c9d1ac', mass:'#131915', rim:'#272e29',
  accent:'#aabd72', hot:'#edf4d2', dim:'#f2f6e7', shadow:[.10,.13,.08],
}) };
const dark = { ...common, palette: palette({
  dark:true, field:'#152015', band:'#273825', ground:'#303d2d', horizon:'#202e21', mass:'#131915', rim:'#272e29',
  accent:'#a4c96a', hot:'#d9ecc4', dim:'#dce9ca', shadow:[.015,.025,.01],
}) };
export const site = { light,dark,loadObject:() => import('./titanObject.js') };
