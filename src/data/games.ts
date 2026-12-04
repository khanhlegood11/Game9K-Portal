export type Cat = 'math'|'language'|'science'|'coding'|'logic'|'strategy'|'skills'|'health'|'history';
export type Game = { slug: string; name: string; emoji: string; cat: Cat; age: 12|16|18; color: string; featured?: boolean };
export const CATS: Cat[] = ['math','language','science','coding','logic','strategy','skills','health','history'];
export const AGES = [12, 16, 18] as const;
export const games: Game[] = [
  { slug:'toan-phi-thuyen', name:'Toán Phi Thuyền', emoji:'🚀', cat:'math', age:12, color:'#3b5bff', featured:true },
  { slug:'tu-vung-rung-xanh', name:'Từ Vựng Rừng Xanh', emoji:'🌳', cat:'language', age:12, color:'#12a36a' },
  { slug:'bac-si-nhi', name:'Bác Sĩ Nhí', emoji:'🩺', cat:'health', age:12, color:'#ff4f8b' },
  { slug:'lich-su-thoi-gian', name:'Lịch Sử Thời Gian', emoji:'⏳', cat:'history', age:12, color:'#d9822b' },
  { slug:'phong-hoa-hoc', name:'Phòng Hóa Học', emoji:'🧪', cat:'science', age:16, color:'#13a3b8' },
  { slug:'code-pirates', name:'Code Pirates', emoji:'🏴‍☠️', cat:'coding', age:16, color:'#8a3ffc', featured:true },
  { slug:'tai-chinh-101', name:'Tài Chính 101', emoji:'💰', cat:'skills', age:18, color:'#2e8b57' },
  { slug:'dau-truong-logic', name:'Đấu Trường Logic', emoji:'🧩', cat:'logic', age:12, color:'#e8523a' },
  { slug:'co-ty-phu', name:'Cờ Tỷ Phú', emoji:'♟️', cat:'strategy', age:18, color:'#455a8a' },
  { slug:'pixel-biology', name:'Pixel Biology', emoji:'🧬', cat:'science', age:12, color:'#00a884' },
  { slug:'speed-english', name:'Speed English', emoji:'⚡', cat:'language', age:16, color:'#e6a800' },
  { slug:'thanh-pho-xanh', name:'Thành Phố Xanh', emoji:'🏙️', cat:'strategy', age:16, color:'#3d7bd9' },
  { slug:'marketing-tycoon', name:'Marketing Tycoon', emoji:'📈', cat:'skills', age:18, color:'#c03a7a' },
  { slug:'gesture-fit', name:'Gesture Fit', emoji:'🖐️', cat:'health', age:12, color:'#6a4fe0' }
];
