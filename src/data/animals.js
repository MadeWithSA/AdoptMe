const P=id=>`https://images.unsplash.com/photo-${id}?w=800&q=80`;
const PID=[0,'1552053831-71594a27632d','1514888286974-6c03e2ca1dba','1585110396000-c9ffd4e4b308','1552728089-57bdde30beb3','1583511655857-d19b40a7a54e','1573865526739-10659fec78a5','1425082661705-1834bfd09dca','1589941013453-ec89f33b5e95','1533738363-b7f9aef128ce','1612536057832-2ff7ead58194','1612024782955-49fae79e42bb','1591769225440-811ad7d6eab3','1574158622682-e40e69881006','1535241749838-299277b6305f','1593134257782-e89567b7718a','1513245543132-31f507417b26','1584553421349-3557471bed79','1537151608828-ea2b11777ee8','1548767797-d8c844163c4c','1513360371669-4adf3dd7dff8','1437622368342-7a3d73a34c8f','1605568427561-40dd23c2acea','1526336024174-e58f5cdd8e13','1591382386627-349b692688ff','1516734212186-a967f81ad0d7'];
const SPG={dog:'dog',cat:'cat',rabbit:'rodent',hamster:'rodent',guinea:'rodent',bird:'bird',turtle:'exotic',hedgehog:'exotic',ferret:'exotic'};
const T={
dog:{d:['Энергичный и преданный друг: любит прогулки и внимание семьи, знает базовые команды.','Baquvvat va sadoqatli do‘st: sayrni va oila e’tiborini yaxshi ko‘radi, asosiy buyruqlarni biladi.','An energetic, devoted friend who loves walks and family attention and knows basic commands.'],c:[['Прогулки 2 раза в день','Шерсть расчёсывать раз в неделю'],['Kuniga 2 marta sayr','Junni haftada bir tarash'],['Two walks a day','Brush the coat weekly']]},
cat:{d:['Мягкий и независимый компаньон: приучен к лотку и когтеточке, любит тёплые колени.','Yumshoq va mustaqil hamroh: lotok va tirnoqtarashga o‘rgangan, issiq tizzalarni yaxshi ko‘radi.','A gentle, independent companion, litter-trained, who loves warm laps.'],c:[['Лоток чистить ежедневно','Когтеточка и игры каждый день'],['Lotokni har kuni tozalash','Har kuni tirnoqtarash va o‘yinlar'],['Scoop the litter daily','Daily scratching post and play']]},
rodent:{d:['Тихий и милый малыш: быстро привыкает к рукам, отлично подходит для первого питомца.','Sokin va yoqimli bola: qo‘lga tez o‘rganadi, birinchi uy hayvoni sifatida a’lo.','A quiet, sweet little one that bonds quickly, ideal as a first pet.'],c:[['Просторная клетка и свежее сено','Свежая вода каждый день'],['Keng qafas va yangi pichan','Har kuni toza suv'],['Roomy cage and fresh hay','Fresh water every day']]},
bird:{d:['Яркий и общительный певец: учится повторять слова и звуки, любит компанию.','Yorqin va ijtimoiy qo‘shiqchi: so‘z va tovushlarni takrorlashni o‘rganadi, jamoani yaxshi ko‘radi.','A bright, social singer who learns to mimic words and loves company.'],c:[['Просторная клетка, игрушки','Выпускать полетать каждый день'],['Keng qafas va o‘yinchoqlar','Har kuni uchirib turish'],['Large cage with toys','Free flight time daily']]},
exotic:{d:['Необычный и любознательный житель: нужен тёплый уголок и немного терпения.','Noodatiy va qiziquvchan: iliq burchak va biroz sabr kerak.','An unusual, curious companion that needs a warm corner and a little patience.'],c:[['Поддерживать тепло и влажность','Специальный корм по рациону'],['Issiqlik va namlikni saqlash','Maxsus ozuqa'],['Keep warmth and humidity steady','Species-specific diet']]}};
// id, 'ru|uz|en', species, breed, age(months), gender, kg, usd, free, vaccinated, sterilized, traits, activity, friendliness
const R=[
[1,'Арчи|Archi|Archie','dog','Золотистый ретривер',24,'m',29,0,1,1,1,['loyal','playful','smart'],85,98],
[2,'Луна|Luna|Luna','cat','Британская короткошерстная',18,'f',4.5,160,0,1,1,['calm','affectionate'],30,82],
[3,'Снежок|Qorbo‘ron|Snowy','rabbit','Карликовый баран',8,'m',1.6,45,0,1,0,['shy','calm'],40,70],
[4,'Рио|Rio|Rio','bird','Волнистый попугай',10,'m',.04,30,0,1,0,['smart','energetic'],70,75],
[5,'Бруно|Bruno|Bruno','dog','Французский бульдог',30,'m',12,0,1,1,1,['affectionate','calm','playful'],45,92],
[6,'Мия|Miya|Mia','cat','Шотландская вислоухая',12,'f',3.8,140,0,1,1,['calm','curious'],35,85],
[7,'Персик|Shaftoli|Peach','hamster','Сирийский хомяк',4,'f',.15,0,1,0,0,['curious','energetic'],75,55],
[8,'Рекс|Reks|Rex','dog','Немецкая овчарка',48,'m',34,120,0,1,1,['loyal','smart','energetic'],92,80],
[9,'Симба|Simba|Simba','cat','Мейн-кун',40,'m',7,0,1,1,1,['affectionate','calm'],45,90],
[10,'Чарли|Charli|Charlie','dog','Вельш-корги пемброк',20,'m',11,260,0,1,1,['playful','energetic','smart'],80,88],
[11,'Коко|Koko|Coco','bird','Корелла',14,'f',.09,0,1,0,0,['affectionate','curious'],65,85],
[12,'Белла|Bella|Bella','dog','Лабрадор-ретривер',18,'f',25,0,1,1,1,['playful','loyal'],88,97],
[13,'Оливер|Oliver|Oliver','cat','Рыжий табби',24,'m',5,0,1,1,1,['playful','curious'],70,90],
[14,'Карамелька|Karamelka|Caramel','rabbit','Нидерландский карлик',6,'f',1,40,0,1,0,['curious','shy'],55,72],
[15,'Джек|Jek|Jack','dog','Джек-рассел-терьер',22,'m',7,0,1,1,1,['energetic','smart','playful'],98,85],
[16,'Хлоя|Xloya|Chloe','cat','Сиамская кошка',16,'f',3.5,150,0,1,1,['smart','curious'],60,75],
[17,'Соник|Sonik|Sonic','hedgehog','Африканский карликовый еж',7,'m',.4,0,1,0,0,['shy','curious'],50,45],
[18,'Бадди|Baddi|Buddy','dog','Бигль',26,'m',12,220,0,1,1,['curious','playful'],82,90],
[19,'Дейзи|Deyzi|Daisy','guinea','Морская свинка',9,'f',1,0,1,0,0,['calm','affectionate'],35,88],
[20,'Лео|Leo|Leo','cat','Бенгальская кошка',20,'m',5.5,300,0,1,1,['energetic','smart'],90,70],
[21,'Торти|Torti|Tortie','turtle','Среднеазиатская черепаха',60,'f',1.2,35,0,0,0,['calm','shy'],15,40],
[22,'Скай|Skay|Sky','dog','Сибирский хаски',30,'f',22,0,1,1,1,['energetic','loyal'],95,85],
[23,'Нала|Nala|Nala','cat','Сфинкс',14,'f',3.6,350,0,1,1,['affectionate','curious'],40,95],
[24,'Локи|Loki|Loki','ferret','Декоративный хорёк',12,'m',1.4,0,1,1,0,['playful','curious','energetic'],95,78],
[25,'Молли|Molli|Molly','dog','Пудель той',36,'f',3,200,0,1,1,['smart','affectionate'],60,90]];
export const animals=R.map(([id,nm,species,breed,age,gender,weight,usd,free,v,s,character,activity,friendliness])=>{
 const [ru,uz,en]=nm.split('|');const g=SPG[species];const M=T[g];
 return {id,name:{ru,uz,en},species,group:g,breed,age,gender,weight,price:{usd,uzs:usd*12700},isAdoptionFree:!!free,vaccinated:!!v,sterilized:!!s,chipped:!!v,documents:!free,character,
  description:{ru:`${ru} — ${breed}. ${M.d[0]}`,uz:`${uz} — ${breed}. ${M.d[1]}`,en:`${en} — ${breed}. ${M.d[2]}`},careTips:{ru:M.c[0],uz:M.c[1],en:M.c[2]},
  activity,friendliness,pop:activity+friendliness,care:Math.max(1,Math.min(5,Math.round(activity/22))),
  image:`/images/animals/animal-${id}.jpg`,fallback:P(PID[id])};});
export const onImgErr=a=>e=>{if(e.currentTarget.dataset.f)return;e.currentTarget.dataset.f=1;e.currentTarget.src=a.fallback};
export const goods=[{id:'food',e:'🥣',usd:18},{id:'carrier',e:'🧳',usd:35},{id:'bowl',e:'🍽️',usd:8},{id:'bed',e:'🛏️',usd:22},{id:'toy',e:'🧸',usd:9}];
