export const colors = {
 background: '#243740', surface: '#304650', elevated: '#3B535C',
 primary: '#8EDFC7', highlight: '#F3D392', text: '#F1F5F4',
 muted: '#B9CDD0', danger: '#FFB4AB', border: '#58717B',
} as const;
export const spacing = {xs:4,sm:8,md:12,lg:16,xl:24,xxl:32} as const;
export const radius = {sm:12,md:16,lg:24,pill:999} as const;
export const subjects = [
 {id:'it',title:'IT',subtitle:'Dasturlash va muhandislik',icon:'code-slash',color:'#8EDFC7'},
 {id:'auto',title:'Avtoelektrika',subtitle:'Elektr tizimlari',icon:'flash',color:'#F3D392'},
 {id:'ecu',title:'Chip Tuning',subtitle:'ECU va diagnostika',icon:'hardware-chip',color:'#A6C7F5'},
 {id:'physics',title:'Fizika',subtitle:'Tabiat qonunlari',icon:'planet',color:'#C8B9ED'},
 {id:'math',title:'Matematika',subtitle:'Mantiq va hisoblash',icon:'calculator',color:'#A6D6A4'},
 {id:'english',title:'English',subtitle:'A1–B2',icon:'language',color:'#F0B8A7'},
] as const;
export type SubjectId = typeof subjects[number]['id'];
