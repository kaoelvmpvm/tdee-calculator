(function planner(){
'use strict';
const root=document.getElementById('dayPlanner');
if(!root)return;
const goals=['增重','減重','維持','增肌','減脂'];
const goalNotes=['了解成長需要充足飲食與休息。','了解健康生活不等於少吃，青少年體重管理須由專業人員評估。','練習安排均衡飲食與規律活動。','了解肌肉發展需要營養、適量肌力活動與恢復。','了解身體組成不是一天可以改變，重視健康習慣與成長。'];
// Vectors: grain bowls, protein servings, dairy cups, vegetables, fruit, oil/nuts servings, whole grain bowls, nuts servings.
const item=(name,...v)=>({name,v});
const none=item('不吃',0,0,0,0,0,0,0,0);
const breakfasts=[none,item('全麥蛋吐司',.75,1,0,.25,0,1,.75,0),item('飯糰＋茶葉蛋',1,1.5,0,0,0,1,0,0),item('地瓜＋水煮蛋',1,1,0,0,0,0,1,0),item('燕麥＋原味優格',1,0,1,0,0,0,1,0),item('蛋餅',.75,1,0,0,0,2,0,0),item('漢堡',1,2,0,.25,0,2,0,0),item('蘿蔔糕＋蛋',.75,1,0,0,0,2,0,0),item('全麥鮪魚三明治',1,2,0,.5,0,1,1,0),item('饅頭夾蛋',1,1,0,0,0,1,0,0),item('燒餅夾蛋',1,1,0,0,0,2,0,0)];
const mains=[none,item('學校營養午餐（飯、肉、青菜）',1,2,0,1.5,0,2,0,0),item('糙米飯＋烤雞腿＋青菜',1,2.5,0,1.5,0,2,1,0),item('雜糧飯＋豆腐＋青菜',1,2,0,1.5,0,2,1,0),item('炸排骨便當',1,2.5,0,1,0,4,0,0),item('滷肉飯＋配菜',1,1.5,0,.75,0,3,0,0),item('牛肉麵',1.25,2,0,.5,0,2,0,0),item('咖哩飯',1.25,1.5,0,.75,0,3,0,0),item('水餃＋湯',1,2,0,.5,0,2,0,0),item('義大利麵',1.25,1.5,0,.5,0,3,0,0),item('炒飯＋湯',1.25,1.5,0,.5,0,3,0,0),item('火鍋（飯、豆腐、肉、蔬菜）',1,2.5,0,2,0,2,0,0),item('家常飯菜（魚、飯、青菜）',1,2.5,0,1.5,0,2,0,0),item('蔬食便當（豆類、飯、菜）',1,2,0,2,0,2,0,0),item('披薩',1,1,0,.25,0,3,0,0)];
const sides=[none,item('燙青菜一碟',0,0,0,1,0,0,0,0),item('炒青菜一碟',0,0,0,1,0,1,0,0),item('水果一份',0,0,0,0,1,0,0,0),item('豆腐一份',0,1,0,0,0,0,0,0),item('茶葉蛋一顆',0,1,0,0,0,0,0,0),item('海帶或菇類一碟',0,0,0,1,0,0,0,0),item('玉米半根',.5,0,0,0,0,0,.5,0),item('蔬菜＋水果',0,0,0,1,1,0,0,0)];
const snacks=[none,item('水果一份',0,0,0,0,1,0,0,0),item('水果＋無糖優格',0,0,.75,0,1,0,0,0),item('堅果一小份',0,0,0,0,0,1,0,1),item('牛奶一杯',0,0,1,0,0,0,0,0),item('烤地瓜',.75,0,0,0,0,0,.75,0),item('茶葉蛋',0,1,0,0,0,0,0,0),item('全麥吐司',.5,0,0,0,0,0,.5,0),item('餅乾',.5,0,0,0,0,1,0,0),item('雞蛋糕',.5,.5,0,0,0,1,0,0),item('水果＋堅果',0,0,0,0,1,1,0,1),item('無糖優酪乳＋堅果',0,0,1,0,0,1,0,1),item('水果＋牛奶',0,0,1,0,1,0,0,0),item('無糖豆花',0,1,0,0,0,0,0,0),
item("鹽酥雞（小份）",0,2,0,0,0,4,0,0),
item("雞排（半片）",0.25,2.5,0,0,0,4,0,0),
item("炸甜不辣（小份）",0.5,1,0,0,0,3,0,0),
item("炸薯條（小份）",0.75,0,0,0,0,3,0,0),
item("地瓜球（小份）",0.75,0,0,0,0,2,0,0),
item("蔥油餅（半張）",0.75,0,0,0,0,2,0,0),
item("蘿蔔糕（小份）",0.5,0.25,0,0,0,1.5,0,0),
item("胡椒餅（1個）",0.75,1.5,0,0,0,2,0,0),
item("刈包（1個）",0.75,1.5,0,0,0,3,0,0),
item("肉包（1個）",0.75,1,0,0,0,1.5,0,0),
item("烤玉米（半根）",0.5,0,0,0,0,1,0.5,0),
item("滷味（豆干、海帶、青菜）",0,1,0,1,0,0.5,0,0),
item("關東煮（白蘿蔔、豆腐）",0,1,0,0.5,0,0,0,0),
item("章魚燒（小份）",0.5,0.5,0,0,0,2,0,0),
item("車輪餅（紅豆，1個）",0.5,0.5,0,0,0,0.5,0,0),
item("糖水豆花（1碗）",0,1,0,0,0,0,0,0),
item("珍珠奶茶（小杯）",0.5,0,0.25,0,0,1,0,0),
item("愛玉冰（含糖，1碗）",0,0,0,0,0,0,0,0),
item("花生湯（含糖，1碗）",0,0.5,0,0,0,2,0,1),
item("水果冰（含糖，1碗）",0,0,0,0,1,0,0,0)];
const drinks=[item('不喝',0,0,0,0,0,0,0,0),item('白開水',0,0,0,0,0,0,0,0),item('無糖茶',0,0,0,0,0,0,0,0),item('含糖茶',0,0,0,0,0,0,0,0),item('代糖飲料',0,0,0,0,0,0,0,0),item('牛奶（乳製品）一杯',0,0,1,0,0,0,0,0),item('無糖優酪乳（乳製品）一杯',0,0,1,0,0,0,0,0),item('無糖豆漿一杯',0,1,0,0,0,0,0,0),item('含糖奶茶',0,0,0,0,0,0,0,0)];
const sections=[['早餐',[['b','主餐',breakfasts],['bs','配菜',sides],['bd','飲品',drinks]]],['午餐',[['l','主餐',mains],['ls','配菜',sides],['ld','飲品',drinks]]],['晚餐',[['d','主餐',mains],['ds','配菜',sides],['dd','飲品',drinks]]],['點心',[['s1','上午點心',snacks],['s2','下午點心',snacks],['s3','晚間點心',snacks]]],['飲水',[['drink','其他飲品（另計）',drinks]]]];
const foodFields=sections.flatMap(x=>x[1]);
const other=[['water','全天白開水（含用餐時的水）',['未安排','少於 500 mL','500–999 mL','1,000–1,499 mL','1,500 mL 以上，依活動、天氣及需求調整']],['sport','運動種類',['未安排','健走','慢跑','騎腳踏車','籃球','羽球','游泳','舞蹈','適量肌力訓練','其他適合自己的中等費力活動']],['minutes','運動中等費力以上時間',['0 分鐘','15 分鐘','30 分鐘','45 分鐘','60 分鐘以上']],['daily','其他活動（不重複計入運動）',['久坐為主','輕鬆走動或家事','快走通勤或活動 15 分鐘','快走通勤或活動 30 分鐘','快走通勤或活動 45 分鐘']],['breaks','久坐時的安排',['未安排','定時起身活動與休息']],['sleep','睡眠安排',['少於 7 小時','7 至未滿 8 小時','8–10 小時','超過 10 小時']]];
const targets=[3,6,1.5,4,3,6];
const dimensions=['全穀雜糧與膳食纖維','豆魚蛋肉與蛋白質來源','乳品與鈣質來源','蔬菜與微量營養素來源','水果與微量營養素來源','油脂與堅果種子','規律用餐','飲水與少糖選擇','身體活動','作息與休息'];
function evaluate(p){
 const totals=Array(8).fill(0);
 foodFields.forEach(([key,,items])=>{const entry=items[p[key]]||items[0];entry.v.forEach((n,i)=>totals[i]+=n);});
 const cap=(a,b)=>Math.min(1,a/b);
 const points=targets.map((t,i)=>Math.round(10*cap(totals[i],t)));
 points[0]=Math.round(8*cap(totals[0],targets[0])+2*cap(totals[6],targets[0]/3));
 points[5]=Math.max(0,Math.round(7*cap(totals[5],targets[5])+3*cap(totals[7],1)-Math.max(0,totals[5]-targets[5]-1)));
 const meals=['b','l','d'].filter(k=>p[k]>0).length;
 points.push(Math.round(10*meals/3));
 const sweet=['bd','ld','dd','drink'].filter(k=>[3,8].includes(p[k])).length;
 const diet=['bd','ld','dd','drink'].filter(k=>p[k]===4).length;
 const sweetSnackNames=new Set(['餅乾','雞蛋糕','車輪餅（紅豆，1個）','糖水豆花（1碗）','珍珠奶茶（小杯）','愛玉冰（含糖，1碗）','花生湯（含糖，1碗）','水果冰（含糖，1碗）']);
 const sweetSnacks=['s1','s2','s3'].filter(k=>sweetSnackNames.has(snacks[p[k]]?.name)).length;
 points.push(Math.max(0,Math.round(7*([0,250,750,1250,1500][p.water]||0)/1500)+(p.water>0?Math.max(0,3-sweet*2-diet-sweetSnacks):0)));
 const mins=(p.sport>0?([0,15,30,45,60][p.minutes]||0):0)+([0,0,15,30,45][p.daily]||0);
 points.push(Math.round(10*cap(mins,60)));
 points.push((p.breaks===1?4:0)+(p.sleep===2?6:p.sleep===1||p.sleep===3?3:0));
 const raw=points.reduce((a,b)=>a+b,0);
 // A missing main meal, insufficient food coverage, or no water planning must not be offset by exercise.
 const critical=meals<3||totals.slice(0,6).some((v,i)=>v<targets[i]*.5)||p.water<3;
 const score=critical?Math.min(raw,79):raw;
 const unmet=dimensions.filter((_,i)=>points[i]<10);
 return {score,points,unmet,passed:score>=80};
}
function node(tag,txt,cls){const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e;}
const form=root.querySelector('form'),panel=root.querySelector('#dayFields'),result=root.querySelector('#dayResult'),go=root.querySelector('#dayGoal'),note=root.querySelector('#dayGoalNote');
const controls={};
function field(key,label,choices,parent){const box=node('div','','field'),lab=node('label',label),sel=node('select');sel.id='plan-'+key;lab.htmlFor=sel.id;const placeholder=node('option','請選擇');placeholder.value='';placeholder.disabled=true;placeholder.selected=true;sel.append(placeholder);choices.forEach((x,i)=>{const opt=node('option',typeof x==='string'?x:x.name);opt.value=String(i);sel.append(opt)});sel.required=true;controls[key]=sel;box.append(lab,sel);parent.append(box);return sel;}
goals.forEach((x,i)=>{const o=node('option',x);o.value=String(i);go.append(o)});
go.addEventListener('change',()=>{note.textContent=goalNotes[Number(go.value)];panel.hidden=false;root.querySelector('#daySubmit').hidden=false;});
for(const [title,fields] of sections){const card=node('section','','plan-section');card.append(node('h3',title));const grid=node('div','','plan-grid');fields.forEach(([key,label,items])=>field(key,label,items,grid));if(title==='飲水')field(...other[0],grid);card.append(grid);panel.append(card);}
for(const [title,fields] of [['運動',other.slice(1,3)],['其他活動與作息',other.slice(3)]]){const card=node('section','','plan-section');card.append(node('h3',title));const grid=node('div','','plan-grid');fields.forEach(x=>field(...x,grid));card.append(grid);panel.append(card);}
const loadingStyle=node('style');
loadingStyle.textContent=`
.plan-result.calculating{min-height:260px;display:grid;place-content:center;justify-items:center;gap:12px;background:#edf5e7;border-color:#d4e4d1}
.calc-orbit{width:76px;height:76px;position:relative;border-radius:50%;border:5px solid #cfdfcd;border-top-color:#116b5b;border-right-color:#e0b65f;animation:bodyLabSpin .85s linear infinite;margin:6px auto}
.calc-orbit:after{content:"";position:absolute;inset:12px;border:3px solid #d5e5d2;border-bottom-color:#116b5b;border-radius:50%;animation:bodyLabSpin 1.25s linear infinite reverse}
.calc-title{font-size:23px;font-weight:850;color:#123e38;margin:0}
.calc-status{color:#55716b;font-size:15px;font-weight:650;margin:0;min-height:24px}
.calc-track{height:7px;width:min(250px,65vw);border-radius:99px;background:#d1e1ce;overflow:hidden}
.calc-track span{display:block;height:100%;width:0%;background:#116b5b;border-radius:99px;transition:width .35s ease}
@keyframes bodyLabSpin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.calc-orbit,.calc-orbit:after{animation:none!important}.calc-track span{transition:none!important}}
`;
document.head.append(loadingStyle);
let last=null,calculating=false;
const submitButton=root.querySelector('#daySubmit');
const backButton=document.getElementById('backToExperiment');
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function showCalculation(){
 result.replaceChildren();result.hidden=false;result.classList.add('calculating');result.setAttribute('aria-busy','true');
 const orbit=node('div','','calc-orbit');orbit.setAttribute('aria-hidden','true');
 const title=node('h3','正在計算評分…','calc-title');
 const status=node('p','分析飲食安排','calc-status');
 const track=node('div','','calc-track');track.setAttribute('aria-hidden','true');
 const fill=node('span');track.append(fill);
 result.append(orbit,title,status,track);
 result.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});
 const delay=matchMedia('(prefers-reduced-motion: reduce)').matches?180:600;
 fill.style.width='30%';await pause(delay);
 status.textContent='檢核身體活動與作息';fill.style.width='67%';await pause(delay);
 status.textContent='彙整評分結果';fill.style.width='100%';await pause(delay);
 result.classList.remove('calculating');result.removeAttribute('aria-busy');
}
function clearResult(){last=null;result.hidden=true;result.replaceChildren();}
form.addEventListener('change',clearResult);
function btn(label,fn){const b=node('button',label,'action');b.type='button';b.addEventListener('click',fn);return b;}
form.addEventListener('submit',async e=>{
 e.preventDefault();if(calculating||!form.reportValidity())return;
 const p=Object.fromEntries(Object.entries(controls).map(([k,v])=>[k,Number(v.value)]));
 if(p.sport===0&&p.minutes>0){controls.minutes.setCustomValidity('未安排運動時，請選擇 0 分鐘。');controls.minutes.reportValidity();return;}
 calculating=true;last=null;form.inert=true;submitButton.disabled=true;if(backButton)backButton.disabled=true;
 let outcome;
 try{await showCalculation();outcome=evaluate(p);}
 catch(err){console.error(err);result.classList.remove('calculating');result.removeAttribute('aria-busy');result.replaceChildren(node('p','評分未完成，請再試一次。'));return;}
 finally{calculating=false;form.inert=false;submitButton.disabled=false;if(backButton)backButton.disabled=false;}
 last=outcome;result.replaceChildren();result.hidden=false;
 result.append(node('h3',outcome.passed?'恭喜通關！':'再試一次！'),node('div',outcome.score+' / 100','plan-score'));
 if(outcome.passed){result.append(node('p','你已完成健康生活規劃挑戰。請下載通關獎盃圖片，並上傳到老師指定的 Padlet。'));const status=node('p','','status-message');const download=btn('下載通關獎盃 PNG',()=>{if(last!==outcome||!last.passed)return;runExport(download,status,()=>savePng(trophy(outcome.score),'BODY_LAB_通關獎盃.png'));});result.append(download,status);}
 else {result.append(node('p','下列向度尚未達標，請重新思考整天的生活安排。'));const ul=node('ul');outcome.unmet.forEach(x=>ul.append(node('li',x)));result.append(ul,btn('再來一次',()=>{clearResult();panel.scrollIntoView({behavior:'smooth',block:'start'});}));}
 result.scrollIntoView({behavior:'smooth',block:'center'});
});
controls.minutes.addEventListener('change',()=>controls.minutes.setCustomValidity(''));controls.sport.addEventListener('change',()=>{controls.minutes.setCustomValidity('');if(controls.sport.value==='0')controls.minutes.value='0';});
function trophy(score){
 const {canvas,ctx}=makeCanvas(840,840);
 rounded(ctx,0,0,840,840,0,'#123b40');rounded(ctx,24,24,792,792,30,'#f4fbf6');rounded(ctx,44,44,752,752,26,'#e0f2e8');
 ctx.strokeStyle='#c8a34b';ctx.lineWidth=6;ctx.strokeRect(64,64,712,712);
 const center=(s,y,size,color,weight=800)=>{setFont(ctx,size,weight);ctx.fillStyle=color;ctx.textAlign='center';ctx.fillText(s,420,y);ctx.textAlign='left';};
 center('BODY LAB  /  HEALTH SCIENCE',96,22,'#167a70');center('健康生活規劃挑戰',148,43,'#123b40');
 ctx.strokeStyle='#b78024';ctx.lineWidth=18;ctx.beginPath();ctx.moveTo(325,268);ctx.bezierCurveTo(228,238,225,380,337,388);ctx.moveTo(515,268);ctx.bezierCurveTo(612,238,615,380,503,388);ctx.stroke();
 const grad=ctx.createLinearGradient(325,0,515,0);grad.addColorStop(0,'#d19a32');grad.addColorStop(.48,'#ffe39b');grad.addColorStop(1,'#c38d2b');ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(314,242);ctx.lineTo(526,242);ctx.lineTo(516,324);ctx.bezierCurveTo(508,393,465,420,435,424);ctx.lineTo(435,475);ctx.lineTo(482,475);ctx.lineTo(482,493);ctx.lineTo(358,493);ctx.lineTo(358,475);ctx.lineTo(405,475);ctx.lineTo(405,424);ctx.bezierCurveTo(375,420,332,393,324,324);ctx.closePath();ctx.fill();
 center('★',278,65,'#9e6e1e');rounded(ctx,335,495,170,27,8,'#123b40');center('通關成功',556,56,'#123b40');center(score+' / 100',630,43,'#167a70');center('均衡飲食・規律活動・健康生活',710,24,'#597478');return canvas;
}
document.getElementById('startDayPlanner').addEventListener('click',()=>{root.hidden=false;root.scrollIntoView({behavior:'smooth',block:'start'});go.focus({preventScroll:true});});
})();
