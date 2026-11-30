import { DatabaseSync } from 'node:sqlite';
import { randomUUID, randomBytes, createHash, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { dirname } from 'node:path';
import { mkdirSync } from 'node:fs';
import { Pool } from 'pg';
import { MAPS, STORY_CHAPTERS } from '../shared/engine.mjs';

const derive = promisify(scrypt);
const hash = value => createHash('sha256').update(value).digest('hex');
export const fail = (message, status=400) => { throw Object.assign(new Error(message), {status}); };
export const items = [
  // Trang phục (coat)
  {id:'lac',name:'Áo hội son',slot:'coat',style:'hoi',color:'#bf5538',accent:'#f7d07a',rarity:'basic',desc:'Áo gấm son truyền thống viền chỉ vàng',price:0},
  {id:'ngoc',name:'Áo ngọc bích',slot:'coat',style:'ngoc',color:'#238f84',accent:'#b7f2e4',rarity:'fine',desc:'Áo lụa ngọc bích cài khuy ngọc trai',price:40},
  {id:'may',name:'Áo mây tím',slot:'coat',style:'may',color:'#6f569c',accent:'#e4d2ff',rarity:'fine',desc:'Áo choàng mây huyền ảo viền trăng bạc',price:75},
  {id:'ao-phao-hoa',name:'Áo pháo hoa đêm',slot:'coat',style:'phaohoa',color:'#b32f53',accent:'#ffd56b',rarity:'epic',desc:'Áo gấm thêu tia pháo hoa lấp lánh',price:95},
  {id:'kiem-khach',name:'Áo choàng Lãng Khách',slot:'coat',style:'kiem',color:'#2d4059',accent:'#d9534f',rarity:'epic',desc:'Áo choàng hiệp khách tung bay cùng lá tre',price:120},
  {id:'giap-rong',name:'Chiến giáp Kim Long',slot:'coat',style:'rong',color:'#c98c24',accent:'#c9332b',rarity:'legend',desc:'Giáp vảy rồng vàng óng và áo choàng đỏ',price:145},
  {id:'ho-ly',name:'Y phục Cửu Vĩ',slot:'coat',style:'holy',color:'#f5efe6',accent:'#d44337',rarity:'legend',desc:'Lễ phục linh hồ trắng đỏ kèm 3 đuôi cáo',price:165},
  {id:'dao',name:'Áo cánh đào',slot:'coat',style:'dao',color:'#d65e88',accent:'#ffdce8',rarity:'epic',desc:'Áo dài sắc đào thướt tha dải lụa xuân',price:0,level:3},
  // 5 Skin Chí Tôn (supreme) — cực phẩm tối thượng, hiệu ứng riêng biệt & hào quang thánh cổ
  {id:'supreme-thien-de',name:'Ngọc Hoàng Thiên Đế',slot:'coat',style:'supreme_emperor',color:'#f5c242',accent:'#42f5d4',rarity:'supreme',desc:'Hoàng bào Cửu Long, mão 9 ngọc lơ lửng, luân bàn Bát Quái & nhát quạt Thiên Lôi Kim Quang',price:580},
  {id:'supreme-lac-long',name:'Lạc Long Quân Chí Tôn',slot:'coat',style:'supreme_laclong',color:'#1b89b8',accent:'#ffe066',rarity:'supreme',desc:'Long giáp Hải Vương, Thủy Long uốn lượn hộ thể, trống đồng hào quang & sóng thần khi lướt',price:600},
  {id:'supreme-au-co',name:'Âu Cơ Tiên Mẫu',slot:'coat',style:'supreme_auco',color:'#fff0f7',accent:'#ffd066',rarity:'supreme',desc:'Tiên y cánh hạc phượng khổng lồ, đài sen ngũ sắc xoay vòng & dải lụa ánh sao trời',price:600},
  {id:'supreme-tinh-ha',name:'Chúa Tể Tinh Hà',slot:'coat',style:'supreme_cosmos',color:'#20184a',accent:'#6ef2ff',rarity:'supreme',desc:'Áo choàng vũ trụ tinh vân, hố đen vương miện, quỹ đạo hành tinh kép & nhát chém sao băng',price:650},
  {id:'supreme-vo-cuc',name:'Hồng Mông Vô Cực',slot:'coat',style:'supreme_voidgold',color:'#1c1824',accent:'#ffcf5c',rarity:'supreme',desc:'Thánh bào Hắc Kim, đại vòng Thái Cực xoay chuyển, song kiếm linh khí & tàn ảnh hư không',price:680},
  // Bộ Hợp Tác Đặc Biệt: Bubu & Dudu (collab)
  {id:'collab-bubu',name:'Bubu Gấu Trắng · Hợp Tác',slot:'coat',style:'collab_bubu',color:'#ffffff',accent:'#ffb3bf',rarity:'collab',desc:'Gấu trắng Bubu đặc biệt — áo thủy thủ nơ nâu & túi chéo vàng chuối, hiệu ứng tim hồng khi đánh & gia tốc',price:460},
  {id:'collab-dudu',name:'Dudu Gấu Nâu · Hợp Tác',slot:'coat',style:'collab_dudu',color:'#c99370',accent:'#f7b964',rarity:'collab',desc:'Gấu nâu Dudu đặc biệt — áo gile kem nơ đỏ & chú hải âu tí hon đậu trên đầu, hiệu ứng tim đào khi đánh & gia tốc',price:460},
  // 10 Skin Tuyệt Sắc (mythic) — tạo hình nhân vật mới + hiệu ứng động siêu cấp
  {id:'mythic-phuong-hoang',name:'Phượng Hoàng Lửa',slot:'coat',style:'mythic_phoenix',color:'#e84528',accent:'#ffe169',rarity:'mythic',desc:'Chibi Phượng Hoàng cánh lửa vỗ rực rỡ & tàn tro vàng xoay quanh',price:240},
  {id:'mythic-bach-ho',name:'Bạch Hổ Tinh Quân',slot:'coat',style:'mythic_tiger',color:'#f2f7ff',accent:'#48d5ff',rarity:'mythic',desc:'Chibi Bạch Hổ bờm sấm cùng cầu lôi điện lam xoay quỹ đạo',price:240},
  {id:'mythic-thanh-long',name:'Thanh Long Ngự Thiên',slot:'coat',style:'mythic_dragon',color:'#1ea896',accent:'#ffe275',rarity:'mythic',desc:'Chibi Thanh Long sừng ngọc, dải mây rồng uốn lượn & Minh Châu',price:250},
  {id:'mythic-hang-nga',name:'Thỏ Ngọc Hằng Nga',slot:'coat',style:'mythic_moonrabbit',color:'#fff5fa',accent:'#ffca5c',rarity:'mythic',desc:'Chibi Thỏ Ngọc tai dài, vầng trăng khuyết vàng & dải lụa tiên',price:250},
  {id:'mythic-meo-than-tai',name:'Mèo Thần Tài Hoàng Kim',slot:'coat',style:'mythic_luckycat',color:'#f4b83a',accent:'#d93829',rarity:'mythic',desc:'Chibi Mèo Vàng vòng chuông đỏ & đồng xu kim nguyên bảo xoay',price:230},
  {id:'mythic-ky-lan',name:'Kỳ Lân Ngũ Sắc',slot:'coat',style:'mythic_qilin',color:'#7d6cff',accent:'#63f5dc',rarity:'mythic',desc:'Chibi Kỳ Lân sừng pha lê ngũ sắc cùng sao lăng kính lấp lánh',price:260},
  {id:'mythic-ho-ly-tinh',name:'Cửu Vĩ Thiên Hồ',slot:'coat',style:'mythic_ninefox',color:'#fff2f6',accent:'#ff5e8c',rarity:'mythic',desc:'Chibi Thiên Hồ 5 đuôi hoa anh đào xòe quạt & đèn linh hồn bay',price:255},
  {id:'mythic-tinh-van',name:'Tinh Linh Ngân Hà',slot:'coat',style:'mythic_galaxy',color:'#3a3880',accent:'#8ae8ff',rarity:'mythic',desc:'Chibi Tinh Linh vũ trụ cùng hành tinh vòng sao & bụi ngân hà',price:265},
  {id:'mythic-hac-de',name:'Hắc Đế Bóng Đêm',slot:'coat',style:'mythic_shadow',color:'#261c38',accent:'#ff4268',rarity:'mythic',desc:'Chibi Hắc Đế vương miện tím bay lơ lửng & đôi cánh hắc ảnh',price:265},
  {id:'mythic-hoa-than',name:'Tiên Nữ Hoa Sen',slot:'coat',style:'mythic_lotusgod',color:'#ff8ab4',accent:'#7df5d4',rarity:'mythic',desc:'Chibi Hoa Thần khoác đài sen nở rộ & đom đóm ngọc bích vờn quanh',price:245},
  // 10 Skin Chibi Thú Cưng dễ thương
  {id:'chibi-shiba',name:'Cún Shiba Võ Sĩ',slot:'coat',style:'chibi_shiba',color:'#e89c46',accent:'#fff4dc',rarity:'epic',desc:'Chibi Shiba tai vểnh băng đô đỏ & đuôi xoăn vẫy cực cưng',price:115},
  {id:'chibi-gau-truc',name:'Gấu Trúc Kungfu',slot:'coat',style:'chibi_panda',color:'#f7f7f2',accent:'#242830',rarity:'epic',desc:'Chibi Gấu Trúc mắt tròn đai tre xanh & bụng tròn đáng yêu',price:115},
  {id:'chibi-capybara',name:'Capybara Trầm Tĩnh',slot:'coat',style:'chibi_capybara',color:'#b07b4f',accent:'#ff9c2a',rarity:'legend',desc:'Chibi Capybara đội trái quýt chín trên đầu đầy khí chất thiền',price:145},
  {id:'chibi-ech-xanh',name:'Ếch Cốm Mũ Lá',slot:'coat',style:'chibi_frog',color:'#5cc969',accent:'#ffe47a',rarity:'epic',desc:'Chibi Ếch Cốm mắt long lanh khoác áo lá sen giọt sương',price:105},
  {id:'chibi-chim-canh-cut',name:'Cánh Cụt Hoàng Đế',slot:'coat',style:'chibi_penguin',color:'#2e4663',accent:'#ffae3b',rarity:'epic',desc:'Chibi Cánh Cụt quàng khăn vàng ấm áp vỗ cánh lạch bạch',price:110},
  {id:'chibi-meo-tam-the',name:'Mèo Tam Thể Nhẫn Giả',slot:'coat',style:'chibi_calico',color:'#fff4e6',accent:'#e06d38',rarity:'epic',desc:'Chibi Mèo Tam Thể khăn choàng ninja đỏ bay phấp phới',price:120},
  {id:'chibi-tho-hong',name:'Thỏ Dâu Tây',slot:'coat',style:'chibi_bunny',color:'#ff9eb8',accent:'#fff4f8',rarity:'epic',desc:'Chibi Thỏ Hồng tai dài cổ áo lá dâu & đuôi bông trắng',price:110},
  {id:'chibi-ong-mat',name:'Ong Mật Tí Hon',slot:'coat',style:'chibi_bee',color:'#f7c531',accent:'#2e241b',rarity:'epic',desc:'Chibi Ong Mật sọc vàng đen, cánh mỏng rung rinh & râu nhún',price:105},
  {id:'chibi-ca-heo',name:'Cá Heo Sóng Biển',slot:'coat',style:'chibi_dolphin',color:'#4cb5e6',accent:'#d9f7ff',rarity:'legend',desc:'Chibi Cá Heo đội mũ bong bóng nước & vòng ngọc trai sáng',price:135},
  {id:'chibi-soc-bay',name:'Sóc Đuôi Xù',slot:'coat',style:'chibi_squirrel',color:'#c96c38',accent:'#ffe4b5',rarity:'epic',desc:'Chibi Sóc rừng với chiếc đuôi xù khổng lồ nhảy tung tăng',price:115},
  // 5 Skin Anh Hùng Dân Gian & Cơ Giáp
  {id:'hero-son-tinh',name:'Sơn Tinh Đại Thần',slot:'coat',style:'hero_sontinh',color:'#3e7d5e',accent:'#e8b954',rarity:'legend',desc:'Chibi Sơn Tinh giáp ngọc núi đá cùng mây rừng hộ thể',price:155},
  {id:'hero-thuy-tinh',name:'Thủy Tinh Hải Vương',slot:'coat',style:'hero_thuytinh',color:'#23789c',accent:'#7df0e6',rarity:'legend',desc:'Chibi Thủy Tinh giáp san hô sóng biển & vương miện đinh ba',price:155},
  {id:'hero-thanh-giong',name:'Tráng Sĩ Gióng Thép',slot:'coat',style:'hero_thanhgiong',color:'#59697a',accent:'#d93b2b',rarity:'legend',desc:'Chibi Thánh Gióng giáp sắt tre ngà & chỏm lông đỏ oai phong',price:165},
  {id:'hero-cuoi-trang',name:'Chú Cuội Cung Trăng',slot:'coat',style:'hero_cuoi',color:'#3c548c',accent:'#ffe17d',rarity:'epic',desc:'Chibi Chú Cuội áo choàng lá đa & đèn lồng trăng treo hông',price:125},
  {id:'hero-robot-tre',name:'Cơ Giáp Tre Vàng',slot:'coat',style:'hero_mecha',color:'#c99c42',accent:'#4ff0e8',rarity:'legend',desc:'Chibi Robot giáp tre công nghệ kính phát sáng & động cơ tia lửa',price:175},
  // Quạt (fan)
  {id:'tre',name:'Quạt mo tre',slot:'fan',style:'tre',color:'#eab26c',accent:'#8c5a32',rarity:'basic',desc:'Quạt mo tre mộc mạc đầy uy lực',price:0},
  {id:'sen',name:'Quạt cánh sen',slot:'fan',style:'sen',color:'#e87a96',accent:'#fff0f5',rarity:'fine',desc:'Tạo hình đóa sen nở nhiều cánh mềm mại',price:45},
  {id:'bang',name:'Quạt băng lam',slot:'fan',style:'bang',color:'#66c9e0',accent:'#e4fbff',rarity:'fine',desc:'Tinh thể băng nhọn lấp lánh như tuyết',price:80},
  {id:'ba-tieu',name:'Quạt Ba Tiêu Lửa',slot:'fan',style:'batieu',color:'#d94826',accent:'#ffe270',rarity:'epic',desc:'Lá ba tiêu bùng cháy rực rỡ cuồng phong',price:135},
  {id:'nguyet-luong',name:'Trăng Khuyết Đao Quạt',slot:'fan',style:'nguyet',color:'#4d5a9e',accent:'#e6f0ff',rarity:'epic',desc:'Quạt hình lưỡi trăng khuyết ánh sao đêm',price:155},
  {id:'trong-dong',name:'Quạt Trống Đồng',slot:'fan',style:'trongdong',color:'#b88635',accent:'#4dc2b0',rarity:'legend',desc:'Mặt trời 12 tia trống đồng Đông Sơn',price:185},
  {id:'kim',name:'Quạt kim ngân',slot:'fan',style:'kim',color:'#eab63e',accent:'#c8372d',rarity:'epic',desc:'Quạt nan vàng sơn son đính tua lụa đỏ',price:0,level:2},
  {id:'phong-than',name:'Quạt Phong Thần',slot:'fan',style:'phongthan',color:'#3cd1b8',accent:'#ffe47a',rarity:'legend',desc:'Lông vũ phượng hoàng ngọc gọi gió trời',price:0,level:4},
  {id:'fan-phuong-hoa',name:'Quạt Phụng Hoàng Lửa',slot:'fan',style:'mythic_phoenixfan',color:'#f04e23',accent:'#ffe36e',rarity:'mythic',desc:'Đôi cánh lửa phượng hoàng rực cháy kèm trảm lửa vàng khi vung quạt',price:340},
  {id:'fan-ngan-ha',name:'Quạt Tinh Hà Trăng Sao',slot:'fan',style:'mythic_starfan',color:'#3c45b5',accent:'#7df2ff',rarity:'mythic',desc:'Bảo phiến pha lê tinh tú kéo theo vệt chém ngân hà lấp lánh',price:360},
  {id:'fan-thien-de',name:'Thiên Đế Thái Cực Phiến',slot:'fan',style:'supreme_emperorfan',color:'#f5c242',accent:'#42f5d4',rarity:'supreme',desc:'Thánh phiến Bát Quái Hoàng Kim — vung tạo trảm nguyệt 3 lớp & tia sao nổ',price:540},
  {id:'fan-vo-cuc',name:'Hồng Mông Nhật Thực Phiến',slot:'fan',style:'supreme_voidfan',color:'#1c1426',accent:'#ffcf5c',rarity:'supreme',desc:'Bảo phiến Nhật Thực Hắc Kim xé không gian — vung tạo trảm Hắc Kim-Tử Quang 3 lớp',price:580},
  {id:'fan-bubu-dudu',name:'Quạt Tim Đôi Bubu Dudu',slot:'fan',style:'collab_heartfan',color:'#ff9eb8',accent:'#ffe382',rarity:'collab',desc:'Quạt gấu đôi hình trái tim pastel — vung quạt bung trảm tim hồng & sao sáng',price:380},
  // Mũ & Đầu (hat)
  {id:'hat-bang-do',name:'Băng Đô Hội Làng',slot:'hat',style:'bangdo',color:'#c93c2b',accent:'#ffe082',rarity:'basic',desc:'Dải băng đô đỏ cột trán gọn gàng tung bay khi chạy',price:25},
  {id:'mu-hoi',name:'Khăn đóng gấm đỏ',slot:'hat',style:'khandong',color:'#c8432e',accent:'#f7d06b',rarity:'fine',desc:'Khăn đóng lễ hội cuộn gấm đính ngọc',price:45},
  {id:'non-la',name:'Nón Lá Bài Thơ',slot:'hat',style:'nonla',color:'#ebd39b',accent:'#d44137',rarity:'fine',desc:'Nón lá truyền thống bay phấp phới quai đỏ',price:55},
  {id:'mu-dem',name:'Mũ bông đêm tuyết',slot:'hat',style:'tuyet',color:'#5882a6',accent:'#f4fbff',rarity:'fine',desc:'Mũ lông ấm áp phủ tuyết và quả bông',price:60},
  {id:'mu-trung-thu',name:'Mũ Ông Địa Hội',slot:'hat',style:'ongdia',color:'#e89c3a',accent:'#c9382b',rarity:'fine',desc:'Bờm lụa đỏ chỏm tóc và chuông hội vàng',price:75},
  {id:'tai-cao',name:'Tai Cáo Linh Hồ',slot:'hat',style:'taicao',color:'#fff4ec',accent:'#d94436',rarity:'epic',desc:'Đôi tai cáo trắng vểnh kèm chuông linh',price:95},
  {id:'mu-lan-vang',name:'Mũ Lân Hoàng Kim',slot:'hat',style:'lan',color:'#f0b634',accent:'#c9362b',rarity:'epic',desc:'Đầu lân vàng rực có sừng cong & cầu nhún',price:110},
  {id:'mu-kiem-si',name:'Nón Tre Lãng Khách',slot:'hat',style:'nontre',color:'#4a443c',accent:'#d43c32',rarity:'epic',desc:'Nón tre rộng vành bí ẩn kèm dải lụa đỏ',price:115},
  {id:'sung-rong',name:'Mão Long Vương',slot:'hat',style:'sungrong',color:'#f0b83c',accent:'#4de6cf',rarity:'legend',desc:'Sừng rồng uy nghiêm đỡ ngọc lửa lơ lửng',price:140},
  {id:'hat-vuong-mien-sen',name:'Vương Miện Liên Hoa',slot:'hat',style:'mythic_lotuscrown',color:'#ff8ab4',accent:'#ffe885',rarity:'mythic',desc:'Vương miện đài sen ngọc phát quang kèm cánh hoa nổi xoay nhẹ',price:310},
  {id:'hat-vong-nguyet',name:'Vòng Nguyệt Quế Tinh Tú',slot:'hat',style:'mythic_starhalo',color:'#ffe27a',accent:'#7df2ff',rarity:'mythic',desc:'Vòng nguyệt quế ánh trăng & song tinh lơ lửng rực sáng trên đầu',price:330},
  {id:'hat-mien-thien-de',name:'Mũ Miện Thiên Đế',slot:'hat',style:'supreme_crown',color:'#f5c242',accent:'#42f5d4',rarity:'supreme',desc:'Mũ miện hoàng đế 5 chuỗi ngọc đung đưa kèm hào quang nhật luân xoay',price:500},
  {id:'hat-giac-long-chiton',name:'Long Giác Chí Tôn',slot:'hat',style:'supreme_dragonhorns',color:'#ffe066',accent:'#5ef2ff',rarity:'supreme',desc:'Cặp sừng rồng ngọc bích-vàng rực cháy cùng Long Châu phóng tia sét xanh',price:520},
  // Hào quang (aura)
  {id:'hao-quang-gio',name:'Làn Gió Đồng Quê',slot:'aura',style:'gio',color:'#6cd9c4',accent:'#e3fff8',rarity:'basic',desc:'Vòng gió thanh mát xanh ngọc xoay nhẹ dưới chân',price:30},
  {id:'hao-quang-hoa',name:'Vòng Hoa Đào',slot:'aura',style:'hoa',color:'#ff8fb1',accent:'#ffe6ee',rarity:'fine',desc:'Cánh hoa đào xoay nhẹ dưới chân',price:85},
  {id:'hao-quang-tuyet',name:'Tinh Thể Băng',slot:'aura',style:'tuyet',color:'#7ce6ff',accent:'#ffffff',rarity:'epic',desc:'Pha lê băng xoay quanh cùng sương lạnh',price:110},
  {id:'hao-quang-lua',name:'Vòng Lửa Phượng',slot:'aura',style:'lua',color:'#ff7a33',accent:'#ffe87a',rarity:'epic',desc:'Tia lửa phượng hoàng cuộn xoáy rực cháy',price:135},
  {id:'hao-quang-rong',name:'Long Khí Kim Hoàng',slot:'aura',style:'rong',color:'#ffd55a',accent:'#52f0d8',rarity:'legend',desc:'Vòng mây rồng hoàng kim tỏa sáng',price:0,level:5},
  {id:'hao-quang-tinh-van',name:'Hào Quang Tinh Vân',slot:'aura',style:'mythic_nebula',color:'#8d6bff',accent:'#72f2ff',rarity:'mythic',desc:'Vòng dải ngân hà tím-lam xoay 2 chiều cùng tinh tú bay lên & vệt lướt sao',price:330},
  {id:'hao-quang-phuong-hoang',name:'Hào Quang Phượng Vũ',slot:'aura',style:'mythic_phoenix_aura',color:'#ff5b2e',accent:'#ffe570',rarity:'mythic',desc:'Vòng lửa đôi phượng hoàng cùng lông vũ rực sáng cuộn quanh thân',price:350},
  {id:'hao-quang-thai-cuc',name:'Pháp Trận Thái Cực Chí Tôn',slot:'aura',style:'supreme_taiji',color:'#ffd659',accent:'#42f5d4',rarity:'supreme',desc:'Pháp trận Bát Quái Hoàng Kim xoay dưới chân + cột sáng thánh cổ & tàn ảnh lướt ánh vàng',price:540},
  {id:'hao-quang-hong-mong',name:'Thiên Hà Hồng Mông Chí Tôn',slot:'aura',style:'supreme_cosmos_aura',color:'#7d5cff',accent:'#ffcf5c',rarity:'supreme',desc:'Vòng Nhật Thực Hắc Kim vũ trụ + quỹ đạo tinh tú & tàn ảnh lướt sao băng',price:580},
  {id:'hao-quang-bubu-dudu',name:'Hào Quang Bubu ♥ Dudu',slot:'aura',style:'collab_heartaura',color:'#ff9eb8',accent:'#f7c574',rarity:'collab',desc:'Vòng ánh sáng pastel với trái tim đôi & dấu chân gấu dễ thương bay quanh chân',price:380},
];

export const VIP_SHOWCASES = Object.freeze([
  Object.freeze({
    username: 'vip_chiton',
    name: 'Chí Tôn Trải Nghiệm',
    defaultPassword: process.env.VIP_DEMO_PASS || 'QuatMoVip2026',
    outfit: { coat: 'supreme-thien-de', fan: 'fan-thien-de', hat: 'hat-mien-thien-de', aura: 'hao-quang-thai-cuc' },
  }),
  Object.freeze({
    username: 'vip_bubududu',
    name: 'Bubu Dudu Trải Nghiệm',
    defaultPassword: process.env.VIP_DEMO_PASS2 || 'QuatMoVip2026',
    outfit: { coat: 'collab-bubu', fan: 'fan-bubu-dudu', aura: 'hao-quang-bubu-dudu' },
  }),
]);
export const VIP_SHOWCASE = VIP_SHOWCASES[0];

const starterItems = items.filter(i => !i.price && !i.level);
const formatUser = u => u ? { ...u, spins: Number(u.spins || 0), guest: !u.username, level: 1 + Math.floor(u.xp / 100) } : null;

const WHEEL_RARITY_WEIGHT = { fine: 24, epic: 35, legend: 20, mythic: 11, collab: 6, supreme: 4 };
const JACKPOT_BONUS = 120;
const JACKPOT_SLICE = { id: 'jackpot-coins', name: '+120 Xu Vàng', slot: 'bonus', style: 'jackpot', color: '#f5c242', accent: '#fff4c2', rarity: 'supreme', desc: 'Bạn đã sở hữu toàn bộ kho đồ! Tặng 120 Xu Hoàng Kim.' };

function pickWheelReward(ownedIds) {
  const owned = new Set(ownedIds || []);
  const unownedCoats = items.filter(i => i.slot === 'coat' && (i.price > 0 || i.level > 0) && !owned.has(i.id));
  const pool = unownedCoats.length ? unownedCoats : items.filter(i => (i.price > 0 || i.level > 0) && !owned.has(i.id));

  let wonItem = null;
  let duplicateBonus = 0;
  if (pool.length) {
    const byRarity = new Map();
    for (const it of pool) {
      const r = it.rarity || 'epic';
      if (!byRarity.has(r)) byRarity.set(r, []);
      byRarity.get(r).push(it);
    }
    let totalW = 0;
    const buckets = [];
    for (const [r, list] of byRarity) {
      const w = WHEEL_RARITY_WEIGHT[r] || 15;
      totalW += w;
      buckets.push([w, list]);
    }
    let roll = Math.random() * totalW;
    let chosenList = buckets[0][1];
    for (const [w, list] of buckets) {
      roll -= w;
      if (roll <= 0) { chosenList = list; break; }
    }
    wonItem = chosenList[Math.floor(Math.random() * chosenList.length)];
  } else {
    duplicateBonus = JACKPOT_BONUS;
  }

  // Build 8 exciting visual slices for the spinning wheel
  const targetSlice = wonItem || JACKPOT_SLICE;
  const decoys = [];
  const used = new Set([targetSlice.id]);
  const pickFrom = list => {
    const cands = list.filter(x => !used.has(x.id));
    if (!cands.length) return null;
    const it = cands[Math.floor(Math.random() * cands.length)];
    used.add(it.id);
    return it;
  };
  const coatPool = items.filter(i => i.slot === 'coat' && i.price > 0);
  // Guarantee at least one Chí Tôn, one Tuyệt Sắc, one Truyền Thuyết on the wheel for drama
  for (const r of ['supreme', 'collab', 'mythic', 'legend', 'epic', 'mythic', 'legend']) {
    if (decoys.length >= 7) break;
    const picked = pickFrom(coatPool.filter(i => i.rarity === r)) || pickFrom(coatPool);
    if (picked) decoys.push(picked);
  }
  while (decoys.length < 7) {
    const picked = pickFrom(items);
    if (!picked) break;
    decoys.push(picked);
  }
  const winIndex = Math.floor(Math.random() * 8);
  const wheelItems = [];
  let di = 0;
  for (let i = 0; i < 8; i++) {
    const it = i === winIndex ? targetSlice : decoys[di++];
    wheelItems.push({ id: it.id, name: it.name, slot: it.slot, style: it.style, color: it.color, accent: it.accent, rarity: it.rarity, desc: it.desc });
  }
  return { item: wonItem, duplicateBonus, winIndex, wheelItems };
}

function validateBotPayload(id, b) {
  if (b.owner !== id) fail('Phiên người chơi đã thay đổi.', 409);
  if (!/^[a-f0-9-]{36}$/i.test(b.localId) || !MAPS.some(m => m.id === b.mapId)
    || !Array.isArray(b.score) || b.score.length !== 2
    || !b.score.every(x => Number.isInteger(x) && x >= 0 && x <= 5)
    || ![0, 1].includes(b.winner) || b.score[b.winner] <= b.score[1 - b.winner]) {
    fail('Kết quả đấu máy chưa hợp lệ.');
  }
  const when = Date.parse(b.playedAt);
  if (!Number.isFinite(when) || when > Date.now() + 300000) fail('Ngày đấu chưa hợp lệ.');
  return new Date(when).toISOString();
}
export const DAILY_QUESTS = Object.freeze([
  { id: 'win2', title: 'Thắng 2 trận bất kỳ', target: 2, coins: 60, xp: 30 },
  { id: 'rally6', title: 'Đạt chuỗi chạm (rally) từ 6+', target: 1, coins: 50, xp: 25 },
  { id: 'ult2', title: 'Tung Tuyệt Chiêu 2 lần', target: 2, coins: 50, xp: 25 },
]);
function storyReward(b) {
  const st = STORY_CHAPTERS.find(c => c.stage === b.storyStage && c.mapId === b.mapId);
  if (!st || b.winner !== 0) return { coins: 0, xp: 0 };
  const coins = st.rewardCoins + (b.missionDone === true ? (st.mission?.bonusCoins || 0) : 0);
  return { coins, xp: 45 };
}

export function openStore(file) {
  mkdirSync(dirname(file), {recursive:true});
  const db = new DatabaseSync(file);
  db.exec(`PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY, name TEXT NOT NULL, username TEXT UNIQUE, secret TEXT, coins INTEGER NOT NULL DEFAULT 55 CHECK(coins>=0), xp INTEGER NOT NULL DEFAULT 0, spins INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS inventory(user_id TEXT REFERENCES users,item_id TEXT, PRIMARY KEY(user_id,item_id));
    CREATE TABLE IF NOT EXISTS outfits(user_id TEXT REFERENCES users,slot TEXT,item_id TEXT, PRIMARY KEY(user_id,slot));
    CREATE TABLE IF NOT EXISTS matches(id TEXT PRIMARY KEY, map TEXT NOT NULL, rules INTEGER NOT NULL, finished TEXT NOT NULL, reason TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS results(match_id TEXT REFERENCES matches,user_id TEXT REFERENCES users,opponent TEXT,scored INTEGER,against INTEGER,won INTEGER,coins INTEGER,xp INTEGER, PRIMARY KEY(match_id,user_id));
    CREATE INDEX IF NOT EXISTS history_user ON results(user_id);
    CREATE TABLE IF NOT EXISTS bot_history(user_id TEXT REFERENCES users,local_id TEXT,map TEXT,scored INTEGER,against INTEGER,won INTEGER,played_at TEXT,PRIMARY KEY(user_id,local_id));
    CREATE TABLE IF NOT EXISTS daily_claims(user_id TEXT REFERENCES users,claim_key TEXT,PRIMARY KEY(user_id,claim_key));
  `);
  const cols = db.prepare('PRAGMA table_info(users)').all();
  if (!cols.some(c => c.name === 'spins')) db.exec('ALTER TABLE users ADD COLUMN spins INTEGER NOT NULL DEFAULT 0');
  db.prepare('DELETE FROM sessions WHERE expires<?').run(Date.now());
  const get=(sql,...args)=>db.prepare(sql).get(...args);
  const run=(sql,...args)=>db.prepare(sql).run(...args);
  const all=(sql,...args)=>db.prepare(sql).all(...args);
  function atomic(fn) {db.exec('BEGIN IMMEDIATE');try {const v=fn();db.exec('COMMIT');return v;}catch(e){db.exec('ROLLBACK');throw e;}}
  function user(id) {return formatUser(get('SELECT id,name,username,coins,xp,spins FROM users WHERE id=?',id));}
  function guest(name) {
    const id=randomUUID();atomic(()=>{
      run('INSERT INTO users(id,name) VALUES(?,?)',id,name);
      for(const it of starterItems) {
        run('INSERT INTO inventory VALUES(?,?)',id,it.id);run('INSERT INTO outfits VALUES(?,?,?)',id,it.slot,it.id);
      }
    });return id;
  }
  const equipped=id=>Object.fromEntries(all('SELECT slot,item_id FROM outfits WHERE user_id=?',id).map(r=>[r.slot,r.item_id]));
  const todayClaims=id=>{const pre=new Date().toISOString().slice(0,10)+':';return all('SELECT claim_key FROM daily_claims WHERE user_id=? AND claim_key LIKE ?',id,pre+'%').map(r=>r.claim_key.slice(pre.length));};
  function profile(id){return {user:id?user(id):null,inventory:id?all('SELECT item_id FROM inventory WHERE user_id=?',id).map(r=>r.item_id):[],items,equipped:id?equipped(id):{},dailyQuests:DAILY_QUESTS,dailyClaims:id?todayClaims(id):[]};}
  async function register(id,username,password,name){
    if(!/^[a-z0-9_]{3,24}$/.test(username)||typeof password!=='string'||password.length<8||password.length>128)fail('Tên tài khoản cần 3–24 ký tự a–z, 0–9 hoặc _. Mật khẩu cần 8–128 ký tự.');
    if(id&&!user(id)?.guest)fail('Bạn đã có tài khoản.');
    const salt=randomBytes(16).toString('hex'),key=await derive(password,salt,64);
    return atomic(()=>{if(get('SELECT id FROM users WHERE username=?',username))fail('Tên tài khoản đã có người dùng.',409);
      if(!id)fail('Vui lòng tạo biệt danh trước.');if(!user(id)?.guest)fail('Tài khoản đã được liên kết.');
      run('UPDATE users SET username=?,secret=?,name=? WHERE id=?',username,salt+'.'+key.toString('hex'),name,id);
      run('DELETE FROM sessions WHERE user_id=?',id);return id;});
  }
  async function login(username,password){if(typeof password!=='string'||password.length>128)fail('Sai thông tin đăng nhập.',401);
    const row=get('SELECT id,secret FROM users WHERE username=?',username);
    const [salt,k]=(row?.secret||('0'.repeat(32)+'.'+'0'.repeat(128))).split('.');
    const actual=await derive(password,salt,64);
    if(!timingSafeEqual(actual,Buffer.from(k,'hex'))||!row)fail('Sai thông tin đăng nhập.',401);return row.id;
  }
  function session(id){const t=randomBytes(32).toString('hex');run('INSERT INTO sessions VALUES(?,?,?)',hash(t),id,Date.now()+30*86400000);return t;}
  function fromToken(t){return t?get('SELECT user_id FROM sessions WHERE token=? AND expires>?',hash(t),Date.now())?.user_id:null;}
  function revoke(t){if(t)run('DELETE FROM sessions WHERE token=?',hash(t));}
  function shop(id,itemId,buy){const it=items.find(i=>i.id===itemId);if(!it)fail('Không tìm thấy vật phẩm.');
    atomic(()=>{let owned=get('SELECT 1 FROM inventory WHERE user_id=? AND item_id=?',id,it.id);
      if(!owned){if(!buy)fail('Bạn chưa sở hữu món này.');if(it.level>user(id).level)fail('Chưa đủ cấp.');
        if(!run('UPDATE users SET coins=coins-? WHERE id=? AND coins>=?',it.price,id,it.price).changes)fail('Chưa đủ xu.');
        run('INSERT INTO inventory VALUES(?,?)',id,it.id);}
      run('INSERT OR REPLACE INTO outfits VALUES(?,?,?)',id,it.slot,it.id);
    });return profile(id);
  }
  function unequip(id,slot){
    if(!['hat','aura'].includes(slot))fail('Chỉ có thể tháo Mũ & Đầu hoặc Hào quang.');
    run('DELETE FROM outfits WHERE user_id=? AND slot=?',id,slot);
    return profile(id);
  }
  function equipSet(id,itemIds){
    if(!Array.isArray(itemIds)||!itemIds.length||itemIds.length>8)fail('Danh sách trang bị chưa hợp lệ.');
    atomic(()=>{
      for(const itemId of itemIds){
        const it=items.find(i=>i.id===itemId);
        if(!it)fail('Không tìm thấy vật phẩm.');
        if(!get('SELECT 1 FROM inventory WHERE user_id=? AND item_id=?',id,it.id))fail('Bạn chưa sở hữu '+it.name+'.');
        run('INSERT OR REPLACE INTO outfits VALUES(?,?,?)',id,it.slot,it.id);
      }
    });
    return profile(id);
  }
  function finish(id,state,players,reason,rules){
    atomic(()=>{if(!run('INSERT OR IGNORE INTO matches VALUES(?,?,?,?,?)',id,state.mapId,rules,new Date().toISOString(),reason).changes)return;
      players.forEach((p,i)=>{
        const team=i%2, won=state.winner===team, regular=reason==='goal', coins=regular?(won?18:6):0, xp=regular?(won?40:18):0, spinAdd=regular?1:0;
        const opps=players.filter((_,j)=>j%2!==team).map(x=>x.name).join(' & ')||'Đối thủ';
        run('INSERT INTO results VALUES(?,?,?,?,?,?,?,?)',id,p.id,opps,state.score[team],state.score[1-team],+won,coins,xp);
        run('UPDATE users SET coins=coins+?,xp=xp+?,spins=spins+? WHERE id=?',coins,xp,spinAdd,p.id);
        for(const it of items.filter(it=>it.level&&it.level<=user(p.id).level))run('INSERT OR IGNORE INTO inventory VALUES(?,?)',p.id,it.id);
      });
    });
  }
  function botResult(id,b){
    const iso=validateBotPayload(id,b);
    const res=run('INSERT OR IGNORE INTO bot_history VALUES(?,?,?,?,?,?,?)',id,b.localId,b.mapId,b.score[0],b.score[1],+(b.winner===0),iso);
    if(res.changes){
      const rw=storyReward(b);
      run('UPDATE users SET coins=coins+?,xp=xp+?,spins=spins+1 WHERE id=?',rw.coins,rw.xp,id);
      if(rw.xp){
        const cur=user(id);
        for(const it of items.filter(it=>it.level&&cur&&it.level<=cur.level))run('INSERT OR IGNORE INTO inventory VALUES(?,?)',id,it.id);
      }
    }
  }
  function spinWheel(id){
    const outcome=atomic(()=>{
      if(!run('UPDATE users SET spins=spins-1 WHERE id=? AND spins>=1',id).changes)fail('Bạn chưa có lượt quay! Hãy đấu xong 1 ván để nhận lượt quay miễn phí.',400);
      const owned=all('SELECT item_id FROM inventory WHERE user_id=?',id).map(r=>r.item_id);
      const pick=pickWheelReward(owned);
      if(pick.item){
        run('INSERT OR IGNORE INTO inventory VALUES(?,?)',id,pick.item.id);
      }else if(pick.duplicateBonus){
        run('UPDATE users SET coins=coins+? WHERE id=?',pick.duplicateBonus,id);
      }
      return pick;
    });
    return { ...outcome, profile: profile(id) };
  }
  async function ensureShowcaseAccount(){
    let firstId=null;
    for(const acc of VIP_SHOWCASES){
      const existing=get('SELECT id,coins,spins FROM users WHERE username=?',acc.username);
      if(!existing){
        const id=randomUUID(), salt=randomBytes(16).toString('hex'), key=await derive(acc.defaultPassword,salt,64);
        atomic(()=>{
          run('INSERT INTO users(id,name,username,secret,coins,xp,spins) VALUES(?,?,?,?,?,?,?)',id,acc.name,acc.username,salt+'.'+key.toString('hex'),9999,9999,15);
          for(const it of items)run('INSERT OR IGNORE INTO inventory VALUES(?,?)',id,it.id);
          for(const [slot,itemId] of Object.entries(acc.outfit))run('INSERT OR REPLACE INTO outfits VALUES(?,?,?)',id,slot,itemId);
        });
        if(!firstId)firstId=id;
        continue;
      }
      atomic(()=>{
        for(const it of items)run('INSERT OR IGNORE INTO inventory VALUES(?,?)',existing.id,it.id);
        if(existing.coins<9999||existing.spins<10){
          run('UPDATE users SET coins=MAX(coins,9999),spins=MAX(spins,10) WHERE id=?',existing.id);
        }
      });
      if(!firstId)firstId=existing.id;
    }
    return firstId;
  }
  function claimQuest(id,questId){
    const q=DAILY_QUESTS.find(x=>x.id===questId);
    if(!q)fail('Nhiệm vụ không tồn tại.');
    const key=new Date().toISOString().slice(0,10)+':'+q.id;
    const res=run('INSERT OR IGNORE INTO daily_claims VALUES(?,?)',id,key);
    if(!res.changes)fail('Bạn đã nhận thưởng nhiệm vụ này hôm nay rồi.',409);
    run('UPDATE users SET coins=coins+?,xp=xp+? WHERE id=?',q.coins,q.xp,id);
    const cur=user(id);
    for(const it of items.filter(it=>it.level&&cur&&it.level<=cur.level))run('INSERT OR IGNORE INTO inventory VALUES(?,?)',id,it.id);
    return profile(id);
  }
  function history(id){return all(`SELECT m.id,m.map as mapId,m.finished as playedAt,m.reason,r.opponent,r.scored,r.against,r.won,r.coins,r.xp,'online' as mode FROM results r JOIN matches m ON m.id=r.match_id WHERE r.user_id=?
    UNION ALL SELECT local_id,map,played_at,'practice','Máy',scored,against,won,0,0,'bot' FROM bot_history WHERE user_id=? ORDER BY playedAt DESC LIMIT 60`,id,id);}
  return {kind:'sqlite',db,close:()=>db.close(),user,guest,profile,register,login,session,fromToken,revoke,shop,unequip,equipSet,finish,botResult,spinWheel,ensureShowcaseAccount,claimQuest,history};
}

export async function openPostgresStore(connectionString, opts = {}) {
  const isLocal = /localhost|127\.0\.0\.1/.test(connectionString || '');
  const pool = opts.pool || new Pool({
    connectionString,
    ssl: isLocal ? false : { rejectUnauthorized: false },
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 15000,
  });

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users(
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      username TEXT UNIQUE,
      secret TEXT,
      coins INTEGER NOT NULL DEFAULT 55 CHECK(coins>=0),
      xp INTEGER NOT NULL DEFAULT 0,
      spins INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS sessions(
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires BIGINT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS inventory(
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      item_id TEXT NOT NULL,
      PRIMARY KEY(user_id, item_id)
    );
    CREATE TABLE IF NOT EXISTS outfits(
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      slot TEXT NOT NULL,
      item_id TEXT NOT NULL,
      PRIMARY KEY(user_id, slot)
    );
    CREATE TABLE IF NOT EXISTS matches(
      id TEXT PRIMARY KEY,
      map TEXT NOT NULL,
      rules INTEGER NOT NULL,
      finished TEXT NOT NULL,
      reason TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS results(
      match_id TEXT NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      opponent TEXT,
      scored INTEGER,
      against INTEGER,
      won INTEGER,
      coins INTEGER,
      xp INTEGER,
      PRIMARY KEY(match_id, user_id)
    );
    CREATE INDEX IF NOT EXISTS history_user ON results(user_id);
    CREATE TABLE IF NOT EXISTS bot_history(
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      local_id TEXT NOT NULL,
      map TEXT,
      scored INTEGER,
      against INTEGER,
      won INTEGER,
      played_at TEXT,
      PRIMARY KEY(user_id, local_id)
    );
    CREATE TABLE IF NOT EXISTS daily_claims(
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      claim_key TEXT NOT NULL,
      PRIMARY KEY(user_id, claim_key)
    );
  `);
  await pool.query('ALTER TABLE users ADD COLUMN IF NOT EXISTS spins INTEGER NOT NULL DEFAULT 0');
  await pool.query('DELETE FROM sessions WHERE expires < $1', [Date.now()]);

  async function atomic(fn) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const result = await fn(client);
      await client.query('COMMIT');
      return result;
    } catch (e) {
      await client.query('ROLLBACK').catch(() => {});
      throw e;
    } finally {
      client.release();
    }
  }

  const getUser = async (q, id) => {
    const { rows } = await q.query('SELECT id,name,username,coins,xp,spins FROM users WHERE id=$1', [id]);
    return formatUser(rows[0]);
  };
  const user = id => getUser(pool, id);

  async function guest(name) {
    const id = randomUUID();
    await atomic(async c => {
      await c.query('INSERT INTO users(id,name) VALUES($1,$2)', [id, name]);
      for (const it of starterItems) {
        await c.query('INSERT INTO inventory(user_id,item_id) VALUES($1,$2)', [id, it.id]);
        await c.query('INSERT INTO outfits(user_id,slot,item_id) VALUES($1,$2,$3)', [id, it.slot, it.id]);
      }
    });
    return id;
  }

  async function profile(id) {
    if (!id) return { user: null, inventory: [], items, equipped: {}, dailyQuests: DAILY_QUESTS, dailyClaims: [] };
    const pre = new Date().toISOString().slice(0, 10) + ':';
    const [u, inv, out, cl] = await Promise.all([
      user(id),
      pool.query('SELECT item_id FROM inventory WHERE user_id=$1', [id]),
      pool.query('SELECT slot,item_id FROM outfits WHERE user_id=$1', [id]),
      pool.query('SELECT claim_key FROM daily_claims WHERE user_id=$1 AND claim_key LIKE $2', [id, pre + '%']),
    ]);
    return {
      user: u,
      inventory: inv.rows.map(r => r.item_id),
      items,
      equipped: Object.fromEntries(out.rows.map(r => [r.slot, r.item_id])),
      dailyQuests: DAILY_QUESTS,
      dailyClaims: cl.rows.map(r => r.claim_key.slice(pre.length)),
    };
  }

  async function register(id, username, password, name) {
    if (!/^[a-z0-9_]{3,24}$/.test(username) || typeof password !== 'string' || password.length < 8 || password.length > 128) {
      fail('Tên tài khoản cần 3–24 ký tự a–z, 0–9 hoặc _. Mật khẩu cần 8–128 ký tự.');
    }
    if (id && !(await user(id))?.guest) fail('Bạn đã có tài khoản.');
    const salt = randomBytes(16).toString('hex'), key = await derive(password, salt, 64);
    try {
      return await atomic(async c => {
        const dup = await c.query('SELECT id FROM users WHERE username=$1', [username]);
        if (dup.rows.length) fail('Tên tài khoản đã có người dùng.', 409);
        if (!id) fail('Vui lòng tạo biệt danh trước.');
        const cur = await getUser(c, id);
        if (!cur?.guest) fail('Tài khoản đã được liên kết.');
        await c.query('UPDATE users SET username=$1,secret=$2,name=$3 WHERE id=$4', [username, salt + '.' + key.toString('hex'), name, id]);
        await c.query('DELETE FROM sessions WHERE user_id=$1', [id]);
        return id;
      });
    } catch (e) {
      if (e?.code === '23505') fail('Tên tài khoản đã có người dùng.', 409);
      throw e;
    }
  }

  async function login(username, password) {
    if (typeof password !== 'string' || password.length > 128) fail('Sai thông tin đăng nhập.', 401);
    const { rows } = await pool.query('SELECT id,secret FROM users WHERE username=$1', [username]);
    const row = rows[0];
    const [salt, k] = (row?.secret || ('0'.repeat(32) + '.' + '0'.repeat(128))).split('.');
    const actual = await derive(password, salt, 64);
    if (!timingSafeEqual(actual, Buffer.from(k, 'hex')) || !row) fail('Sai thông tin đăng nhập.', 401);
    return row.id;
  }

  async function session(id) {
    const t = randomBytes(32).toString('hex');
    await pool.query('INSERT INTO sessions(token,user_id,expires) VALUES($1,$2,$3)', [hash(t), id, Date.now() + 30 * 86400000]);
    return t;
  }

  async function fromToken(t) {
    if (!t) return null;
    const { rows } = await pool.query('SELECT user_id FROM sessions WHERE token=$1 AND expires>$2', [hash(t), Date.now()]);
    return rows[0]?.user_id || null;
  }

  async function revoke(t) {
    if (t) await pool.query('DELETE FROM sessions WHERE token=$1', [hash(t)]);
  }

  async function shop(id, itemId, buy) {
    const it = items.find(i => i.id === itemId);
    if (!it) fail('Không tìm thấy vật phẩm.');
    await atomic(async c => {
      const owned = await c.query('SELECT 1 FROM inventory WHERE user_id=$1 AND item_id=$2', [id, it.id]);
      if (!owned.rows.length) {
        if (!buy) fail('Bạn chưa sở hữu món này.');
        const cur = await getUser(c, id);
        if (!cur || it.level > cur.level) fail('Chưa đủ cấp.');
        const paid = await c.query('UPDATE users SET coins=coins-$1 WHERE id=$2 AND coins>=$1', [it.price, id]);
        if (!paid.rowCount) fail('Chưa đủ xu.');
        await c.query('INSERT INTO inventory(user_id,item_id) VALUES($1,$2) ON CONFLICT DO NOTHING', [id, it.id]);
      }
      await c.query(
        'INSERT INTO outfits(user_id,slot,item_id) VALUES($1,$2,$3) ON CONFLICT (user_id,slot) DO UPDATE SET item_id=EXCLUDED.item_id',
        [id, it.slot, it.id]
      );
    });
    return profile(id);
  }

  async function unequip(id, slot) {
    if (!['hat', 'aura'].includes(slot)) fail('Chỉ có thể tháo Mũ & Đầu hoặc Hào quang.');
    await pool.query('DELETE FROM outfits WHERE user_id=$1 AND slot=$2', [id, slot]);
    return profile(id);
  }

  async function equipSet(id, itemIds) {
    if (!Array.isArray(itemIds) || !itemIds.length || itemIds.length > 8) fail('Danh sách trang bị chưa hợp lệ.');
    await atomic(async c => {
      for (const itemId of itemIds) {
        const it = items.find(i => i.id === itemId);
        if (!it) fail('Không tìm thấy vật phẩm.');
        const owned = await c.query('SELECT 1 FROM inventory WHERE user_id=$1 AND item_id=$2', [id, it.id]);
        if (!owned.rows.length) fail('Bạn chưa sở hữu ' + it.name + '.');
        await c.query(
          'INSERT INTO outfits(user_id,slot,item_id) VALUES($1,$2,$3) ON CONFLICT (user_id,slot) DO UPDATE SET item_id=EXCLUDED.item_id',
          [id, it.slot, it.id]
        );
      }
    });
    return profile(id);
  }

  async function finish(id, state, players, reason, rules) {
    await atomic(async c => {
      const ins = await c.query(
        'INSERT INTO matches(id,map,rules,finished,reason) VALUES($1,$2,$3,$4,$5) ON CONFLICT (id) DO NOTHING',
        [id, state.mapId, rules, new Date().toISOString(), reason]
      );
      if (!ins.rowCount) return;
      for (let i = 0; i < players.length; i++) {
        const p = players[i];
        const team = i % 2, won = state.winner === team, regular = reason === 'goal';
        const coins = regular ? (won ? 18 : 6) : 0;
        const xp = regular ? (won ? 40 : 18) : 0;
        const spinAdd = regular ? 1 : 0;
        const opps = players.filter((_, j) => j % 2 !== team).map(x => x.name).join(' & ') || 'Đối thủ';
        await c.query(
          'INSERT INTO results(match_id,user_id,opponent,scored,against,won,coins,xp) VALUES($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT DO NOTHING',
          [id, p.id, opps, state.score[team], state.score[1 - team], +won, coins, xp]
        );
        await c.query('UPDATE users SET coins=coins+$1,xp=xp+$2,spins=spins+$3 WHERE id=$4', [coins, xp, spinAdd, p.id]);
        const cur = await getUser(c, p.id);
        for (const it of items.filter(it => it.level && cur && it.level <= cur.level)) {
          await c.query('INSERT INTO inventory(user_id,item_id) VALUES($1,$2) ON CONFLICT DO NOTHING', [p.id, it.id]);
        }
      }
    });
  }

  async function botResult(id, b) {
    const iso = validateBotPayload(id, b);
    const ins = await pool.query(
      'INSERT INTO bot_history(user_id,local_id,map,scored,against,won,played_at) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT DO NOTHING',
      [id, b.localId, b.mapId, b.score[0], b.score[1], +(b.winner === 0), iso]
    );
    if (ins.rowCount) {
      const rw = storyReward(b);
      await pool.query('UPDATE users SET coins=coins+$1,xp=xp+$2,spins=spins+1 WHERE id=$3', [rw.coins, rw.xp, id]);
      if (rw.xp) {
        const cur = await getUser(pool, id);
        for (const it of items.filter(it => it.level && cur && it.level <= cur.level)) {
          await pool.query('INSERT INTO inventory(user_id,item_id) VALUES($1,$2) ON CONFLICT DO NOTHING', [id, it.id]);
        }
      }
    }
  }

  async function spinWheel(id) {
    const outcome = await atomic(async c => {
      const dec = await c.query('UPDATE users SET spins=spins-1 WHERE id=$1 AND spins>=1', [id]);
      if (!dec.rowCount) fail('Bạn chưa có lượt quay! Hãy đấu xong 1 ván để nhận lượt quay miễn phí.', 400);
      const { rows } = await c.query('SELECT item_id FROM inventory WHERE user_id=$1', [id]);
      const pick = pickWheelReward(rows.map(r => r.item_id));
      if (pick.item) {
        await c.query('INSERT INTO inventory(user_id,item_id) VALUES($1,$2) ON CONFLICT DO NOTHING', [id, pick.item.id]);
      } else if (pick.duplicateBonus) {
        await c.query('UPDATE users SET coins=coins+$1 WHERE id=$2', [pick.duplicateBonus, id]);
      }
      return pick;
    });
    return { ...outcome, profile: await profile(id) };
  }

  async function ensureShowcaseAccount() {
    for (const acc of VIP_SHOWCASES) {
      const { rows } = await pool.query('SELECT id,coins,spins FROM users WHERE username=$1', [acc.username]);
      if (!rows.length) {
        const id = randomUUID(), salt = randomBytes(16).toString('hex'), key = await derive(acc.defaultPassword, salt, 64);
        await atomic(async c => {
          await c.query(
            'INSERT INTO users(id,name,username,secret,coins,xp,spins) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT (username) DO NOTHING',
            [id, acc.name, acc.username, salt + '.' + key.toString('hex'), 9999, 9999, 15]
          );
          const cur = await c.query('SELECT id FROM users WHERE username=$1', [acc.username]);
          const uid = cur.rows[0]?.id || id;
          for (const it of items) {
            await c.query('INSERT INTO inventory(user_id,item_id) VALUES($1,$2) ON CONFLICT DO NOTHING', [uid, it.id]);
          }
          for (const [slot, itemId] of Object.entries(acc.outfit)) {
            await c.query('INSERT INTO outfits(user_id,slot,item_id) VALUES($1,$2,$3) ON CONFLICT (user_id,slot) DO NOTHING', [uid, slot, itemId]);
          }
        });
        continue;
      }
      const existing = rows[0];
      await atomic(async c => {
        for (const it of items) {
          await c.query('INSERT INTO inventory(user_id,item_id) VALUES($1,$2) ON CONFLICT DO NOTHING', [existing.id, it.id]);
        }
        if (existing.coins < 9999 || existing.spins < 10) {
          await c.query('UPDATE users SET coins=GREATEST(coins,9999),spins=GREATEST(spins,10) WHERE id=$1', [existing.id]);
        }
      });
    }
  }

  async function claimQuest(id, questId) {
    const q = DAILY_QUESTS.find(x => x.id === questId);
    if (!q) fail('Nhiệm vụ không tồn tại.');
    const key = new Date().toISOString().slice(0, 10) + ':' + q.id;
    const ins = await pool.query('INSERT INTO daily_claims(user_id,claim_key) VALUES($1,$2) ON CONFLICT DO NOTHING', [id, key]);
    if (!ins.rowCount) fail('Bạn đã nhận thưởng nhiệm vụ này hôm nay rồi.', 409);
    await pool.query('UPDATE users SET coins=coins+$1,xp=xp+$2 WHERE id=$3', [q.coins, q.xp, id]);
    const cur = await getUser(pool, id);
    for (const it of items.filter(it => it.level && cur && it.level <= cur.level)) {
      await pool.query('INSERT INTO inventory(user_id,item_id) VALUES($1,$2) ON CONFLICT DO NOTHING', [id, it.id]);
    }
    return profile(id);
  }

  async function history(id) {
    const { rows } = await pool.query(`
      SELECT id,"mapId","playedAt",reason,opponent,scored,against,won,coins,xp,mode FROM (
        SELECT m.id,m.map AS "mapId",m.finished AS "playedAt",m.reason,r.opponent,r.scored,r.against,r.won,r.coins,r.xp,'online' AS mode
        FROM results r JOIN matches m ON m.id=r.match_id WHERE r.user_id=$1
        UNION ALL
        SELECT local_id AS id,map AS "mapId",played_at AS "playedAt",'practice' AS reason,'Máy' AS opponent,scored,against,won,0 AS coins,0 AS xp,'bot' AS mode
        FROM bot_history WHERE user_id=$1
      ) h ORDER BY "playedAt" DESC LIMIT 60`, [id]);
    return rows;
  }

  return { kind: 'postgres', pool, close: () => pool.end(), user, guest, profile, register, login, session, fromToken, revoke, shop, unequip, equipSet, finish, botResult, spinWheel, ensureShowcaseAccount, claimQuest, history };
}

export async function createStore({ databaseUrl, dbPath }) {
  const url = String(databaseUrl || '').trim();
  const store = url ? await openPostgresStore(url) : openStore(dbPath);
  await store.ensureShowcaseAccount();
  return store;
}
