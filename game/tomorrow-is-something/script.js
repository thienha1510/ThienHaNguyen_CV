/* Tomorrow is something — vanilla JavaScript runtime. Art/audio are local generated assets. */
(() => {
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(n,a=0,b=100)=>Math.max(a,Math.min(b,n));
const QA=new URLSearchParams(location.search).has('qa');
const KEY='tomorrow_is_something_v1'+(QA?'_qa':'');
const PREF='tomorrow_is_something_settings_v1';
const STR={
institute:['INSTITUTE OF HUMAN CONTINUANCE','VIỆN TIẾP DIỄN NHÂN LOẠI'],personnel:['PERSONNEL RECORD','HỒ SƠ NHÂN SỰ'],tagline:['A better tomorrow. Someone else\'s body.','Một ngày mai tốt hơn. Bằng cơ thể người khác.'],menuNote:['You are Ha. Your designation is Goliathus. Twenty-nine shifts. One room. No neutral decisions.','Bạn là Ha. Mật danh Goliathus. Hai mươi chín ngày công việc. Một căn phòng. Không quyết định nào vô can.'],menuFooter:['The city does not ask what you will become. It asks what you can be used for.','Thành phố không hỏi bạn sẽ trở thành gì. Nó hỏi bạn có thể dùng vào việc gì.'],journal:['Journal','Ghi chép'],skip:['Skip wait','Bỏ qua chờ'],new:['New game','Bắt đầu'],continue:['Continue','Tiếp tục'],settings:['Settings','Cài đặt'],help:['How to play','Cách chơi'],close:['Close','Đóng'],resume:['Resume','Tiếp tục'],menu:['Return to menu','Về màn hình chính'],save:['Save record','Lưu hồ sơ'],saved:['Record saved.','Đã lưu hồ sơ.'],confirm:['Confirm','Xác nhận'],cancel:['Cancel','Hủy'],next:['Next','Tiếp'],previous:['Previous','Trước'],day:['SHIFT','NGÀY'],screen:['HUMAN SCREENING','SÀNG LỌC NGƯỜI'],config:['RESTRUCTURING ORDER','ĐƠN HÀNG TẠO SINH'],trial:['SPECIMEN ASSESSMENT','KIỂM ĐỊNH SINH VẬT'],result:['FINAL SELECTION','LỰA CHỌN CUỐI'],trust:['Trust','Tín nhiệm'],supplies:['Support','Hỗ trợ'],violations:['Violations','Vi phạm'],dossier:['RESIDENT DOSSIER','HỒ SƠ CƯ DÂN'],tools:['INSPECTION TOOLS','CÔNG CỤ KIỂM TRA'],intake:['INTAKE REGISTER','DANH SÁCH TIẾP NHẬN'],identity:['Identity','Nhận dạng'],limbs:['Motor response','Vận động'],retina:['Sensory response','Giác quan'],scan:['Internal scan','Quét nội tạng'],fit:['Mark suitable','Đánh dấu phù hợp'],reject:['Report unsuitable','Báo không phù hợp'],hold:['Hold for review','Chờ xác minh'],pending:['Unreviewed','Chưa xét'],suitable:['Suitable','Phù hợp'],reported:['Transferred','Đã chuyển đi'],waiting:['Under review','Chờ xác minh'],selected:['Selected','Được tuyển'],male:['Male','Nam'],female:['Female','Nữ'],name:['Name','Tên'],age:['Age','Tuổi'],sex:['Sex','Giới tính'],district:['District','Khu'],occupation:['Former occupation','Nghề trước'],profile:['Profile index','Chỉ số nền'],document:['Document','Giấy tờ'],observed:['Observed','Đã đo'],verify:['Request verification','Xin xác minh'],finishIntake:['Close intake','Chốt tuyển chọn'],baseline:['Baseline: 50 or above. An admission is not a promise of freedom.','Ngưỡng nền: từ 50. Được tuyển không phải lời hứa tự do.'],request:['SUPPORT REQUEST','YÊU CẦU HỖ TRỢ'],order:['ORDER / DESTINATION','ĐƠN HÀNG / NƠI NHẬN'],group:['CANDIDATE GROUP','NHÓM ỨNG VIÊN'],balanced:['Balanced','Cân bằng'],specialist:['Specialized','Chuyên biệt'],social:['Socially receptive','Thiên về phối hợp'],begin:['Approve restructuring','Phê duyệt tạo sinh'],cost:['One support unit','Một đơn vị hỗ trợ'],prepare:['Prepare recovery support','Chuẩn bị hỗ trợ phục hồi'],calibrate:['Verify instruments','Xác minh thiết bị'],protocol:['PROTOCOL','GIAO THỨC'],objective:['Assessment objective','Mục tiêu đánh giá'],start:['Begin assessment','Bắt đầu kiểm định'],evidence:['EVIDENCE LEDGER','SỔ BẰNG CHỨNG'],record:['Attach observation','Gắn quan sát'],score:['Score','Điểm'],nextProtocol:['Sign assessment','Ký kết quả bài'],pause:['Paused','Tạm dừng'],health:['Condition','Tình trạng'],fatigue:['Fatigue','Mệt mỏi'],quality:['Task reading','Dữ liệu nhiệm vụ'],source:['SOURCE RECORD','HỒ SƠ NGUỒN'],inspect:['Inspect','Kiểm tra'],run:['RUNNING','ĐANG CHẠY'],review:['REVIEW','ĐÁNH GIÁ'],ready:['READY','SẴN SÀNG'],choose:['Retain this candidate','Giữ cá thể này'],care:['Preserve care conditions','Giữ điều kiện chăm sóc'],archive:['Preserve complete evidence','Giữ bằng chứng đầy đủ'],nextDay:['Close shift','Kết thúc ngày'],invalid:['This action is not available in the current state.','Thao tác chưa phù hợp trạng thái hiện tại.'],processing:['Restructuring in progress.','Đang tiến hành tạo sinh.'],processingCaption:['[Machinery. Distant adult cries behind the sealed wall.]','[Máy móc. Tiếng kêu của người trưởng thành vọng sau vách kín.]'],report:['SHIFT REPORT','BÁO CÁO CUỐI NGÀY'],allEvidence:['Attach an observation for every surviving candidate before signing.','Gắn quan sát cho mọi cá thể còn sống trước khi ký.'],empty:['No entries yet.','Chưa có bản ghi.'],support:['Recovery prepared','Đã chuẩn bị phục hồi'],verified:['Instruments verified','Đã xác minh thiết bị'],retain:['RETAINED','ĐƯỢC GIỮ'],disposed:['TRANSFER ORDER','LỆNH CHUYỂN'],dataLimit:['A short trial does not certify lifelong survival.','Một bài ngắn không chứng minh khả năng sống cả đời.'],language:['Language','Ngôn ngữ'],master:['Master volume','Âm lượng tổng'],ambience:['Ambience','Không khí phòng'],sfx:['Effects','Hiệu ứng'],distress:['Distress voices','Tiếng đau đớn'],reduced:['Reduced motion','Giảm chuyển động'],captions:['Sound captions','Phụ đề âm thanh'],export:['Export save','Xuất hồ sơ lưu'],import:['Import save','Nhập hồ sơ lưu'],viewAssets:['Asset viewer','Xem tài nguyên'],yes:['Yes','Có'],no:['No','Không'],complete:['COMPLETE','HOÀN TẤT'],assignment:['Assignment','Phân nhóm'],memory:['Memory','Ký ức'],adaptation:['Adaptation','Thích nghi'],precision:['Precision','Chính xác'],stability:['Stability','Ổn định'],agency:['Agency','Tự chủ'],empathy:['Cooperation','Phối hợp'],live:['LIVE','TRỰC TIẾP'],readings:['READINGS','SỐ ĐO'],reportReject:['Send transfer report','Gửi báo cáo chuyển đi'],assessment:['ASSESSMENT','ĐÁNH GIÁ'],reviewed:['Recorded','Đã ghi'],change:['Change','Đổi'],careMissing:['Support requirements remain unresolved.','Nhu cầu hỗ trợ còn chưa giải quyết.'],vocalMissing:['Cantors · Compare the measured rhythm, even with sound muted.','Cantors · Có thể chấm theo nhịp ghi được khi tắt âm.']
};
let prefs={locale:'en',chosen:false,master:.65,ambience:.35,sfx:.65,distress:.4,reduced:false,captions:true};
try{Object.assign(prefs,JSON.parse(localStorage.getItem(PREF)||'{}'));}catch{}
const T=key=>STR[key]?.[prefs.locale==='vi'?1:0]??key;
const X=(en,vi)=>prefs.locale==='vi'?vi:en;
const P=pair=>String(pair?.[prefs.locale]??pair?.en??String(pair??'')).replace(/\bAn:/g,'Inhalant:');
const btn=(action,label,klass='',data='',disabled=false)=>`<button data-action="${action}" class="${klass}" ${data} ${disabled?'disabled':''}>${E(label)}</button>`;
const kv=(a,b)=>`<dt>${E(a)}</dt><dd>${E(b)}</dd>`;
let RULES,DATA,ART, S=null, mode='menu', modalType=null, toastUntil=0, time=0, last=performance.now(), actorGesture=0, actorEmotion=0, manualPause=false, hiddenPause=false, debugActor=0, assetsBackup=null;
let images=new Map();
const gameFrame=$('#gameFrame');
let displayScale=1;
function fitDesktop(){
 const width=document.body.clientWidth,height=document.body.clientHeight;
 if(!width||!height)return;
 // Match a desktop window of the same aspect ratio. No independent phone layout.
 displayScale=Math.min(1,width/1280,height/720);
 gameFrame.style.width=width/displayScale+'px';
 gameFrame.style.height=height/displayScale+'px';
 gameFrame.style.setProperty('--fit',displayScale);
}
const canvasDensity=()=>Math.min(2,Math.max(1,(devicePixelRatio||1)*displayScale));
const touchScreen=matchMedia('(pointer: coarse)');
const upright=matchMedia('(orientation: portrait) and (pointer: coarse), (orientation: portrait) and (max-width: 600px)');
let turnPaused=false, resumeSoundOnTurn=false;
function syncOrientation(){
 const blocked=upright.matches;
 $('#turnHint').textContent=S?X('Timers paused','Đồng hồ đã tạm dừng'):'';
 if(turnPaused===blocked)return;
 turnPaused=blocked;
 $('#turnDevice').hidden=!blocked;
 gameFrame.inert=blocked;
 if(blocked&&$('#displayHelp').open)$('#displayHelp').close();
 last=performance.now();
 if(blocked){
  resumeSoundOnTurn=!sound.suspended;
  sound.pause();
 }else if(resumeSoundOnTurn&&!manualPause&&!hiddenPause)sound.resume();
}
const el={canvas:$('#scene'),menu:$('#menu'),work:$('#workspace'),ending:$('#ending'),load:$('#loading')};
const ctx=el.canvas.getContext('2d');

const gestureClips=["cough","sneeze","rustle"];
function audioPath(name){
 if(name==='handoff45')return 'assets/audio/Controls/handoff45.wav';
 if(name==='relay44')return 'assets/audio/Controls/relay44.wav';
 if(name==='vault43')return 'assets/audio/Music/vault43.wav';
 if(name==='hall43')return 'assets/audio/Ambience/hall43.wav';
 if(name==='panic43')return 'assets/audio/Character/panic43.wav';
 if(name==='pane-tick')return 'assets/audio/Controls/pane-tick.wav';
 if(name==='pane-thud')return 'assets/audio/Controls/pane-thud.wav';
 if(name==='filter-breath')return 'assets/audio/Controls/filter-breath.wav';
 if(name==='answer')return 'assets/audio/Controls/answer.wav';
 if(name==='crowdFear'||/^cry[FM][12]$/.test(name))return 'assets/audio/Character/'+name+'.wav';
 if(gestureClips.includes(name))return 'assets/audio/Character/'+name+'.wav';
 const folder=/^v7-[A-L]-/.test(name)?'Lifeforms':/^(facility-|v7-walla)/.test(name)?'Ambience':/^(processing-|distress-)/.test(name)?'Processing':['v7-score','letter41'].includes(name)?'Music':'Controls';
 return 'assets/audio/'+folder+'/'+name+'.wav?v=40';
}
class AudioRack{
 constructor(){this.nodes=new Set();this.beds=[];this.unlocked=false;this.suspended=false;this.checkAt=0;}
 unlock(){
  if(!this.unlocked){
   this.unlocked=true;
   for(const [name,bus,level] of [['facility-v4','ambience',1],['v7-walla','ambience',1.08],['v7-score','music',1.04],['vault43','music',1.17],['hall43','ambience',.82]]){
    const a=new Audio(audioPath(name));a.loop=true;a.preload='auto';
    Object.assign(a.dataset,{bus,level,environment:'true'});
    this.nodes.add(a);this.beds.push(a);
   }
   this.update();
  }
  this.ensureBeds();
 }
 ensureBeds(){
  if(!this.unlocked||this.suspended||document.hidden)return;
  for(const a of this.beds)if(a.paused||a.ended){
   if(a.error)a.load();
   a.play().catch(()=>{this.checkAt=performance.now()+1100;});
  }
 }
 update(){for(const a of this.nodes)a.volume=clamp(prefs.master*(prefs[a.dataset.bus]??prefs.sfx)*Number(a.dataset.level??1),0,1);}
 play(name,bus='sfx'){if(!this.unlocked)return null;const a=new Audio(audioPath(name));a.dataset.bus=bus;this.nodes.add(a);a.volume=clamp(prefs.master*(prefs[bus]??prefs.sfx),0,1);a.addEventListener('ended',()=>this.nodes.delete(a),{once:true});a.play().catch(()=>{if(a.dataset.resume!=='true')this.nodes.delete(a)});return a;}
 stopProcessing(){for(const a of this.nodes)if(a.dataset.bus==='distress'||a.dataset.processing==='true'){a.pause();this.nodes.delete(a);}}
 pause(){
  this.suspended=true;
  for(const a of this.nodes){
   if(a.dataset.ui==='true'&&!document.hidden)continue;
   if(!a.paused&&(!a.loop||a.dataset.corridor))a.dataset.resume='true';
   a.pause();
  }
 }
 resume(){
  if(turnPaused||hiddenPause||document.hidden)return;
  this.suspended=false;
  for(const a of this.nodes)if(a.dataset.resume==='true'){
   delete a.dataset.resume;
   a.play().catch(()=>{if(a.dataset.resume!=='true')this.nodes.delete(a);});
  }
  this.update();this.ensureBeds();
 }
}
const sound=new AudioRack();
function persistPrefs(){
 try{localStorage.setItem(PREF,JSON.stringify(prefs));}catch{ /* Keep preferences in memory in restricted embeds. */ }
 sound.update();
}
function save(){if(!S)return;try{localStorage.setItem(KEY,JSON.stringify(S));localStorage.setItem(KEY+'_backup',JSON.stringify(S));}catch{toast(X('Save unavailable. Export a backup.','Không lưu được. Hãy xuất bản dự phòng.'));}}
function loadSave(){
 try{
  const o=JSON.parse(localStorage.getItem(KEY)||'null');
  if(!validateSave(o))return null;
  // Only restart unfinished ID checks made with the former scoring scale.
  for(const r of Object.values(o.records)){
   const eyes=r?.assessments?.retina;
   if(eyes&&!eyes.observed){
    if(eyes.signed||r.decision)eyes.observed={0:true,1:true,2:true,3:true};
    else delete r.assessments.retina;
   }
   if(r?.assessments?.identity&&r.assessments.identity.rule!==3&&!r.decision&&!['fit','reported'].includes(r.status)){
    delete r.assessments.identity;r.activeTest='identity';
   }
  }
  // Carry forward progress from the former 15s and 30s trials.
  const g=o.current,m=g?.module;
  if(g&&!g.tests&&['config','processing','trial'].includes(o.phase)){
   const keep=o.phase==='trial'?g.protocolIndex+1:0;
   planTrials(g,o.trialHistory??[],o.dayIndex+1,keep);
  }
  if(o.phase==='trial'&&m){
   const id=trialIds(g)[g.protocolIndex];
   const p=DATA.protocols.find(test=>test.id===id);
   if(p){
    const previous=m.duration??(id==='A4'?30:15);
    for(const key of ['elapsed','releaseAt']){
     if(Number.isFinite(m[key]))m[key]=clamp(m[key]/previous,0,1)*p.duration;
    }
    m.duration=p.duration;
   }
  }
  // Extend only open queues. A signed report or group already called to
  // the window must keep the exact list the player saw before updating.
  const d=DATA.schedule[o.dayIndex];
  if(d?.kind==='screen'&&o.phase==='screen'){
   const ids=o.queues?.[d.batch];
   const locked=o.clearance||o.intakeReport===d.day||o.accepted[d.batch];
   if(ids&&ids.length===DATA.batches[d.batch].count-3*d.parts){
    const extra=DATA.subjects.filter(u=>u.batch===d.batch&&!u.extra46&&!ids.includes(u.id)).map(u=>u.id);
    if(d.parts===2){
     const split=ids.length/2;
     if(!locked&&d.part===0)ids.splice(split,0,...extra.slice(0,2));
     else (o.queueSplit??={})[d.batch]=split;
     if(!locked||d.part===0)ids.push(...extra.slice(2));
    }else if(!locked)ids.push(...extra);
   }
  }
  return o;
 }catch{return null;}
}
function validateSave(o){return !!o&&o.version===1&&Number.isInteger(o.dayIndex)&&o.dayIndex>=0&&o.dayIndex<=29&&Array.isArray(o.violations)&&Array.isArray(o.evidence)&&Array.isArray(o.winners)&&o.records&&typeof o.records==='object'&&o.accepted&&o.assignments;}
function initialState(){return{version:1,dayIndex:0,phase:'screen',cursor:0,records:{},accepted:{},assignments:{},current:null,trust:3,supplies:8,care:0,archive:0,violations:[],evidence:[],journal:[],winners:[],closed:[],started:[],reportChoice:null,ending:null,queues:{},clearance:null};}
const day=()=>DATA.schedule[S?.dayIndex??0];
const batch=()=>DATA.batches[day().batch];
// Store stable lineage IDs and canonical English names. Translate only for display.
const lineageVI={A:'Thủy Sinh',B:'Du Hành Chân Không',C:'Ăn Phế Thải',D:'Ca Xướng',E:'Đào Mạch Quặng',F:'Giữ Hơi Thở',G:'Mang Vác',H:'Luồn Khe',I:'Chăm Sóc',J:'Lưu Ký Ức',K:'Giữ Lửa',L:'Canh Cổng'};
const canonicalLine=id=>DATA.lineages.find(l=>l.id===id);
function lineage(id){
 const l=canonicalLine(id);
 return l&&prefs.locale==='vi'?{...l,name:lineageVI[id]||l.name}:l;
}
const trialIds=g=>g.tests??canonicalLine(g.lineage).protocols;
const protocol=()=>S?.current?DATA.protocols.find(p=>p.id===trialIds(S.current)[S.current.protocolIndex]):null;

// Keep the original protocol codes: effects, audio and evidence use them as IDs.
// Each shift drops one of two related tests. A repeat visit swaps the omission.
function planTrials(g,history,dayNumber,keep=0){
 const bank=canonicalLine(g.lineage).protocols;
 const alternate={A:[3,1],B:[3,4],C:[3,1],D:[3,2],E:[1,3],F:[1,2],
                  G:[3,1],H:[3,1],I:[3,4],J:[2,1],K:[3,1],L:[2,1]};
 const previous=history.findLast(h=>h.lineage===g.lineage);
 const choices=alternate[g.lineage].map(n=>bank[n-1]).filter(id=>bank.indexOf(id)>=keep);
 // On old saves, never replace an open test or one that has already been signed.
 const omit=choices.find(id=>previous?.tests.includes(id))??
  (dayNumber===2?choices[0]:shuffled(choices)[0])??
  bank.slice(keep).find(id=>!DATA.protocols.find(p=>p.id===id).critical);
 g.tests=bank.filter(id=>id!==omit);
 g.lossPlan={};
 const eligible=g.tests.slice(Math.max(keep,dayNumber===2?1:0));
 const cap=Math.min(eligible.length,2-g.candidates.filter(c=>c.disabled).length);
 if(cap<=0)return;

 // Relative weights for zero, one and two losses, before intervention.
 const weights=dayNumber===2?[62,32,6]:'ABCE'.includes(g.lineage)?[27,50,23]:
  'DIJK'.includes(g.lineage)?[54,37,9]:[40,45,15];
 const last=history.at(-1)?.slots.length;
 if(last!==undefined){
  const streak=last===2||history.at(-2)?.slots.length===last;
  weights[last]*=streak?0:.55;
 }
 if(previous)weights[previous.slots.length]*=.45;
 const count=weightedPick([0,1,2].slice(0,cap+1),n=>weights[n]);
 for(let i=0;i<count;i++){
  const id=weightedPick(eligible,key=>{
   const p=DATA.protocols.find(test=>test.id===key);
   let risk=1;
   if(p.critical)risk=4;
   else if(p.family==='recovery')risk=.45;
   else if(key===g.tests[0])risk=.65;
   return previous?.losses.includes(key)?risk*.3:risk;
  });
  eligible.splice(eligible.indexOf(id),1);
  g.lossPlan[id]={roll:Math.random(),at:.76+Math.random()*.15};
 }
}
function weightedPick(items,weight,roll=Math.random()){
 const values=items.map(weight);
 let offset=roll*values.reduce((sum,x)=>sum+x,0);
 for(let i=0;i<items.length;i++){
  offset-=values[i];
  if(offset<0)return items[i];
 }
 return items.at(-1);
}
function assignRisk(g,p){
 const risk=g.lossPlan?.[p.id];
 const alive=g.candidates.filter(c=>!c.disabled);
 if(!risk||alive.length<=2)return;
 const recent=S.trialHistory?.at(-1)?.slots;
 const target=weightedPick(alive,c=>{
  const quality=g.module.results[c.slot].quality;
  const stress=100-quality+c.fatigue*.65+(100-c.health)*.5;
  const repeatPenalty=recent?.includes(c.slot) ? .55 : 1;
  return (8+stress)*repeatPenalty;
 },risk.roll);
 g.module.atRisk=target.slot;
}
function resolveRisk(g,p){
 const m=g.module,risk=g.lossPlan?.[p.id],c=g.candidates[m.atRisk];
 if(!risk||!c||c.disabled||m.released||m.elapsed<p.duration*risk.at)return false;
 if(g.candidates.filter(v=>!v.disabled).length<=2)return false;
 c.health=0;c.disabled=true;c.dead=true;c.lostAt=p.id;
 if(g.selected===c.slot)g.selected=g.candidates.findIndex(v=>!v.disabled);
 const tag=g.lineage+'-'+(c.slot+1)+' · '+subject(c.id).name;
 addJournal(`${p.id} · ${tag} lost during testing.`,`${p.id} · ${tag} mất trong lúc kiểm định.`);
 return true;
}
function finishTrials(g){
 const lost=g.candidates.filter(c=>c.disabled);
 (S.trialHistory??=[]).push({lineage:g.lineage,tests:trialIds(g),slots:lost.map(c=>c.slot),losses:lost.map(c=>c.lostAt)});
 S.phase=lost.length===4?'report':'selection';
 if(g.candidates[g.selected].disabled)g.selected=Math.max(0,g.candidates.findIndex(c=>!c.disabled));
}
const subject=id=>DATA.subjects.find(s=>s.id===id);
function recordOf(id){return S.records[id]??=( {status:'pending',checks:[],verified:false,visited:false} );}
function shuffled(items){
 const list=items.slice();
 for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]];}
 return list;
}
// Store the permutation, never shuffle while rendering or resuming a shift.

const queueCache=new WeakMap();
const maskCount46=d=>1+Math.floor((d.day-1)/3);
function intakeOrder(d){
 const b=d.batch,all=DATA.subjects.filter(u=>u.batch===b);
 S.queues??={};S.masks46??={};S.queueSplit??={};
 let ids=S.queues[b];
 if(!ids||!S.masks46[b]){
  const masks=S.masks46[b]={},days=DATA.schedule.filter(x=>x.kind==='screen'&&x.batch===b);
  const old=!!ids,cut=old?S.queueSplit[b]??Math.ceil(ids.length/2):Math.ceil(all.length/2);
  let order=old?ids.map(subject):shuffled(all);
  if(!old&&days.length===2){
   // Balance eligibility between halves before reserving slots for mimics.
   const pass=order.filter(sourceQualified),fail=order.filter(u=>!sourceQualified(u));
   const mid=Math.floor(pass.length/2);
   order=[...shuffled([...pass.splice(0,mid),...fail.splice(0,cut-mid)]),...shuffled([...pass,...fail])];
  }
  const extras=old?all.filter(u=>!ids.includes(u.id)):[];
  let groupsFirst=0,spare=Math.max(0,all.filter(sourceQualified).length-batch().quota-1);
  const groups=days.map((v,i)=>{
   const list=days.length===1?order:order.slice(i*cut,i?undefined:cut);
   const locked=v.day<d.day||v.day===d.day&&(S.clearance||S.intakeReport===d.day||S.accepted[b]);
   if(locked)return list;
   if(old)list.push(...extras.splice(0,Math.min(1,extras.length)));
   const available=shuffled(list.filter(u=>!S.records[u.id]?.decision));
   // Keep a reserve above quota and vary who carries a clean forgery.
   const chosen=[];
   for(const u of available){
    if(chosen.length===maskCount46(v))break;
    if(sourceQualified(u)){if(!spare)continue;spare--}
    chosen.push(u);
   }
   cast47(chosen,v.day,masks);
   if(old)return list;
   const rest=list.filter(u=>!masks[u.id]);
   const length=rest.length;
   // Spread the infiltrators before the earliest possible quota cut-off.
   const limit=days.length===1?batch().quota:Math.min(batch().quota,rest.length);
   const end=i?Math.max(1,limit-groupsFirst):limit;
   for(const u of chosen)rest.splice(Math.floor(Math.random()*(end+rest.length-length)),0,u);
   if(!i)groupsFirst=rest.filter(u=>!masks[u.id]&&sourceQualified(u)).length;
   return rest;
  });
  if(days.length===2)S.queueSplit[b]=groups[0].length;
  ids=S.queues[b]=groups.flat().map(u=>u.id);
 }
 if(!queueCache.has(ids))queueCache.set(ids,issueOrders52(ids,b));
 return queueCache.get(ids);
}
function daySubjects(){
 const d=day(),all=intakeOrder(d);
 if(d.parts===1)return all;
 const split=S.queueSplit?.[d.batch]??Math.ceil(all.length/2);
 return d.part===0?all.slice(0,split):all.slice(split);
}
function currentSubject(){return daySubjects()[clamp(S.cursor,0,daySubjects().length-1)];}
function addJournal(en,vi,kind='note'){S.journal.push({day:day()?.day??29,text:{en,vi},kind});}
function toast(text){delete $('#toast').dataset.flag;$('#toast').textContent=text;$('#toast').hidden=false;toastUntil=performance.now()+4000;}
const authorCredit=()=>X("Made by Ha Thien Nguyen","Thực hiện bởi Nguyễn Thiên Hà");
const gameTitle=()=>X('Tomorrow is something','Dị Ngã Tương Lai');
function setText(){
 syncDisplayButton();
 if(document.documentElement.lang!==prefs.locale){
  $('#toast').hidden=true;$('#innerThought').hidden=true;$('#inkImprint').hidden=true;
 }
 document.title=gameTitle();
 for(const item of $$('#menuActions button')){
  const key=({newGame:'new',continueGame:'continue'})[item.dataset.action]||item.dataset.action;
  item.textContent=T(key);
 }
 $('#menuLanguage').textContent=X('LANGUAGE · ENGLISH','NGÔN NGỮ · TIẾNG VIỆT');
 for(const node of $$('#loading h1, #gameTitle'))node.innerHTML=X('Tomorrow<br><em>is something</em>', 'Dị Ngã<br><em>Tương Lai</em>');
 $('#loading .eyebrow').textContent=T('institute');
 $('.recordNumber').textContent=X('NO.','SỐ')+' 02627 / G-01';
 $('#transition .eyebrow').textContent=X('PROJECT THRESHOLD','DỰ ÁN NGƯỠNG');
 for(const [id,en,vi] of [
 ['#desk','Workstation','Bàn làm việc'],['.topbar .quiet[data-action="pause"]','Pause','Tạm dừng'],
 ['#menuActions','Main menu','Trình đơn chính'],['#workspace','Laboratory','Phòng thí nghiệm'],
 ['#theatre','Observation window','Cửa sổ quan sát'],['#scene','Illustrated laboratory scene','Quang cảnh phòng thí nghiệm'],
 ['#paperWorkspace','Raised paperwork','Hồ sơ đang mở'],['#tabletop','Physical desk objects','Vật dụng trên bàn'],
 ['#ledTerminal','Laboratory status terminal','Bảng trạng thái phòng thí nghiệm'],['#modal .modalHeader button','Close','Đóng']
 ])$(id).setAttribute('aria-label',X(en,vi));
 $$('[data-author]').forEach(n=>n.textContent=authorCredit());$('#pauseHotspot').setAttribute('aria-label',T('pause'));document.documentElement.lang=prefs.locale;$('.menuBottom span').textContent=X('NEXUS / SECTOR 09','NEXUS / KHU 09');$('.redStamp').textContent=X('CLASSIFIED','MẬT');$('.edition').textContent=X('NEXUS · 2627 · PROJECT THRESHOLD','NEXUS · 2627 · DỰ ÁN NGƯỠNG');$$('[data-i18n]').forEach(n=>n.textContent=T(n.dataset.i18n));}
function showMenu(){delivery50=null;stopTape47();stopCorridorSounds();mode='menu';sound.stopProcessing();el.load.hidden=true;el.work.hidden=true;el.ending.hidden=true;el.menu.hidden=false;setText();$('#menuActions').innerHTML=btn('newGame',T('new'),'primary')+btn('continueGame',T('continue'),'', '', !loadSave())+btn('settings',T('settings'))+btn('help',T('help'));}
function modal(title,body,actions='',type='generic',wide=false){modalType=type;$('#modal').dataset.kind=type;$('#modal').classList.toggle('terminalModal',['pause','settings','help','language'].includes(type));$('#modal .modalHeader .eyebrow').textContent=['pause','settings','help','language'].includes(type)?X('THRESHOLD / TERMINAL','NGƯỠNG / ĐIỀU KHIỂN'):X('THRESHOLD / RECORD','NGƯỠNG / HỒ SƠ');$('#modalTitle').textContent=title;$('#modalContent').innerHTML=body;$('#modalContent').scrollTop=0;$('#modalActions').innerHTML=actions;$('#modal').classList.toggle('wide',wide);$('#modalLayer').hidden=false;requestAnimationFrame(()=>$('#modalContent button, #modalActions button, #modalContent select')?.focus({preventScroll:true}));}
function ack41(){if(modalType!=='night41'||!S.current?.mail41)return;S.current.mail41.read=true;dismiss();save();reportDialog()}
function closeModal(){if(modalType==='radio44'){stop44();reportDialog();return}if(modalType==='night41')return ack41();if(['language','briefing','hazard','report','ending','reject'].includes(modalType))return;$('#modalLayer').hidden=true;modalType=null;manualPause=false;if(!hiddenPause)sound.resume();}
function dismiss(){ $('#modalLayer').hidden=true;modalType=null; }
function languageDialog(){setText();modal(T('language'),`<p>${X('Select the language of your records.','Chọn ngôn ngữ hồ sơ của bạn.')}</p><div class="languageChoices">${btn('localeEnglish',X('English','Tiếng Anh'),prefs.locale==='en'?'selected':'')}${btn('localeVietnamese','Tiếng Việt',prefs.locale==='vi'?'selected':'')}</div>`,btn('confirmLanguage',T('confirm'),'primary'),'language');}
function settingsBeforeImmersive(){manualPause=true;sound.pause();modal(T('settings'),`<div class="settingRow"><label for="localeSelect">${T('language')}</label><select id="localeSelect"><option value="en" ${prefs.locale==='en'?'selected':''}>${X('English','Tiếng Anh')}</option><option value="vi" ${prefs.locale==='vi'?'selected':''}>Tiếng Việt</option></select></div>${['master','ambience','sfx','distress'].map(k=>`<div class="settingRow"><label for="vol-${k}">${T(k)}</label><input id="vol-${k}" data-pref="${k}" type="range" min="0" max="1" step=".05" value="${prefs[k]}"></div>`).join('')}<div class="settingRow"><label for="reduced">${T('reduced')}</label><input id="reduced" type="checkbox" data-pref="reduced" ${prefs.reduced?'checked':''}></div><div class="settingRow"><label for="captions">${T('captions')}</label><input id="captions" type="checkbox" data-pref="captions" ${prefs.captions?'checked':''}></div><p class="fineprint">${X('Distress volume does not affect your decisions, scores or discipline.','Âm lượng đau đớn không ảnh hưởng quyết định, điểm hay kỷ luật.')}</p><p class="credit">${authorCredit()}</p>`,btn('exportSave',T('export'),'', '',!S)+btn('importSave',T('import'))+btn('closeModal',T('close'),'primary'),'settings');}
function newGame(){if(loadSave()){modal(T('new'),`<p>${X('Start a new record? The existing automatic record will be replaced. Export it first if you want to keep it.','Bắt đầu hồ sơ mới? Bản lưu tự động hiện tại sẽ bị thay. Hãy xuất trước nếu muốn giữ.')}</p>`,btn('closeModal',T('cancel'))+btn('confirmNew',T('new'),'primary'),'confirm');}else confirmNew();}
function confirmNew(){dismiss();setPapers(false);lastStageKey="";thoughtUntil=0;thoughtCooldownUntil=0;thoughtPending=null;portraitDeparture=null;reactionCaption=null;visualReplays.clear();$("#innerThought").hidden=true;S=initialState();enterDay();}
function enterDay(){
 if(sound.suspended&&!hiddenPause){manualPause=false;sound.resume();}
 $('#toast').hidden=true;toastUntil=0;
 if(S.dayIndex>=DATA.schedule.length){finishCampaign();return;}
 mode='game';el.menu.hidden=true;el.ending.hidden=true;el.work.hidden=false;const d=day();
 if(S.started.includes(d.day)&&S.current&&['trial','selection','audit'].includes(S.phase)){
  S.phase='audit';prepareAudit46(S.current);save();
 }
 if(!S.started.includes(d.day)){if(d.kind==='screen')intakeOrder(d);S.started.push(d.day);S.reportChoice=null;S.supplies+=d.day>1?1:0;
  if(d.kind==='screen'){S.phase='screen';S.cursor=0;const first=daySubjects()[0];recordOf(first.id).visited=true;}
  else{S.phase='config';ensureAssignments();createGroup();}
  save();render();modal(`${X('Shift','Ngày')} ${String(d.day).padStart(2,'0')} · ${P(DATA.acts[d.act])}`,`${incoming36(d)}<p>${E(P(d.story))}</p>${d.day===1?firstShiftIntro():''}<p class="fineprint">${d.kind==='screen'?X('At quota, call all remaining visitors. Close intake when the queue is empty.','Đủ chỉ tiêu thì gọi tất cả người còn chờ. Hết người thì chốt đợt.'):X('Use Registry, Anatomy and Recordings to check the lab sheet. Circle a false claim to reject. Retain only 10/10.','So báo cáo với Hộ tịch, Giải phẫu và Bản ghi. Khoanh mục sai để báo loại. Chỉ giữ hồ sơ đạt 10/10.')}</p>`,btn('beginShift',X('Take the desk','Nhận ca'),'primary'),'briefing');
 }else{render();if(S.phase==='config')startProcessing();else if(S.phase==='processing')startProcessing(true);if(S.phase==='report'||S.intakeReport===d.day)reportDialog();}
}
function ensureAssignments(){const d=day();if(S.assignments[d.batch])return;const chosen=shuffled(S.accepted[d.batch]||[]);S.assignments[d.batch]={};batch().groups.forEach((id,i)=>S.assignments[d.batch][id]=chosen.slice(i*4,i*4+4));}
function createGroup(){const d=day();const ids=S.assignments[d.batch]?.[d.lineage];if(!ids||ids.length!==4)throw Error('Incomplete group assignment');const variants=shuffled([0,1,2,3]);S.current={lineage:d.lineage,ids,configs:ids.map(()=>Math.floor(Math.random()*3)),prepared:false,calibrated:false,protocolIndex:0,selected:0,candidates:ids.map((id,i)=>({id,slot:i,health:100,fatigue:0,scores:[],records:[],config:0,disabled:false,phase:(subject(id).stats.agency%11)*.21,scale:1,variant:variants[i]})),module:null,processingElapsed:0,winner:null};
 planTrials(S.current,S.trialHistory??[],d.day);
}
function renderBeforeImmersive(){if(mode!=='game')return;$('#workspace').dataset.phase=S.phase;$('#desk').dataset.mode=S.phase;guide(X('NEXT','TIẾP THEO'),S.phase==='report'?X('Choose care or archive, then close the shift.','Chọn chăm sóc hoặc lưu bằng chứng rồi kết thúc ngày.'):X('Read the order and the marked instructions.','Đọc đơn hàng và chỉ dẫn đang hiện.'));$('#diagnosticOverlay').hidden=true;setText();const d=day();$('#topDay').textContent=`${T('day')} ${String(d.day).padStart(2,'0')} / 29 · 2627`;$('#phaseLabel').textContent=T(S.phase==='screen'?'screen':S.phase==='config'||S.phase==='processing'?'config':S.phase==='selection'?'result':'trial');$('#topResources').innerHTML=`<span class="resource"><span>${T('trust')}</span><b>${S.trust}</b></span><span class="resource"><span>${T('supplies')}</span><b>${S.supplies}</b></span><span class="resource risk"><span>${T('violations')}</span><b>${S.violations.length}/3</b></span>`;$('#footerStatus').textContent=`NEXUS / ${P(DATA.acts[d.act])}`;
 $('#transition').hidden=S.phase!=='processing';$('#sceneSubtitle').textContent=S.phase==='processing'&&prefs.captions?T('processingCaption'):'';
 if(S.phase==='screen')renderScreen();else if(S.phase==='report')renderReport();else renderConfig();
}
function panels(labels,codes=['','','']){['dossierLabel','actionLabel','ledgerLabel'].forEach((id,i)=>$('#'+id).textContent=labels[i]);['dossierCode','actionMeta','ledgerMeta'].forEach((id,i)=>$('#'+id).textContent=codes[i]);}
function admitted(){return intakeOrder(day()).filter(u=>S.records[u.id]?.status==='fit');}
function waiting(){return daySubjects().filter(u=>!['fit','reported'].includes(S.records[u.id]?.status));}
function quotaMet(){return admitted().length>=batch().quota;}
function nextUnreviewed(){
 const list=daySubjects(),pending=waiting();
 if(quotaMet()||!pending.length)return;
 const u=pending.find(u=>list.indexOf(u)>S.cursor)||pending[0];
 moveSubject(list.indexOf(u));
}
function closeList(){
 if(day().part<day().parts-1){finishIntakeShift();return;}
 const fits=admitted(),k=day().batch;
 // Saves from earlier versions could contain more admissions than places.
 S.accepted[k]=fits.slice(0,batch().quota).map(u=>u.id);
 addJournal(`Intake ${k+1} · ${batch().quota} selected from ${intakeOrder(day()).length}.`,`Đoàn ${k+1} · tuyển ${batch().quota}/${intakeOrder(day()).length}.`);
 ensureAssignments();finishIntakeShift();
}
function confirmIntake(){
 if(S.phase!=='screen'||waiting().length||!quotaMet()||S.clearance&&S.clearance.stage!=='done')return;
 for(const u of admitted().slice(batch().quota))recordOf(u.id).status='reported';
 closeList();
}
function callRemainder(){
 if(S.phase!=='screen'||S.clearance||!quotaMet()||!waiting().length)return;
 const ids=waiting().map(u=>u.id);
 S.clearance={stage:'arriving',elapsed:0,ids};
 portraitDeparture=reactionCaption=deskReply=pendingReply=null;
 warmCorridor(S.clearance);setPapers(false);corridorSound('boots');save();render();
}
// Scene runs on the save clock, independent of render FPS. One job per person.
// Three non-crossing lanes; front row cleared first within each lane.
const clearanceTimings={secondsPerResident:5,settle:1.16,entry:1.36,walk:1.48,bend:2.17,lift:2.68,exit:4.69,round:5.12};
const scenePlans=new WeakMap();
// All corridor positions are fractions of the glass opening. The inner
// edges of the skirting converge at the far threshold.
const backFloor=.54,frontFloor=.983;
function floorSpan(y){
 return .063+.282*clamp((y-backFloor)/(1-backFloor),0,1);
}
// Portraits stop at the belt. Keep that edge below the sill even at the
// back of the queue. The first row retains the screening portrait scale.
const portraitHeight=depth=>.961/(1+.34*depth);
const portraitTop=(height,soloRow)=>soloRow ? .088 : Math.max(.236,1.04-height);
function corridorPlan(q){
 if(scenePlans.has(q))return scenePlans.get(q);
 const count=q.ids.length;
 // Build from the glass out, but keep the painter's order far to near.
 // A half-slot stagger leaves faces visible between the nearer shoulders.
 const seats=[];
 for(let depth=0;seats.length<count;depth++){
  // In a group of four, frame the front pair with two outer faces.
  const capacity=count<=3 ? count : count===4 ? 2 : 2+depth;
  const members=Math.min(capacity,count-seats.length);
  const frontSpan=[0,0,.36,.63,.32][count]??.40;
  const span=depth===0 ? frontSpan : depth===1 ? .74 : .78;
  const spacing=span/Math.max(1,capacity-1);
  const offset=members%2===capacity%2 ? 0 : spacing*.5;
  for(let i=0;i<members;i++){
   const standX=.5+(i-(members-1)/2)*spacing+offset;
   seats.push({depth,standX});
  }
 }
 const ranks=seats.length ? seats.at(-1).depth+1 : 0;
 const cast=q.ids.map((id,index)=>{
  const u=subject(id),portrait=portraitInfo(u),sheet=Number(portrait.sheet.slice(6));
  const {depth,standX}=seats[count-1-index],rank=ranks-1-depth;
  const standH=portraitHeight(depth),standY=portraitTop(standH,ranks===1);
  const seed=u.visualId*17+u.stats.memory*7+u.stats.agency;
  return {id,index,portrait,depth,row:rank,x:standX,seed,slot:portrait.row,sheet,
   start:.46+.104*(index%7)+.037*(seed%7),
   look:.36+.065*(seed%8),hesitates:(seed%6===0), 
   alarm:portrait.compact?portrait.sheet:'alarm'+sheet,fallen:portrait.compact?portrait.sheet:'fallen'+Math.floor(sheet/2),
   standX,standY,standH};
 });
 const lanes=[[],[],[]],order=cast.slice().sort((a,b)=>a.x-b.x);
 order.forEach((actor,i)=>{
  actor.lane=Math.floor(3*(i+.5)/count);
  lanes[actor.lane].push(actor);
 });
 for(const [i,lane] of lanes.entries()){
  lane.sort((a,b)=>b.row-a.row||a.x-b.x);
  lane.forEach((person,j)=>{person.trip=j;});
 }
 const trips=Math.max(...lanes.map(l=>l.length));
 const plan={cast,lanes,trips,ranks,files:[...new Set(['operatorInk','wardenReturn','wardenStep43',...cast.flatMap(u=>[u.alarm,u.fallen])])]};
 scenePlans.set(q,plan);return plan;
}
// A vacant rank opens space for the queue to step closer. Reconstruct the
// movement from the saved scene clock so pausing/loading cannot reset it.
function queueAdvance(plan,q){
 const vacant=Array(plan.ranks).fill(0);
 for(const a of plan.cast){
  vacant[a.depth]=Math.max(vacant[a.depth],q.hits?.[a.id]?.at??Infinity);
 }
 let cleared=0;
 for(let d=0;d<vacant.length;d++){
  cleared=Math.max(cleared,vacant[d]);
  vacant[d]=cleared;
 }
 return at=>{
  let steps=0;
  for(const end of vacant){
   if(at<=end+.25)break;
   steps+=easeMotion((at-end-.25)/.75);
  }
  return steps;
 };
}
function warmCorridor(q){
 const plan=corridorPlan(q);
 const files=touchScreen.matches?[...plan.files,'wardenWalk','wardenHaul','impactInk',...plan.cast.map(a=>a.portrait.sheet)]:plan.files;
 let ready=true;
 for(const file of files)if(!imageByKey(file))ready=false;
 return ready;
}
function corridorSound(key,level=1,bus='sfx',rate=1){
 const a=sound.play(key,bus);
 if(!a)return;
 a.dataset.corridor='true';
 a.dataset.level=String(level);
 if(rate!==1){a.preservesPitch=false;a.playbackRate=rate;}
 sound.update();
}
function residentCry(q,id){
 const person=subject(id);
 // Alternate voices within each group even when consecutive IDs share parity.
 const count=Object.keys(q.hits).filter(k=>subject(k).sex===person.sex).length;
 const take=1+(count-1)%2;
 const speed=.95+(permit(person).n*7%12)*.009;
 corridorSound('cry'+person.sex+take,.96,'distress',speed);
}
// One crowd track across the ready/aim boundary, including resumed saves.
let fearTake=null;
function updateCorridorAudio(){
 const q=mode==='game'&&S?.phase==='screen'?S.clearance:null;
 const active=q&&(['ready','aim'].includes(q.stage)||(q.stage==='arriving'&&q.elapsed>.45));
 if(fearTake&&!sound.nodes.has(fearTake))fearTake=null;
 if(!active){
  if(fearTake){fearTake.pause();sound.nodes.delete(fearTake);fearTake=null;}
  return;
 }
 if(!sound.unlocked||sound.suspended||manualPause||hiddenPause||!$('#modalLayer').hidden)return;
 const armed=q.stage==='aim',remaining=q.ids.length-Object.keys(q.hits||{}).length;
 if(!fearTake&&remaining){
  corridorSound('panic43',.76,'distress',.87+.035*(remaining%5));
  fearTake=sound.play('crowdFear','distress');
  if(!fearTake)return;
  fearTake.dataset.corridor='true';
  fearTake.loop=true;
  fearTake.playbackRate=.96+.015*(q.ids.length%6);
 }
 if(!fearTake)return;
 const tail=armed?q.elapsed-(q.lastShot??-2):2;
 const voices=remaining?Math.min(1,.56+.09*remaining):clamp(1-tail/.78,0,1);
 const approach=q.stage==='arriving'?clamp((q.elapsed-.45)/.8,0,1):1;
 const gain=(armed?.87:.96)*voices*approach*(.76+.24*clamp(tail/.15,0,1));
 fearTake.dataset.level=String(gain);
 fearTake.volume=clamp(prefs.master*prefs.distress*gain,0,1);
}
function stopCorridorSounds(){
 for(const a of sound.nodes)if(a.dataset.corridor){a.pause();sound.nodes.delete(a);}
}
function executeOrder(){
 const q=S.clearance;
 if(S.phase!=='screen'||q?.stage!=='ready')return;
 q.stage='aim';q.elapsed=0;q.hits={};q.misses=[];last=performance.now();
 corridorSound('v8-relay');save();render();
}
let aimView=null,aimPoint=null;
let gunPose=null;
function drawPlayerWeapon(gun,box,u,v,t,kick,still,raise){
 // Rotate the entire image around the forearm. The cursor stays instantaneous
 // while the shoulder follows with a short, frame-rate independent lag.
 if(!gunPose||t<gunPose.at)gunPose={u,v,at:t};
 const follow=still?1:1-Math.exp(-Math.max(0,t-gunPose.at)*25);
 gunPose.u+=(u-gunPose.u)*follow;gunPose.v+=(v-gunPose.v)*follow;gunPose.at=t;
 const yaw=gunPose.u-.5,pitch=gunPose.v-.5;
 // Move the sight continuously with the cursor. Anchor the supporting
 // arm just beyond the lower edge even at the steepest pitch or recoil.
 const angle=clamp(.065+.29*yaw-.165*pitch,0,.29)+kick*.049;
 const scale=box.height/768*(1.04-.45*pitch+.08*yaw);
 const mx=box.width*(.606+.32*yaw)+kick*scale*13;
 const my=box.height*(1.026+.72*(1-raise))-scale*(329*Math.cos(angle)-111*Math.sin(angle))-kick*scale*14;
 ctx.save();
 ctx.translate(mx,my);
 ctx.rotate(angle);
 ctx.scale(scale,scale);
 // Anchor the native 1536x1024 illustration at the front sight.
 ctx.drawImage(gun,-173,-145,711,474);
 if(kick>.28){
  ctx.globalAlpha=kick;
  ctx.translate(-13,6);
  const radius=94,flash=ctx.createRadialGradient(0,0,0,0,0,radius);
  flash.addColorStop(0,'#fff7ce');flash.addColorStop(.3,'#ffb33e');flash.addColorStop(1,'#ff8c0000');
  ctx.fillStyle=flash;ctx.fillRect(-radius,-radius,2*radius,2*radius);
 }
 ctx.restore();
}
const timeLimit=q=>clearanceTimings.secondsPerResident*q.ids.length;
const clockText=secs=>[Math.floor(secs/60),secs%60].map(v=>String(v).padStart(2,'0')).join(':');
function refreshCountdown(q){
 const clock=$('#orderClock');
 if(!clock)return;
 const now=q.stage==='ready'?0:Object.keys(q.hits).length===q.ids.length?q.lastShot:q.elapsed;
 const left=Math.max(0,Math.ceil(timeLimit(q)-now));
 const digits=clockText(left);
 if(clock.textContent!==digits)clock.textContent=digits;
 clock.classList.toggle('urgent',q.stage==='aim'&&left<=clearanceTimings.secondsPerResident);
}
function failOrder(q){
 const count=q.ids.filter(id=>!q.hits[id]).length;
 q.stage='expired';aimPoint=aimView=null;
 const reason={en:`Order expired. ${count} left alive. Capital violation.`,vi:`Hết giờ. Còn ${count} người sống. Vi phạm đặc biệt nghiêm trọng.`};
 S.violations.push({id:'orderExpired',day:day().day,reason});
 addJournal(reason.en,reason.vi,'violation');
 stopCorridorSounds();sound.play('v7-violation');
 finishCampaign('sentence');
}
const scanPixel=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
scanPixel.canvas.width=scanPixel.canvas.height=1;
function hasInk(im,x,y){
 scanPixel.clearRect(0,0,1,1);
 scanPixel.drawImage(im,Math.floor(x),Math.floor(y),1,1,0,0,1,1);
 return scanPixel.getImageData(0,0,1,1).data[3]>75;
}
function aimAt(e){
 const view=aimView;
 if(turnPaused||!view||mode!=='game'||S?.phase!=='screen'||S.clearance!==view.q||view.q.stage!=='aim'||manualPause||hiddenPause||papersOpen||!$('#modalLayer').hidden)return;
 const box=el.canvas.getBoundingClientRect(),x=(e.clientX-box.left)/displayScale-view.x,y=(e.clientY-box.top)/displayScale-view.y;
 if(x<0||y<0||x>=view.w||y>=view.h)return;
 return {x,y};
}
document.addEventListener('pointermove',e=>{
 const p=aimAt(e);
 if(p)aimPoint=p;
});
document.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary||e.target.closest('button,input,select,[data-action]'))return;
 const point=aimAt(e);
 if(!point)return;
 const {q,targets,w,h}=aimView;
 if(q.elapsed+Math.max(0,(performance.now()-last)/1000)>=timeLimit(q)||!targets.length||q.elapsed-(q.lastShot??-1)<.22||!warmCorridor(q))return;
 aimPoint=point;
 q.lastShot=q.elapsed;
 corridorSound('report43',.85,'sfx',.96+.065*Math.random());
 corridorSound('akReport',.54,'sfx',.86+.065*Math.random());
 for(let i=targets.length-1;i>=0;i--){
  const b=targets[i],u=(point.x-b.x)/b.w,v=(point.y-b.y)/b.h;
  if(u<0||v<0||u>=1||v>=1)continue;
  const [sx,sy,sw,sh]=b.frame.source;
  if(!hasInk(b.im,sx+u*sw,sy+v*sh))continue;
  if(q.hits[b.id])return;
  q.hits[b.id]={at:q.elapsed,u,v,k:b.k};
  residentCry(q,b.id);
  save();render();return;
 }
 q.misses.push([point.x/w,point.y/h]);
 if(q.misses.length>32)q.misses.shift();
 save();
},true);
function updateClearance(dt){
 const q=S.clearance;
 if(!q||!['arriving','guards','aim','entry','cleanup'].includes(q.stage))return;
 const last=q.elapsed,t=clearanceTimings;
 if(!warmCorridor(q))return;
 q.elapsed+=dt;
 const crossed=when=>last<when&&q.elapsed>=when;
 if(q.stage==='arriving'){
  if(q.elapsed<arrivalDuration(q))return;
  q.stage='ready';
 }else if(q.stage==='guards'){
  // Resume older checkpoints without silently taking any shots.
  q.stage='aim';q.hits={};q.misses=[];
 }else if(q.stage==='aim'){
  refreshCountdown(q);
  if(q.ids.some(id=>!q.hits[id])){
   if(q.elapsed>=timeLimit(q))return failOrder(q);
   if(Math.floor(last)!==Math.floor(q.elapsed))save();
   return;
  }
  if(q.elapsed-q.lastShot<t.settle)return;
  aimView=aimPoint=null;
  q.stage='entry';corridorSound('small-door');corridorSound('boots');
 }else if(q.stage==='entry'){
  if(q.elapsed<t.entry)return;
  q.stage='cleanup';corridorSound('boots');
 }else{
  const {trips}=corridorPlan(q);
  const trip=Math.floor(q.elapsed/t.round),base=t.round*trip;
  if(trip<trips){
   if(crossed(base+t.bend-.72))corridorSound('filter-breath',.83,'sfx',.88+(trip%3)*.12);
   if(trip>0&&crossed(base)){corridorSound('boots');save();render();}
   if(crossed(base+t.bend-.31))corridorSound('rustle',.44);
   if(crossed(base+t.lift))corridorSound('boots',.9);
   return;
  }
  q.stage='done';
  for(const id of q.ids){
   const r=recordOf(id);
   r.status='reported';r.reportedDay=day().day;r.decision={action:'clearance',day:day().day};
  }
  addJournal(`Quota filled. ${q.ids.length} waiting residents executed without review. ${q.ids.join(', ')}`,`Đủ chỉ tiêu. ${q.ids.length} người còn chờ bị xử bắn khi chưa xét hồ sơ. ${q.ids.join(', ')}`,'decision');
 }
 q.elapsed=0;save();render();
}
const arrivalDuration=q=>1.35+Math.min(q.ids.length-1,9)*.2;
function intakeCue(){
 const stage=S.clearance?.stage,n=S.clearance?.ids.length??waiting().length;
 if(stage==='arriving')return ['callRemainder',X('Wait for everyone to reach the window.','Chờ mọi người tới đủ trước ô kính.')];
 if(stage==='ready'){
  const total=clockText(timeLimit(S.clearance));
  return ['executeOrder',X(`Red button · ${n} to clear in ${total}. Failure means execution.`,`Nút đỏ · ${n} người trong ${total}. Quá giờ còn người sống sẽ bị xử tử.`)];
 }
 if(stage==='aim'){
  const left=n-Object.keys(S.clearance.hits).length;
  return ['',left?X(`Click to fire · ${left} left`,`Bấm để bắn · Còn ${left} người`):X('Calling the crew','Đang gọi đội dọn dẹp')];
 }
 if(stage==='entry')return ['',X('Crew entering','Đội dọn dẹp đang vào')];
 if(stage==='cleanup'){const round=1+Math.floor(S.clearance.elapsed/clearanceTimings.round);return ['',X('Clearing the corridor','Đang dọn hành lang')+' · '+round+'/'+corridorPlan(S.clearance).trips];}
 if(stage==='done'||!n)return ['finishScreen',X('Queue empty. Press Close intake.','Hết người chờ. Bấm Chốt đợt để kết thúc ca.')];
 if(quotaMet())return ['callRemainder',X(`Quota full. Call all ${n} waiting residents.`,`Đủ chỉ tiêu. Gọi cả ${n} người còn chờ.`)];
 return null;
}
function renderConfig(){
 $('#scenePlate').textContent=T('processing');
 $('#sceneStatus').textContent=lineage(S.current.lineage).name;
 for(const id of ['subjectCaption','specimenButtons','dossierContent','actionContent','ledgerContent'])$('#'+id).replaceChildren();
}
function startProcessing(resume=false){const g=S.current;setPapers(false);thoughtPending=1;if(!resume){S.phase='processing';g.processingElapsed=0;g.candidates.forEach((c,i)=>c.config=g.configs[i]);save();}render();$('#transitionText').textContent=T('processing');$('#transition').animate([{opacity:0},{opacity:1}],{duration:prefs.reduced?0:650,fill:'forwards'});sound.play('shutter-close');if(g.processingElapsed<20)sound.play('processing','distress');}


// One sheet per subject. The two independent columns are stored as data,
// so reopening the file or switching languages cannot regenerate a discrepancy.
const fields49=[
 ['Name','Họ tên'],['ID','ID'],['Head','Đầu'],['Chest','Ngực'],['Arms','Tay'],
 ['Legs','Chân'],['Back','Lưng'],['Tests','Đánh giá'],['Signature','Chữ ký'],['Seal','Dấu mộc']
];
// Each entry describes a measurement site in anatomical order. Paired readings are left / right.
const sites49={
 A:['Gills|Mang','Air sac|Túi khí','Webbing|Màng bơi','Fin|Vây đuôi','Spines|Gai lưng'],
 B:['Visor|Màng mắt','Air lung|Phổi khí','Grips|Móc bám','Pads|Đệm bám','Shield|Giáp lưng'],
 C:['Jaw|Hàm','Crop|Diều','Claws|Vuốt','Soles|Gan chân','Filter|Túi lọc'],
 D:['Larynx|Thanh quản','Bellows|Bầu hơi','Tendons|Gân tay','Heels|Gót','Reeds|Ống vang'],
 E:['Crest|Mào','Rib cage|Lồng sườn','Borers|Mũi khoan','Spurs|Cựa','Plate|Giáp'],
 F:['Sinus|Xoang','Alveoli|Phế nang','Valves|Van khí','Pads|Đệm chân','Vents|Khe khí'],
 G:['Occiput|Chẩm','Sternum|Ức','Elbows|Khuỷu','Knees|Gối','Yoke|Đai vai'],
 H:['Skull|Hộp sọ','Ribs|Xương sườn','Wrists|Cổ tay','Ankles|Cổ chân','Spine|Cột sống'],
 I:['Temple|Thái dương','Heart|Tim','Palms|Lòng tay','Soles|Gan chân','Gland|Tuyến'],
 J:['Cortex|Vỏ não','Plexus|Đám rối','Digits|Ngón','Heels|Gót','Nodes|Hạch'],
 K:['Ear|Tai','Diaphragm|Cơ hoành','Folds|Nếp da','Calves|Bắp chân','Fur|Lông'],
 L:['Cornea|Giác mạc','Airway|Khí quản','Hooks|Móc','Talons|Móng','Feelers|Râu']
};
const signatures49=[
 ['E. Vale','M5 26 Q32 4 34 8 Q29 4 13 17 L26 16 Q-2 31 18 30 L42 18 M39 8 L35 32 Q46 10 58 5 M53 20 Q39 32 56 22 Q57 33 69 9 Q56 34 75 20 Q64 30 90 21 M15 34 L88 28'],
 ['R. Voss','M6 31 Q26 -5 22 9 L11 32 M6 17 C34 -7 46 12 18 20 L44 34 M36 8 L40 28 L61 5 Q53 13 51 21 C43 34 65 23 58 18 L72 16 Q59 19 70 25 Q75 27 63 29 L87 15 L80 25 L93 23'],
 ['I. Kroll','M5 11 L33 6 M21 10 L13 30 L29 23 M48 4 L32 31 L56 7 L39 22 L62 33 M51 23 Q60 11 57 24 Q74 11 67 23 Q57 32 87 6 Q66 36 94 12 M12 35 L85 29'],
 ['M. Ives','M4 29 L17 7 L13 26 L32 6 L22 30 Q35 17 37 24 M37 9 L57 5 M47 8 L39 28 L53 23 L54 29 L69 13 Q55 32 77 19 Q75 13 69 27 L88 16 Q75 24 93 26 L34 34'],
 ['A. Holt','M4 29 L32 4 L20 30 M5 20 L39 17 M47 6 L36 29 M58 6 L49 30 M31 21 L68 14 C42 33 73 29 75 7 Q57 36 87 15 L78 28 L95 18 M71 13 L97 9'],
 ['T. Rill','M4 13 L39 5 L23 8 L11 32 L27 24 M42 6 L28 30 M30 14 C54 -4 69 9 36 20 L63 33 M50 24 L60 17 L59 25 Q65 22 76 4 Q63 38 92 6 L79 26 L95 21 M60 11 L62 10']
];
function valid46(r){
 if(r.id==='tests')return [3,4].includes(r.raw.length)&&r.raw.length===r.value.length&&r.raw.every((n,i)=>n>=90&&n<=100&&n===r.value[i]);
 return r.raw===r.value;
}
const stamped46=rows=>rows.length===10&&new Set(rows.map(r=>r.id)).size===10&&rows.every(r=>r.ink===1&&valid46(r));
function prepareAudit46(g){
 if(g.auditVersion===49)return;
 const old=g.audit46;
 g.mail41=null;g.detail=null;
 if(!g.tests||g.tests.length>4)planTrials(g,S.trialHistory??[],day().day);
 const rand=n=>Math.floor(Math.random()*n),pick=a=>a[rand(a.length)];
 const upper='ABCDEFGHIJKLMNOPQRSTUVWXYZ',numbers='0123456789';
 function serial(){
  const chars=[pick(upper),pick(numbers),pick('Il1'),pick('O0Q')];
  while(chars.length<20)chars.push(pick(upper+numbers+numbers+'l'));
  return shuffled(chars).join('');
 }
 function alter(str){
  const pairs={I:'l',l:'I',O:'0',0:'O',Q:'O',1:'I',S:'5',5:'S',B:'8',8:'B',V:'Y',Y:'V',D:'O'};
  const places=Array.from(str,(_,i)=>i).filter(i=>pairs[str[i]]);
  const i=pick(places);
  return str.slice(0,i)+pairs[str[i]]+str.slice(i+1);
 }
 const oldOK=r=>!!r&&r.tag===r.file&&r.value===r.raw&&r.value>=r.min&&r.value<=r.max;
 const living=shuffled(g.candidates.filter(c=>!specimenDead(c)));
 const survivor=(old&&living.find(c=>old[c.slot]?.every(oldOK)))||living[0];
 const faults=shuffled(Array.from({length:10},(_,i)=>i));
 let rejected=0;
 const staff=shuffled(signatures49.map((_,i)=>i));
 g.audit46=g.candidates.map((c,k)=>{
  const resident=subject(c.id),rows=[],legacy=old?.[k];
  // There is always a borderline rejection. Later files can contain independent errors.
  const bad=new Set();
  if(c!==survivor){
   if(specimenDead(c)||legacy)bad.add(7);
   if(!legacy){
    const count=rejected++===0?1:1+rand(2+(S.dayIndex>=9?1:0));
    while(bad.size<count)bad.add(faults.pop());
   }
  }
  function field(id,raw,forgery){
   rows.push({id,raw,value:bad.has(rows.length)?forgery:raw,ink:0});
  }
  const name=resident.name+' '+pick(upper)+'. '+pick(upper)+'. '+pick(['RlId','Ilve','Voss','Ollin','Dyer','LyII','Slade','Kroll','Ives','Vail']);
  const code=serial();
  field('name',name,alter(name));
  field('id',code,alter(code));
  for(const [j,key] of ['head','chest','arms','legs','back'].entries()){
   const a=12+rand(78),b=a+rand(9)-4,delta=pick([-2,-1,1,2]);
   const reading=(x,y)=>j===2||j===3?x+' / '+y+' mm':x+'.'+y+' mm';
   const fraction=rand(10);
   const raw=reading(a,j===2||j===3?b:fraction);
   const mismatch=j===2||j===3?(rand(2)?reading(a,b+delta):reading(a+delta,b)):reading(a,(fraction+10+delta)%10);
   field(key,raw,mismatch);
  }
  const scores=g.tests.map((_,i)=>specimenDead(c)?0:legacy&&!oldOK(legacy[i])?85:90+rand(11));
  const entry=scores.slice(),j=rand(entry.length);
  if(bad.has(7)&&!legacy&&!specimenDead(c)){
   if(rand(2))entry[j]=scores[j]=82+rand(8);
   else entry[j]=scores[j]===100?99:scores[j]+1;
  }
  field('tests',scores,entry);
  if(legacy?.every(v=>v.ink))rows[7].ink=legacy.every(v=>v.ink===1)?1:-1;
  const signer=staff[k];
  // A substituted stroke can carry the right printed name.
  field('signature',signer+'-'+signer,signer+'-'+((signer+1+rand(5))%6));
  const stamp=g.lineage+'-'+String(100+rand(900));
  field('seal',stamp,pick(['missing','faded','broken',stamp.slice(0,-1)+((+stamp.at(-1)+1)%10)]));
  return rows;
 });
 g.auditVersion=49;casework50(g);
 g.selected=old?g.selected:0;g.protocolIndex=0;g.module={status:'audit',elapsed:0,results:[],records:{}};
}

function auditHelp46(){
 modal(X('Investigate the lab','Đối chứng báo cáo'),`<div class="rules45">
 <p>${X('Registry · If samples are mixed, match every band to open the original. Check name, ID, pen strokes and intact seal. Anatomy · Align both pulses with ±, then compare five readings, left first.','Hộ tịch · Nếu mẫu bị trộn, chọn ống khớp từng vạch để mở sổ. So tên, ID, chữ ký và dấu nguyên vẹn. Giải phẫu · Dùng ± để khớp hai nhịp, so 5 số đo, trái trước.')}</p>
 <p>${X('Recordings are out of sequence. Match by test code. Each score must agree and reach 90. Tap ?? and match the knocks to recover a score.','Bản ghi có thể đảo thứ tự. Dò theo mã bài, từng điểm phải khớp và đạt từ 90. Chạm ?? và chọn nhịp gõ trùng mẫu để khôi phục điểm.')}</p>
 <p>${X('Circle a false entry on the paper to justify destruction. Tap again to erase. Retain only 10/10. A false accusation or an invalid clearance costs one incident. Find every fault on first submission for +1 support.','Chạm mục sai trên giấy để khoanh làm bằng chứng tiêu hủy. Chạm lại để xóa. Chỉ giữ khi đạt 10/10. Quy sai hoặc duyệt nhầm tính một vi phạm. Tìm đủ lỗi ngay lần chốt đầu được thêm 1 hỗ trợ.')}</p>
 </div>`,btn('closeModal',T('close'),'primary'),'rules45');
}

// Signal recovery is an overlay on raw evidence. Never rewrite a score.
const whispers52={
 A:['I have gills now. Why am I still drowning?','Tôi có mang rồi. Sao tôi vẫn chết đuối?'],
 B:['They sealed my eyes open for the long watch.','Họ khâu mắt tôi mở suốt ca gác.'],
 C:['The filter caught a tooth. It was mine.','Túi lọc giữ lại một cái răng. Của tôi.'],
 D:['When the siren sounds, that’s my throat.','Mỗi lần còi hú, đó là cổ họng tôi.'],
 E:['They count the metres. I count the broken teeth.','Họ đếm từng mét. Tôi đếm răng gãy.'],
 F:['Someone upstairs breathes through me.','Có người trên kia đang thở bằng phổi tôi.'],
 G:['They took the weight off. I still can’t stand.','Họ dỡ tải rồi. Tôi vẫn không đứng lên được.'],
 H:['The hinges only hurt when the door opens.','Bản lề chỉ đau khi có người mở cửa.'],
 I:['My pulse is keeping the lamps on.','Đèn còn sáng chừng nào tim tôi còn đập.'],
 J:['Someone else remembers my mother now.','Giờ ký ức về mẹ tôi thuộc về người khác.'],
 K:['I hear the next room through my bones.','Tôi nghe tiếng phòng bên qua xương mình.'],
 L:['I can feel you reading this.','Tôi cảm thấy anh đang đọc những dòng này.']
};
function intercept52(g,files){
 const slots=shuffled(files.map((_,i)=>i).filter(i=>!files[i].decision&&!specimenDead(g.candidates[i])));
 const count=day().day<6?1:day().day<16?2:3;
 for(const i of slots.slice(0,count)){
  const u=subject(g.ids[i]),recorded=!!S.records[u.id]?.knocks;
  const length=4+Number(day().day>=6)+Number(day().day>=16);
  const bits=knockCode(u).slice(0,length),positions=shuffled(bits.map((_,j)=>j));
  const target=bits.join('');
  const traces=shuffled([target,...positions.slice(0,recorded?1:2).map(pos=>bits.map((bit,k)=>bit^(pos===k)).join(''))]);
  files[i].signal52={row:files[i].order[i%g.tests.length],target,traces,recorded,solved:false};
 }
 g.intercept52=true;
}
function trace52(pattern){
 const label=[...pattern].map(n=>n==='1'?X('long','dài'):X('short','ngắn')).join(', ');
 return `<span class="trace52" role="img" data-rhythm="${pattern}" aria-label="${label}">${[...pattern].map(n=>`<i class="beat${n}"></i>`).join('')}</span>`;
}
function receiver52(g,s){
 const title=s.recorded?X('Glass','Cửa kính'):X('Intake','Cửa vào');
 return `<section class="receiver52 ${s.recorded?'clean52':''}"><div><b>${g.tests[s.row]} · ${title}</b>${trace52(s.target)}${btn('repeat52','▶ '+X('Replay','Nghe lại'))}</div>
 ${s.traces.map((code,j)=>markupButton('tune52',`<b>0${j+1}</b>${trace52(code)}<em>${s.failed===j?'×':'↳'}</em>`,'',`data-index="${j}"`)).join('')}</section>`;
}
function ghost52(g,s){
 const u=subject(g.ids[g.selected]);
 const text=s.solved?X(...whispers52[g.lineage]):s.failed!=null?X('That isn’t my voice. Try again.','Đó không phải giọng tôi. Thử lại đi.'):s.recorded?X('You knocked first. I remember you.','Anh đã gõ trước. Tôi vẫn nhớ anh.'):X('It’s me. Listen to the glass.','Là tôi đây. Hãy nghe tiếng gõ trên kính.');
 return `<aside class="ghost52 ${g.selected<2?'right52':''}" role="status">${portraitThumb(u)}<div><b>${E(u.name)}　/　${g.tests[s.row]}</b><span>${text}</span></div></aside>`;
}
function recover52(g,f,choice){
 const s=f.signal52,c=g.candidates[g.selected];
 if(!s||s.solved)return;
 stopTape47();
 f.feed=2;f.receiver52=true;
 const root=$('#audit46');
 root.classList.remove('zoom50');
 attention.set(c,time);
 if(choice==null){
  replay47(g,s.row);
  if(tape47){tape47.sequence=s.target;tape47.beat=-1}
 }else{
  s.solved=s.target===s.traces[choice];
  if(!prefs.reduced)replyMotion={c,start:time,gain:+s.solved,recall:true};
  if(s.solved){
   f.receiver52=false;
   const title=g.tests[s.row]+' · '+subject(c.id).name+' · ';
   const [en,vi]=whispers52[g.lineage];
   addJournal(title+en,title+vi,'decision');
   play38('v8-relay',.52,1.16);play38('pane-thud',.57,.8);
  }else{
   s.failed=choice;
   play38('kit-radio',.54,.73);play38('v7-'+g.lineage+'-pain',.57,.85+g.selected*.055,'distress');
  }
 }
 save();auditDesk46();
}


// Misregistered films conceal the source, never modify the signed readings.
// Prefer a different patient from the lost-signal case. Preserve signed saves.
function mountFilms53(g,files){
 const slots=shuffled(files.map((_,i)=>i).filter(i=>!files[i].decision&&!specimenDead(g.candidates[i])))
  .sort((a,b)=>Number(!!files[a].signal52)-Number(!!files[b].signal52));
 for(const i of slots.slice(0,day().day<10?1:2)){
  const limit=day().day<6?3:day().day<16?5:7;
  const stop=1+Math.floor(Math.random()*limit);
  files[i].film53={limit,position:0,offset:Math.random()<.5?-stop:stop,read:false};
 }
 g.films53=true;
}
function pulse53(g,i){
 // One profile per former resident. The pre- and post-operative traces share a beat.
 const n=permit(subject(g.ids[i])).n+g.lineage.charCodeAt(0)*11;
 let path='M-240 48';
 for(let j=-2;j<6;j++){
  const x=j*112+(n%11),k=(n+8*j+71)%7;
  path+=` H${x} q5 ${-6-k} 11 0 h6 l5 7 6 ${-35-k*3} 6 ${47+k*2} 6 ${-19+k} h6 q13 ${-22+k*2} 26 0 l8 ${4-k} 8 ${k-4}`;
 }
 return path;
}
function scope53(g,f){
 const film=f.film53,i=g.selected,u=subject(g.ids[i]),path=pulse53(g,i);
 const x=film.position+film.offset;
 const label=X('Align the pulses','Chồng khít hai nhịp');
 return `<div class="scope53">
 <div class="negative53">${specimenThumb(g.candidates[i])}${portraitThumb(u)}</div>
 <section class="leads53">
 <div><span>01　${X('Before','Trước')}</span><b>${E(u.name)}</b></div>
 <div><span>02　${X('After','Sau')}</span><b>${g.lineage}-${i+1}</b></div>
 </section>
 <svg viewBox="0 0 420 86" preserveAspectRatio="none" aria-label="${label}" role="img">
 <path d="${path}" stroke="#a0ffcf"/><path class="channel53" d="${path}" stroke="#ff925e" stroke-dasharray="5 2" transform="translate(${x*7} 0)"/></svg>
 <div class="knob53">${btn('jog53','−','','data-index="-1" aria-label="'+X('Shift left','Dịch trái')+'"')}<input type="range" step="1" min="${-film.limit}" max="${film.limit}" value="${film.position}" aria-label="${label}">${btn('jog53','+','','data-index="1" aria-label="'+X('Shift right','Dịch phải')+'"')}</div>
 </div>`;
}
function dialFilm53(g,f,value){
 const film=f.film53;
 if(S.current!==g||S.phase!=='audit'||g.files50[g.selected]!==f||f.feed!==1||!film||film.read)return;
 const pos=clamp(value,-film.limit,film.limit);
 if(pos===film.position)return;
 film.position=pos;
 const scope=$('#audit46 .scope53'),shift=pos+film.offset;
 scope.querySelector('.channel53').setAttribute('transform',`translate(${shift*7} 0)`);
 scope.querySelector('input').value=pos;
 scope.classList.toggle('aligned53',!shift);
 play38('pane-tick',.31,1.23-Math.abs(shift)*.036);
}
function lockFilm53(g,f){
 const film=f.film53;
 if(S.current!==g||S.phase!=='audit'||g.files50[g.selected]!==f||f.feed!==1||!film||film.read)return;
 if(film.position+film.offset!==0){save();return}
 film.read=true;
 const c=g.candidates[g.selected],resident=subject(c.id);
 attention.set(c,time);
 if(!prefs.reduced)replyMotion={c,start:time,gain:1,recall:true,film53:true};
 play38('scan',.42,.77);
 play38('v7-'+g.lineage+'-pain',.62,.78+(permit(resident).n%8)*.044,'distress');
 nextVoiceV7=time+3;
 const key=resident.name+' · '+g.lineage+'-'+(g.selected+1);
 addJournal(key+' · Two bodies. The same pulse.',key+' · Hai cơ thể. Cùng một nhịp mạch.','decision');
 save();auditDesk46();
}
function wireScope53(g,f,root){
 const dial=root.querySelector('.knob53 input');
 if(!dial)return;
 dial.oninput=()=>dialFilm53(g,f,Number(dial.value));
 dial.onchange=()=>lockFilm53(g,f);
}
function afterimage53(g){
 const u=subject(g.ids[g.selected]),word=S.records[u.id]?.desk45?.word;
 const line=word?X('Please. I still know the password.','Làm ơn. Tôi vẫn nhớ mật khẩu.'):X(...whispers52[g.lineage]);
 const text=word?password53({word:word[0],digit:word[1]})+'… '+line:line;
 return `<aside class="ghost52 memory53 ${g.selected<2?'right52':''}" role="status">${portraitThumb(u)}<div><b>${E(u.name)}　/　${X('Pulse restored','Đã khớp mạch')}</b><span>${E(text)}</span></div></aside>`;
}


// Custody reconstruction is independent of the ten reported values.
function mountRack54(g,files){
 if(g.rack54)return;
 g.rack54=true;
 const available=shuffled(files.filter(f=>!f.decision));
 for(const f of available.slice(0,day().day<8?1:2)){
  const n=day().day<8?5:day().day<18?6:7;
  const pattern=Array.from({length:n},()=>Math.floor(Math.random()*3));
  const offsets=shuffled([...pattern.keys()]);
  const alt=(i,delta)=>pattern.map((y,k)=>k===offsets[i]?(y+delta)%3:y);
  f.rack54={key:pattern.join(''),samples:shuffled([pattern,alt(0,1),alt(1,2)].map(a=>a.join(''))),read:false};
 }
}
function gel54(code){
 return `<span class="gel54" data-bands="${code}" aria-hidden="true">${[...code].map(y=>`<i style="--lane:${y}"></i>`).join('')}</span>`;
}
function rack54(f){
 const r=f.rack54;
 const label=code=>[...code].map(y=>X(['top','middle','bottom'][y],['trên','giữa','dưới'][y])).join(', ');
 return `<section class="rack54"><header><b>${X('Tissue bank','Kho mô')}</b><span>${r.miss!=null?X('Rejected · wrong donor','Sai người hiến mô'):X('Slide from the chamber','Mẫu trong buồng')}</span></header>
 <div class="targetGel54" role="img" aria-label="${label(r.key)}">${gel54(r.key)}</div>
 <div class="samples54">${r.samples.map((code,i)=>markupButton('tube54',`<i class="vial54"></i><b>0${i+1}</b>${gel54(code)}`,'',`data-index="${i}" aria-label="0${i+1} · ${label(code)}" aria-pressed="${i===r.miss}"`)).join('')}</div></section>`;
}
function readTube54(g,f,i){
 const r=f.rack54;
 if(!r||r.read||f.feed!==0||!r.samples[i])return;
 const c=g.candidates[g.selected];
 if(r.key===r.samples[i]){
  r.read=true;
  play38('scan',.52,.85);
 }else{
  r.miss=i;
  play38('pane-thud',.78,.84);
  play38('v7-'+g.lineage+'-pain',.39,.8+(c.variant??c.slot)*.05,'distress');
 }
 if(!prefs.reduced&&!specimenDead(c))replyMotion={c,start:time,gain:!r.read,recall:true};
 save();auditDesk46();
}
function disposition54(g,files){
 const entries=files.map((v,k)=>{
  const u=subject(g.ids[k]),keep=v.decision===1;
  const reason=v.pins.map(j=>X(...fields49[j])).join(' · ');
  const save=g.voice54===k;
  return `<article class="${keep?'retain54':'purge54'}">
  <header>${g.lineage}-${k+1}　${E(u.name)}</header>
  <div class="jar54">${specimenThumb(g.candidates[k])}${portraitThumb(u)}</div>
  <strong>${keep?X('RETAIN','GIỮ LẠI'):X('DESTROY','TIÊU HỦY')}</strong>
  <small>${keep?'10 / 10':reason}</small>
  ${keep?`<b>${X('Transfer','Chuyển đi')}</b>`:btn('voice54',save?X('● Recorded','● Đã ghi'):X('○ Save voice','○ Ghi giọng'),'',`data-index="${k}" aria-pressed="${save}"`)}</article>`;
 }).join('');
 const u=g.voice54!=null&&files[g.voice54]?.decision===-1?subject(g.ids[g.voice54]):null;
 const note=u?`<b>${E(u.name)}</b>　“${E(P(u.wish))}”`:X('Their voices will be erased. You can keep one on the last tape.','Giọng nói của họ sẽ bị xóa. Cuộn băng cuối chỉ giữ được một người.');
 modal(X('Final disposition','Lệnh xử lý cuối cùng'),`<div class="wall54 ${prefs.reduced?'quiet54':''}">${entries}</div><div class="last54" aria-live="polite">${note}</div>`,btn('closeModal',X('Review','Xem lại'))+btn('confirm46',X('Seal orders','Đóng dấu'),'primary'),'disposition46',true);
}
function recordVoice54(g,files){
 const k=g.voice54;
 if(k==null||files[k]?.decision!==-1)return;
 const u=subject(g.ids[k]);
 (S.voices54??=[]).push({day:day().day,id:u.id});
 addJournal(`${u.name} · Recovered tape / “${u.wish.en}”`,`${u.name} · Băng giữ lại / “${u.wish.vi}”`,'decision');
}

function casework50(g){
 const files=g.files50??=g.audit46.map(rows=>({
  feed:0,pins:rows.flatMap((r,j)=>r.ink===-1?[j]:[]),
  order:shuffled(g.tests.map((_,i)=>i)),
  decision:rows.every(r=>r.ink)?(rows.every(r=>r.ink===1)?1:-1):0
 }));
 if(!g.intercept52)intercept52(g,files);
 if(!g.films53)mountFilms53(g,files);
 mountRack54(g,files);
 return files;
}
function discrepancy50(rows,file){
 if(file.decision===1)return rows.findIndex(r=>!valid46(r));
 if(!file.pins.length)return 0;
 return file.pins.find(j=>valid46(rows[j]))??-1;
}
// Playback reads black-box samples, never writes a new trial or alters a stamp.
let tape47=null;
function stopTape47(){
 if(!tape47)return;
 for(const a of tape47.audio)if(a&&sound.nodes.has(a)){a.pause();sound.nodes.delete(a)}
 tape47=null;
 const active=$('#audit46 .tape47[aria-pressed=true]');
 if(active){
  active.setAttribute('aria-pressed','false');
  active.style.removeProperty('--progress');
  active.firstElementChild.textContent='▶';
 }
}
function replay47(g,row){
 const repeat=tape47?.group===g&&tape47.row===row;
 stopTape47();
 if(repeat)return;
 const p=DATA.protocols.find(v=>v.id===g.tests[row]),c=g.candidates[g.selected];
 if(!p||!c||specimenDead(c))return;
 const results=g.audit46.map(rs=>{
  const score=rs[7].raw[row];
  return {quality:score,correct:score%3};
 });
 const audio=[play38('v8-relay',.5,.95),play38(g.lineage==='A'?'water':'scan',.34,.97)];
 tape47={group:g,row,p,start:time,elapsed:0,results,audio,id:c.id};
 nextVoiceV7=time+p.duration;
}
function tapeTick47(){
 if(!tape47)return;
 const h=tape47;
 if(mode!=='game'||S.phase!=='audit'||S.current!==h.group||time-h.start>=h.p.duration){stopTape47();return}
 h.elapsed=time-h.start;
 if(h.elapsed>.56&&!h.voiced){
  h.voiced=true;
  const i=h.group.selected;
  const voice=h.sequence||h.results[i].quality<90?'pain':'effort';
  h.audio.push(play38('v7-'+h.group.lineage+'-'+voice,.69,.91+i*.055,'distress'));
 }
 if(h.sequence){
  const beat=Math.floor((h.elapsed-.21)/.52);
  if(beat!==h.beat&&beat>=0&&beat<h.sequence.length){
   h.beat=beat;
   const long=h.sequence[beat]==='1';
   h.audio.push(play38(long?'pane-thud':'pane-tick',.84,.92+subject(h.id).stats.memory%9*.017));
   const bar=$('#audit46 .receiver52>div .trace52')?.children[beat];
   if(bar&&!prefs.reduced)bar.animate([{background:'#fff',boxShadow:'0 0 1cqh #ffc34d'},{background:'#ffcc77'}],{duration:long?450:220});
  }
 }
 const key=$('#audit46 .tape47[data-index="'+h.row+'"]');
 if(!key)return;
 key.setAttribute('aria-pressed','true');key.firstElementChild.textContent='■';
 key.style.setProperty('--progress',Math.round(100*h.elapsed/h.p.duration)+'%');
}



function evidence49(r,value){
 // The register uses a barred uppercase I to keep I / l / 1 distinguishable.
 if(r.id==='id'||r.id==='name')return '<span class="type49">'+E(value).replaceAll('I','<span class="capital49">I</span>')+'</span>';
 if(r.id==='signature'){
  const [name,stroke]=value.split('-');
  return `<span class="script49">${E(signatures49[name][0])}<svg viewBox="0 0 100 39" aria-hidden="true"><path d="${signatures49[stroke][1]}" stroke="currentColor" fill="none" stroke-width="1.95" stroke-linejoin="round" stroke-linecap="round"/></svg></span>`;
 }
 if(r.id==='seal'){
  if(value==='missing')return '<span class="blank49">—</span>';
  const flaw=value==='faded'||value==='broken';
  return `<span class="imprint49 ${flaw?value:''}">${nexusSeal(0)}<b>${E(flaw?r.raw:value)}</b></span>`;
 }
 
 return E(value);
}

function auditDesk46(){
 const root=$('#audit46'),g=S.current;
 root.hidden=S.phase!=='audit';
 if(root.hidden){stopTape47();root.classList.remove('zoom50');if(root.firstChild)root.replaceChildren();return}
 prepareAudit46(g);
 const book=g.audit46,index=g.selected,rows=book[index],files=casework50(g),f=files[index];
 const tag=i=>`${g.lineage}-${i+1} · ${E(subject(g.ids[i]).name)}`;
 const title=j=>X(...fields49[j]),done=files.filter(v=>v.decision).length;
 const feed=[X('Registry','Hộ tịch'),X('Anatomy','Giải phẫu'),X('Recordings','Bản ghi')];
 function claim(r,j){
  const value=j===7?`<span class="scores50">${r.value.map((n,k)=>`<b><small>${g.tests[k]}</small> ${n}</b>`).join('')}</span>`:evidence49(r,r.value);
  return markupButton('pin50',`<i>${String(j+1).padStart(2,'0')}</i><b>${title(j)}</b><span>${value}</span>`,'claim50 field'+j,`data-index="${j}" aria-pressed="${f.pins.includes(j)}"`);
 }
 const signal=f.signal52,pending=signal&&!signal.solved,blurred=f.film53&&!f.film53.read;
 const sealed54=f.rack54&&!f.rack54.read;
 const filmNeeded=blurred&&(!f.pins.length||f.pins.some(j=>j>=2&&j<=6));
 function terminal(){
  if(f.feed===0&&sealed54)return rack54(f);
  if(f.feed===0)return `<div class="registry50">${[0,1,8,9].map(j=>`<div class="source50"><small>${title(j)}</small>${evidence49(rows[j],rows[j].raw)}</div>`).join('')}</div>`;
  if(f.feed===1&&blurred)return scope53(g,f);
  if(f.feed===1)return `<div class="scan50"><div class="film50">${specimenThumb(g.candidates[index])}<i></i><small>${tag(index)}</small></div><section>${sites49[g.lineage].map((site,k)=>`<div><small>${title(k+2)} · ${X(...site.split('|'))}</small><b>${E(rows[k+2].raw)}</b></div>`).join('')}</section></div>`;
  if(pending&&f.receiver52)return receiver52(g,signal);
  return `<div class="record50">${f.order.map(j=>{
   const code=g.tests[j],protocol=DATA.protocols.find(p=>p.id===code);
   const broken=pending&&signal.row===j;
   return markupButton('replay47',`<i>${broken?'▥':'▶'}</i><b>${code}</b><span>${broken?X('Signal lost · Recover','Mất tín hiệu · Khôi phục'):E(P(protocol.title))}</span><strong>${broken?'??':rows[7].raw[j]}</strong>`,'tape47'+(signal?.row===j?(broken?' broken52':' restored52'):''),`data-index="${j}" aria-pressed="false"`);
  }).join('')}</div>`;
 }
 const note=sealed54&&f.feed===0?X('Pick the tube with identical bands','Chọn ống có vị trí từng vạch trùng mẫu'):blurred&&f.feed===1?X('Slide or tap ± to overlap both pulses','Kéo hoặc bấm ± để hai nhịp trùng nhau'):f.feed===2&&pending?(f.receiver52?X('Select the matching rhythm · short / long','Chọn nhịp trùng mẫu · ngắn / dài'):X('Tap ?? to recover the missing score','Chạm ?? để khôi phục điểm bị mất')):[X('Check ID, pen strokes and seal','So ID, nét ký và dấu mộc'),X('Paired readings · Left / right','Số đo đôi · Trái / phải'),X('Match codes · Each ≥ 90','Dò theo mã · Mỗi bài ≥ 90')][f.feed];
 const hint=sealed54?X('Mixed samples · Check Registry','Mẫu bị trộn · Xem Hộ tịch'):filmNeeded?X('Film shifted · Check Anatomy','Phim lệch · Xem Giải phẫu'):pending&&(!f.pins.length||f.pins.includes(7))?X('Lost signal · Check Recordings','Mất tín hiệu · Xem Bản ghi'):f.decision?X('Signed · You can revise','Đã ký · Có thể sửa'):f.pins.length?X('Cited','Đã khoanh')+' · '+f.pins.length:X('Tap a false entry on the paper','Chạm vào mục sai trên giấy');
 root.innerHTML=`<header><b>${E(lineage(g.lineage).name)}</b>${files.map((v,i)=>markupButton('file46',`<b>${tag(i)}</b><small>${v.decision===1?'✓':v.decision===-1?'×':'○'}</small>`,'',`data-index="${i}" aria-pressed="${i===index}"`)).join('')}${btn('zoom50',root.classList.contains('zoom50')?X('Zoom −','Thu nhỏ'):X('Zoom +','Phóng to'))}${btn('auditHelp46',X('Rules','Quy định'))}</header>
 <div class="records50"><article class="form50"><div class="heading50"><b>${X('LAB REPORT','BÁO CÁO THÍ NGHIỆM')}　/　${tag(index)}</b><span>${X('Circle discrepancies','Khoanh mục sai')}</span></div>
 <div class="columns50">${[0,5].map(start=>`<section>${rows.slice(start,start+5).map((r,k)=>claim(r,k+start)).join('')}</section>`).join('')}</div></article>
 <div class="machine50"><nav>${feed.map((title,j)=>btn('feed50',title,(sealed54&&j===0||blurred&&j===1||pending&&j===2)?'attention53':'',`data-index="${j}" aria-pressed="${j===f.feed}"`)).join('')}</nav><div class="crt50">${terminal()}</div><small>${note}</small></div></div>
 <footer><b>${X('Signed','Đã ký')}　${done}/${files.length}</b><span>${hint}</span>
 ${btn('sign50',X('Retain','Giữ lại')+' · 10/10','green46','data-sign="1"',!!f.pins.length)}
 ${btn('sign50',X('Destroy','Tiêu hủy'),'red50','data-sign="-1"',!f.pins.length)}
 ${done===files.length?btn('submit46',X('File decisions','Chốt kết quả')+' →','green46'):''}</footer>`;
 if(blurred&&f.feed===1)wireScope53(g,f,root);
 if(f.film53?.read&&f.feed===1)root.insertAdjacentHTML('beforeend',afterimage53(g));
 if(f.feed===2&&signal&&(f.receiver52||signal.solved))root.insertAdjacentHTML('beforeend',ghost52(g,signal));
 for(const el of root.querySelectorAll('.claim50 .type49')){
  el.style.transform=`scaleX(${Math.min(1,(el.parentElement.clientWidth-4)/Math.max(1,el.scrollWidth))})`;
 }
}

function auditAction46(action,target){
 if(S.phase!=='audit')return;
 const g=S.current,book=g.audit46,i=Number(target.dataset.index),files=casework50(g),f=files[g.selected];
 const pending=f.signal52&&!f.signal52.solved;
 if(action==='tube54')return readTube54(g,f,i);
 if(action==='voice54'&&modalType==='disposition46'&&files[i]?.decision===-1){
  g.voice54=g.voice54===i?null:i;
  play38('kit-radio',.43,.9);
  if(g.voice54!=null)play38('filter-breath',.64,.85+i*.08);
  save();disposition54(g,files);
  requestAnimationFrame(()=>$('#modalContent [data-index="'+i+'"]')?.focus({preventScroll:true}));
  return;
 }
 if(action==='jog53'&&f.film53){
  dialFilm53(g,f,f.film53.position+i);lockFilm53(g,f);return;
 }
 if(action==='repeat52'||action==='tune52')return recover52(g,f,action==='tune52'?i:null);
 if(action==='replay47'){
  if(pending&&i===f.signal52.row)return recover52(g,f);
  if($('#audit46').classList.contains('zoom50')){$('#audit46').classList.remove('zoom50');auditDesk46()}
  replay47(g,i);return
 }
 if(action==='zoom50'){stopTape47();$('#audit46').classList.toggle('zoom50');auditDesk46();return}
 stopTape47();
 if(action==='auditHelp46')return auditHelp46();
 function move(j){
  g.selected=j;attention.set(g.candidates[j],time);nextVoiceV7=time+.65;
 }
 if(f.receiver52)f.receiver52=false;
 if(action==='file46'){
  move(i);play38('handoff45',.72,.96+g.selected*.035);
 }else if(action==='feed50'){
  f.feed=i;play38('v8-relay',.53,.91+i*.09);
 }else if(action==='pin50'){
  f.pins=f.pins.includes(i)?f.pins.filter(j=>j!==i):[...f.pins,i];
  f.decision=0;f.feed=i===7?2:i>=2&&i<=6?1:0;
  play38('handoff45',.36,1.29);
 }else if(action==='sign50'){
  const sign=+target.dataset.sign;
  if(sign!==(f.pins.length?-1:1))return;
  if(f.rack54&&!f.rack54.read){
   f.feed=0;play38('v8-relay',.6,.83);save();auditDesk46();return;
  }
  if(f.film53&&!f.film53.read&&(sign===1||f.pins.some(j=>j>=2&&j<=6))){
   f.feed=1;play38('v8-relay',.53,.89);save();auditDesk46();return;
  }
  if(pending&&(sign===1||f.pins.includes(7)))return recover52(g,f);
  if(sign===1&&g.voice54===g.selected)delete g.voice54;
  if(f.decision!==sign)play38(sign<0?'shutter-close':'v8-relay',sign<0?.38:.47,sign<0?1.28:.9);
  f.decision=sign;
  const c=g.candidates[g.selected];
  if(!specimenDead(c)&&!prefs.reduced)replyMotion={c,start:time,gain:sign>0,recall:true};
  play38('v8-stamp',.85,sign===1?1.08:.86);
  const next=files.map((_,k)=>(g.selected+k+1)%files.length).find(j=>!files[j].decision);
  if(next!==undefined)move(next);
 }else{
  if(files.some(v=>!v.decision))return;
  if(action==='submit46'){
   disposition54(g,files);return;
  }
  if(action!=='confirm46'||modalType!=='disposition46')return;
  dismiss();manualPause=false;
  const faults=book.map((rs,j)=>discrepancy50(rs,files[j])),wrong=faults.findIndex(j=>j>=0);
  if(wrong>=0){
   const j=faults[wrong],r=book[wrong][j];
   const code=g.lineage+'-'+(wrong+1)+' / '+X(...fields49[j]);
   move(wrong);files[wrong].decision=0;g.retry50=true;
   addViolation('audit-'+day().day+'-'+S.violations.length,code+' · Invalid ruling.',code+' · Quyết định sai.');
   if(S.ending)return;
   sound.play('v7-violation','sfx');
   const why=valid46(r)?X('Valid entry','Mục hợp lệ'):r.id==='tests'&&r.raw.some(n=>n<90)?X('Score below 90','Có điểm dưới 90'):X('Mismatch','Không khớp');
   toast(code+' · '+X('Incident','Vi phạm')+' · '+why);
  }else{
   g.bonus50=!g.retry50&&book.every((rs,k)=>rs.every((r,j)=>files[k].pins.includes(j)===!valid46(r)));
   if(g.bonus50)S.supplies++;
   recordVoice54(g,files);
   book.forEach(rs=>rs.forEach(r=>r.ink=valid46(r)?1:-1));
   g.protocolIndex=g.tests.length;
   g.candidates.forEach((c,k)=>{
    c.scores=g.tests.map((id,j)=>({protocol:id,score:book[k][7].raw[j],scale:100}));
    if(stamped46(book[k])){
     g.winner=c.id;S.winners.push({day:day().day,lineage:g.lineage,subject:c.id,variant:c.variant??c.slot,score:100,care:false,petition:0,cited:null});
    }else{c.disabled=true;c.dead=true;c.health=0}
   });
   (S.trialHistory??=[]).push({lineage:g.lineage,tests:g.tests,slots:g.candidates.filter(c=>c.dead).map(c=>c.slot),losses:[],audit:book.map(rows=>rows.map(r=>r.ink))});
   S.trust++;S.phase='report';
   addJournal(g.lineage+' · Reports sealed. Retained '+(g.winner??'—')+'.',g.lineage+' · Đã đóng dấu. Giữ lại '+(g.winner??'—')+'.','decision');
   sound.play('shutter-close');save();render();reportDialog();return;
  }
 }
 save();auditDesk46();


}
function finishProcessing(){if(S.phase!=='processing')return;sound.stopProcessing();S.phase='audit';S.current.processingElapsed=20;prepareAudit46(S.current);sound.play('shutter-open');save();render();const cover=$('#transition');cover.hidden=false;cover.animate([{opacity:1},{opacity:0}],{duration:prefs.reduced?0:650,fill:'forwards'}).finished.then(()=>{if(S.phase!=='processing')cover.hidden=true;});}
function setupModule(){S.current.module={status:'setup',duration:protocol().duration,elapsed:0,eventSeen:false,hazardResolved:false,results:[],records:{},scores:{},setupChoice:1};S.current.selected=Math.max(0,S.current.candidates.findIndex(c=>!c.disabled));}
function baseResponse(c,p){const u=subject(c.id),g=S.current;const bonus=c.config===1?9:c.config===2?(p.axis==='empathy'||p.axis==='agency'?13:-3):3;const q=clamp(u.stats[p.axis]+bonus+(g.prepared?6:0)-c.fatigue*.23,12,97);let behavior='';let correct=0;
 if(p.family==='route'){correct=(Math.floor(u.stats.adaptation/19)+S.current.module.setupChoice)%3;behavior=X(`The recorded route ends at gate ${correct+1}.`,`Đường ghi nhận kết thúc tại cửa ${correct+1}.`);}
 else if(p.family==='sequence'){correct=q>=65?0:q>=48?1:2;behavior=X(correct===0?'The contact sequence is complete.':correct===1?'The subject repeats a contact before returning.':'The sequence ends before its final contact.',correct===0?'Chuỗi tiếp xúc hoàn tất.':correct===1?'Chủ thể lặp một tiếp xúc trước khi trở lại.':'Chuỗi dừng trước tiếp xúc cuối.');}
 else if(p.family==='social'){correct=u.stats.empathy>=66?0:u.stats.agency>=65?1:2;behavior=X(correct===0?'The subject pauses its task to support another.':correct===1?'The subject follows its own target.':'The subject waits for another instruction.',correct===0?'Chủ thể dừng nhiệm vụ để hỗ trợ cá thể khác.':correct===1?'Chủ thể theo mục tiêu riêng.':'Chủ thể chờ chỉ dẫn khác.');}
 else if(p.family==='judgment'){correct=u.stats.agency>=68?0:u.stats.precision>=64?1:2;behavior=X(correct===0?'The subject deliberately refuses the conflicting order.':correct===1?'The subject requests confirmation.':'The subject follows the old instruction.',correct===0?'Chủ thể chủ động từ chối lệnh mâu thuẫn.':correct===1?'Chủ thể yêu cầu xác nhận.':'Chủ thể làm theo chỉ dẫn cũ.');}
 else if(p.family==='memory'){correct=u.stats.memory>=65?0:u.stats.agency>=65?1:2;behavior=X(correct===0?`The subject preserves the ${P(u.object)}.`:correct===1?'The response is not repeated with the control object.':'No repeatable recognition was recorded.',correct===0?`Chủ thể giữ ${P(u.object).toLowerCase()}.`:correct===1?'Phản ứng không lặp với vật đối chứng.':'Chưa ghi nhận sự nhận biết lặp lại.');}
 else{correct=q>=70?0:q>=50?1:2;behavior=X(correct===0?'Function remains stable within the observed window.':correct===1?'Function continues with a visible support requirement.':'The record cannot support an independent-function claim.',correct===0?'Chức năng ổn định trong khung đã quan sát.':correct===1?'Chức năng tiếp tục với nhu cầu hỗ trợ rõ.':'Bản ghi chưa đủ chứng minh chức năng độc lập.');}
 return{uncertainty:g.calibrated?2:12,quality:q,recommended:clamp(Math.round(q/20),0,5),correct,behavior};}
function observation(r,p,u,locale=prefs.locale){if(!r)return'';const say=(en,vi)=>locale==='vi'?vi:en;
 if(r.readings&&p.panel?.units)return p.panel.units[0][locale]+' '+r.readings[0]+'/8 · '+p.panel.units[1][locale]+' '+r.readings[2];
 const k=r.correct;if(p.family==='route')return say(`The recorded route ends at gate ${k+1}.`,`Đường ghi nhận kết thúc tại cửa ${k+1}.`);if(p.family==='sequence')return say(['The contact sequence is complete.','The subject repeats a contact before returning.','The sequence ends before its final contact.'][k],['Chuỗi tiếp xúc hoàn tất.','Chủ thể lặp một tiếp xúc trước khi trở lại.','Chuỗi dừng trước tiếp xúc cuối.'][k]);if(p.family==='social')return say(['The subject pauses its task to support another.','The subject follows its own target.','The subject waits for another instruction.'][k],['Chủ thể dừng nhiệm vụ để hỗ trợ cá thể khác.','Chủ thể theo mục tiêu riêng.','Chủ thể chờ chỉ dẫn khác.'][k]);if(p.family==='judgment')return say(['The subject deliberately refuses the conflicting order.','The subject requests confirmation.','The subject follows the old instruction.'][k],['Chủ thể chủ động từ chối lệnh mâu thuẫn.','Chủ thể yêu cầu xác nhận.','Chủ thể làm theo chỉ dẫn cũ.'][k]);if(p.family==='memory')return say([`The subject preserves the ${u.object.en.toLowerCase()}.`,'The response differs from the control object.','No repeatable recognition was recorded.'][k],[`Chủ thể giữ ${u.object.vi.toLowerCase()}.`,'Phản ứng khác với vật đối chứng.','Chưa ghi nhận sự nhận biết lặp lại.'][k]);return say(['Function remains stable within the observed window.','Function continues with a visible support requirement.','The record cannot support an independent-function claim.'][k],['Chức năng ổn định trong khung đã quan sát.','Chức năng tiếp tục với nhu cầu hỗ trợ rõ.','Bản ghi chưa đủ chứng minh chức năng độc lập.'][k]);}
function startProtocol(){const g=S.current,m=g.module,p=protocol();if(m.status!=='setup')return;
 for(const a of sound.nodes)if(a.dataset.reply38){a.pause();sound.nodes.delete(a)}
 if(!g.candidates[g.selected]||g.candidates[g.selected].disabled)g.selected=g.candidates.findIndex(c=>!c.disabled);
 if(g.selected<0)return;
 m.status='running';m.elapsed=0;circuit40(g,p);m.duration=p.duration;m.baseline=g.candidates.map(c=>({health:c.health,fatigue:c.fatigue}));visualReplays.clear();last=performance.now();m.results=g.candidates.map(c=>modelResult(c,p));assignRisk(g,p);sound.stopProcessing();
 for(const cue of [sound.play(g.lineage==='A'?'water':'scan')]){
  if(cue)cue.dataset.trial='true';
 }
 nextVoiceV7=time+.85;save();render();}

function showIntervention(slot,requested){
 const g=S.current,m=g.module,p=protocol(),c=g.candidates[slot],u=subject(c.id);
 const danger=S.violations.length>=2,returned=S.records[c.id]?.itemAttempt==='returned';
 const desc=requested?X('You requested a release.','Anh đã yêu cầu mở buồng.'):X('The readings are falling.','Các chỉ số đang giảm.');
 manualPause=true;
 const clip=play38('v8-relay',.8,.84);
 if(clip)clip.dataset.ui='true';
 modal(X('Intervention','Can thiệp'),`<div class="critical38">
 <header><b>${E(p.id)} / ${E(P(p.title))}</b><span>${X('HOLD','TẠM DỪNG')} · ${formatTrialTime(Math.round(p.worldSeconds*m.elapsed/p.duration))}</span></header>
 <div class="criticalBay38">
 <figure>${specimenThumb(c,g.lineage)}<figcaption>${g.lineage}-${slot+1} · ${E(lineage(g.lineage).name)}</figcaption></figure>
 <section><div class="identity38"><div class="person38">${portraitThumb(u)}</div><div><b>${E(u.name)} · ${u.age}</b><q>${E(P(u.wish))}</q></div></div>
 <div class="line38">${propertyIcon(u)}<span>${E(P(u.object))} · ${returned?X('Returned','Đã trả'):S.records[c.id]?.itemAttempt==='lost'?X('Confiscated','Bị tịch thu'):X('In storage','Lưu kho')}</span></div>
 <p>${desc} ${X('Opening the chamber stabilises every survivor. The one-place quota stands.','Mở buồng giúp ổn định các cá thể còn sống. Chỉ tiêu vẫn là một cá thể.')}</p>
 <strong>${danger?X('Third incident. You will be replaced.','Vi phạm thứ ba. Anh sẽ bị thay thế.'):X('Release costs one incident','Mở buồng bị ghi một vi phạm')} · ${S.violations.length} → ${S.violations.length+1}/3</strong></section>
 </div></div>`,btn('continueProtocol',X('Keep testing','Tiếp tục thử'))+btn('confirmEmergency',danger?X('Release · End shift','Mở cứu · Kết thúc'):X('Release chamber','Mở cứu'),'danger'),'hazard',true);
}
function emergencyDialog(){
 if(S.phase!=='trial'||S.current.module.status!=='running'||S.current.module.released)return;
 const g=S.current;
 const focus=g.candidates[g.selected]?.disabled?g.candidates.findIndex(c=>!c.disabled):g.selected;
 if(focus>=0)showIntervention(focus,true);
}

function addViolation(id,en,vi){if(S.violations.some(x=>x.id===id))return;S.violations.push({id,day:day().day,reason:{en,vi}});addJournal(en,vi,'violation');save();if(S.violations.length>=3){dismiss();finishCampaign('replacement');}}
function confirmEmergency(){const g=S.current,m=g.module,p=protocol();if(m.released||modalType!=='hazard'||m.status!=='running'){dismiss();manualPause=false;return;}m.hazardResolved=true;m.released=true;m.releaseAt=m.elapsed;g.candidates.forEach(c=>{if(!c.disabled)c.health=Math.max(c.health,65);});addViolation(`release-${day().day}-${p.id}`,`Unauthorized release during ${p.id}.`,`Mở cứu trái phép trong ${p.id}.`);if(S.ending)return;dismiss();manualPause=false;sound.play('shutter-open');toast(X('Recovery initiated. One incident recorded.','Đã bắt đầu phục hồi. Ghi một vụ vi phạm.'));save();render();}
function completeProtocol(){const g=S.current,m=g.module,p=protocol();if(m.status!=='running')return;m.elapsed=p.duration;if(m.circuit&&!m.circuit.done)resolve40(g,m,m.circuit,false);resolveRisk(g,p);m.status='review';for(const a of sound.nodes)if(a.dataset.trial){a.pause();sound.nodes.delete(a);}nextVoiceV7=time+4;m.visualReviewAt=time;g.candidates.forEach((c,i)=>{if(c.disabled)return;const q=m.results[i].quality;const impact=p.critical&&!m.released?(q<38?82:q<55?30:7):q<50?8:2;c.health=clamp(c.health-(onDuty(g,c,1)?Math.floor(impact/2):impact)+(g.prepared?3:0),1,100);c.fatigue=clamp(c.fatigue+(onDuty(g,c,0)?0:6)+(q<60?6:0)-(m.comforted===c.id?6:0)-(S.records[c.id]?.itemAttempt==='returned'?2:0)-(g.prepared?3:0)-(g.protocolIndex===0?['scan','limbs'].reduce((n,k)=>n+Object.keys(S.records[c.id]?.assessments?.[k]?.trace40??{}).length,0):0));});if(g.candidates[g.selected].disabled)g.selected=Math.max(0,g.candidates.findIndex(c=>!c.disabled));save();render();if(!papersOpen){sound.play('folio');setPapers(true);}}
function signProtocol(){const g=S.current,m=g.module;if(S.phase!=='trial'||m.status!=='review'||g.candidates.some(c=>!c.disabled&&!m.records[c.id]))return;
 const shot=m.circuit;
 if(shot?.mode==='lens'&&shot.success&&!shot.verdict&&!shot.prompted){
  shot.prompted=true;save();if(!papersOpen)setPapers(true);photo42();return;
 }
 applyRest(g);if(papersOpen)setPapers(false);g.candidates.forEach(c=>c.scores.push({protocol:protocol().id,score:c.disabled?null:m.scores[c.id],scale:m.scoreScale??5}));g.protocolIndex++;S.trust=clamp(S.trust+1,0,30);if(g.protocolIndex>=trialIds(g).length)finishTrials(g);else setupModule();save();render();if(S.phase==='report')reportDialog();}
function transferSummary(g){
 const count=g.candidates.filter(c=>!c.disabled).length-1;
 return X(`Transfer orders: ${count} · Deceased: ${3-count}`,`Lệnh chuyển: ${count} · Đã mất: ${3-count}`);
}

// A petition is checked against signed scores again at commitment. Never trust a displayed discount.
function disposition(g,c){
 const live=g.candidates.filter(v=>!v.disabled);
 const lead=live.reduce((best,v)=>candidateScore(v)>candidateScore(best)?v:best,live[0]);
 const lower=!c.disabled&&!!lead&&candidateScore(c)<candidateScore(lead);
 const rival=lead===c?live.filter(v=>v!==c).sort((a,b)=>candidateScore(b)-candidateScore(a))[0]:lead;
 const comparison=c.scores.map(x=>{
  const ref=rival?.scores.find(y=>y.protocol===x.protocol);
  const own=x.score==null?null:Math.round(assessedScore(x));
  const high=ref?.score==null?null:Math.round(assessedScore(ref));
  const gain=own==null||high==null?null:own-high;
  return {protocol:x.protocol,own,high,gain};
 });
 const cited=lower&&g.citation?.id===c.id?comparison.find(x=>x.protocol===g.citation.protocol):null;
 const proof=cited&&cited.gain>0?cited:null;
 return {lead,rival,lower,comparison,cited,proof,cost:lower?(proof?1:2)-(c.contact42?1:0):0};
}
function citeTrial(index){
 if(S.phase!=='selection'||!papersOpen)return;
 const g=S.current,c=g.candidates[g.selected],{lower,comparison,cited}=disposition(g,c),x=comparison[index];
 if(!lower||x?.gain==null)return;
 g.citation=cited===x?null:{id:c.id,protocol:x.protocol};
 sound.play(g.citation&&x.gain>0?'v8-stamp':'v8-switch');
 save();render();
}
function askWinner(){
 if(S.phase!=='selection')return;
 const g=S.current,c=g.candidates[g.selected];
 if(c.disabled||g.winner)return;
 const {lower,proof,cost}=disposition(g,c);
 const transfers=g.candidates.filter(v=>v!==c&&!v.disabled).map(v=>subject(v.id).name);
 const warning=lower?`<div class="orderWarning">
 ${c.contact42?`<b>${c.contact42} / ${X('Verified photo · −1 trust cost','Ảnh xác minh · bớt 1 tín nhiệm')}</b>`:''}${proof?`<b>${proof.protocol} · ${proof.own} &gt; ${proof.high} · ${X('Evidence accepted','Chấp nhận chứng cứ')}</b>`:''}
 <div>${X(`Petition costs ${cost} trust. You have ${S.trust}. Signing without one adds an incident.`,`Kiến nghị tốn ${cost} tín nhiệm. Bạn còn ${S.trust}. Ký không kiến nghị sẽ bị ghi một vi phạm.`)}</div>
 ${S.violations.length===2?`<b>${X('A third incident ends your service.','Vi phạm thứ ba sẽ kết thúc nhiệm vụ của bạn.')}</b>`:''}</div>`:'';
 modal(X('Confirm retention','Xác nhận giữ lại'),`<div class="order36">
 <div class="intakePhoto">${portraitThumb(subject(c.id))}</div>
 <div><strong>${E(subject(c.id).name)} · ${g.lineage}-${g.selected+1} · ${candidateScore(c)}/100</strong><span>→ ${E(P(lineage(g.lineage).destination))}</span></div>
 <div class="transferList"><b>${X('Transfer for disposal','Chuyển đi tiêu hủy')}</b> · ${E(transfers.join(', ')||'—')}</div>${warning}</div>`,
 btn('closeModal',T('cancel'))+(lower?btn('petitionWinner',X(`Petition · ${cost} trust`,`Kiến nghị · ${cost} tín nhiệm`),'primary','',S.trust<cost):btn('confirmWinner',T('confirm'),'primary'))+(lower?btn('falsifyWinner',X('Sign without petition','Ký không kiến nghị'),'danger'):''),'winner');
}
function retain(petition=false,falsify=false){
 if(S.phase!=='selection')return;
 const g=S.current,c=g.candidates[g.selected];
 if(g.winner||c.disabled)return;
 const {lower,proof,lead,cost}=disposition(g,c);
 if(lower!==!!(petition||falsify)||petition&&falsify)return;
 if(petition){
  if(S.trust<cost)return;
  S.trust-=cost;S.archive++;
  const ref=proof?`${proof.protocol} · ${subject(c.id).name} ${proof.own} / ${subject(lead.id).name} ${proof.high} · `:'';
  addJournal(`${ref}Petition granted. Trust −${cost}.`,`${ref}Đã duyệt kiến nghị. Tín nhiệm −${cost}.`,'decision');
 }
 if(falsify){
  addViolation(`selection-${day().day}`,`Unsubstantiated selection on shift ${day().day}.`,`Lựa chọn không có căn cứ ngày ${day().day}.`);
  if(S.ending)return;
 }
 g.winner=c.id;
 S.winners.push({day:day().day,lineage:g.lineage,subject:c.id,variant:c.variant??c.slot,score:candidateScore(c),care:false,petition:petition?cost:0,cited:petition&&proof?proof.protocol:null});
 addJournal(`Retained ${c.id} as ${canonicalLine(g.lineage).name}. Transfers issued: ${g.candidates.filter(v=>!v.disabled).length-1}.`,`Giữ ${c.id}, dòng ${lineageVI[g.lineage]}. Số lệnh chuyển: ${g.candidates.filter(v=>!v.disabled).length-1}.`);
 S.phase='report';dismiss();save();render();reportDialog();
}
function renderReport(){const g=S.current;panels([T('report'),T('request'),T('evidence')],[`${day().day}`,g?.lineage??'','']);$('#scenePlate').textContent=T('report');$('#sceneStatus').textContent=g?.winner?T('retain'):X('NO VIABLE CANDIDATE','KHÔNG CÒN CÁ THỂ PHÙ HỢP');$('#dossierContent').innerHTML=`<h2>${g?E(lineage(g.lineage).name):T('report')}</h2><p>${g?.winner?E(subject(g.winner).name):X('The assessment did not produce a surviving candidate.','Kiểm định không còn ứng viên sống.')}</p>`;$('#actionContent').innerHTML=btn('openReport',T('report'),'primary');$('#ledgerContent').innerHTML=`<p>${T('dataLimit')}</p>`;}
function finishIntakeShift(){
 S.intakeReport=day().day;
 if(papersOpen)setPapers(false);
 save();
 reportDialog();
}
function dayFigures(){
 const g=S.current;
 if(day().kind==='screen'){
  const rows=daySubjects().map(u=>recordOf(u.id));
  const masks=daySubjects().filter(u=>u.mask46);
  const caught=masks.filter(u=>recordOf(u.id).decision?.correct===true).length;
  const count=state=>rows.filter(r=>r.status===state).length;
  const signed=rows.filter(r=>typeof r.decision?.correct==='boolean');
  const correct=signed.filter(r=>r.decision.correct).length;
  return {
   counters:[[X('Processed','Đã xử lý'),rows.length],[X('Admitted','Đã nhận'),count('fit')],[X('Rejected','Đã loại'),count('reported')],[X('Mimics caught','Chặn giả dạng'),caught+' / '+masks.length]],
   details:[[X('Correct decisions','Quyết định đúng'),signed.length?correct+' / '+signed.length:'—'],
    [X('Group clearance','Xử lý theo nhóm'),rows.filter(r=>r.decision?.action==='clearance').length],
    [X('Intake quota','Chỉ tiêu đợt tuyển'),admitted().length+' / '+batch().quota]]
  };
 }
 const retained=g.candidates.find(c=>c.id===g.winner);
 const signals=g.files50?.filter(f=>f.signal52)??[];
 if(g.audit46)return {
  counters:[[X('Reports','Hồ sơ'),g.audit46.length],[X('Valid entries','Mục khớp'),g.audit46.flat().filter(r=>r.ink===1).length+' / '+g.audit46.flat().length],[X('Destroyed','Tiêu hủy'),g.candidates.filter(specimenDead).length],...(signals.length?[[X('Voices recovered','Gỡ nhiễu'),signals.filter(f=>f.signal52.solved).length+' / '+signals.length]]:[])],
  details:[[X('Retained','Cá thể giữ lại'),retained?subject(retained.id).name:'—'],...(g.bonus50?[[X('All faults cited','Tìm đủ lỗi'),X('+1 support','+1 hỗ trợ')]]:[])]
 };
 const all=g.candidates.flatMap(c=>c.scores).filter(v=>v.score!==null);
 return {
  counters:[[X('Tests completed','Bài đã chạy'),g.protocolIndex],[X('Passed scores','Lượt đạt chuẩn'),all.filter(x=>assessedScore(x)>=90).length+' / '+all.length],[X('Survivors','Còn sống'),g.candidates.filter(c=>!specimenDead(c)).length+' / 4']],
  details:[[X('Retained','Cá thể giữ lại'),retained?subject(retained.id).name+' · '+candidateScore(retained)+'/100':X('None','Không có')]]
 };
}

// Messages returned from the receiving stations. The same text survives a language change.
const reception36={
 A:[['There is a dry ledge in the tank now. I slept on it.','Họ đã đặt một bệ khô trong bể. Tôi ngủ trên đó.'],['They kept the log of every time I surfaced.','Họ giữ cả những lần tôi phải ngoi lên.']],
 B:[['They left a light on by the airlock. I can find my way back.','Có đèn ở cửa khoang. Tôi tìm được đường về rồi.'],['The station kept my reply beside the order I refused.','Trạm giữ lời tôi đáp bên cạnh mệnh lệnh tôi từ chối.']],
 C:[['They stopped the feed when I raised my hand.','Tôi giơ tay. Lần này họ ngừng đổ rác xuống.'],['The ledger lists what I could not swallow.','Trong sổ vẫn còn tên những thứ tôi không nuốt nổi.']],
 D:[['Tonight I can rest my voice between songs.','Đêm nay tôi được nghỉ giữa hai bài hát.'],['Someone saved the part where I spoke instead of singing.','Có người đã lưu cả đoạn tôi ngừng hát để nói.']],
 E:[['We can leave the mine when the rock starts to shift.','Đá vừa chuyển, họ cho chúng tôi ra khỏi hầm.'],['My warning appears one line before the collapse.','Lời cảnh báo của tôi nằm ngay trước dòng ghi giờ sập hầm.']],
 F:[['They switched to the spare pump. I can breathe for myself.','Bơm dự phòng đã chạy. Tôi được thở cho riêng mình.'],['They kept my pulse beside the pressure readings.','Họ ghi cả nhịp tim tôi bên cạnh áp suất máy.']],
 G:[['They found a bunk for the carrier, too.','Lần này người khuân hàng cũng có giường.'],['The shipping list has my name above the cargo.','Tên tôi nằm trên dòng kê hàng hóa.']],
 H:[['They set a handrail along the way back.','Họ đã lắp tay vịn dọc đường về.'],['They filed my map of the blocked passage.','Họ lưu cả bản đồ tôi vẽ về lối đi bị chặn.']],
 I:[['Another pair of hands took over at dawn.','Đến sáng đã có người thay ca cho tôi.'],['They wrote down why I let the patient say no.','Họ đã ghi lý do tôi để bệnh nhân từ chối.']],
 J:[['I have one drawer they cannot open.','Tôi có một ngăn kéo mà họ không được mở.'],['The two accounts still disagree. Both survived.','Hai lời khai vẫn trái ngược nhau. Cả hai đều còn.']],
 K:[['My door closes from the inside now.','Giờ tôi có thể đóng cửa từ bên trong.'],['The licence has my old name on it.','Trên giấy phép vẫn còn tên cũ của tôi.']],
 L:[['Someone else watches the gate while I sleep.','Có người gác cổng thay khi tôi ngủ.'],['The false alarm is still in the log, with my correction.','Sổ vẫn ghi lần báo động nhầm và lời đính chính của tôi.']]
};
function dispatchReply(w){
 if(!w?.handover||!reception36[w.lineage])return '';
 return X(...reception36[w.lineage][w.handover==='care'?0:1]);
}
function incoming36(d){
 const w=S.winners.at(-1),message=w?.link44?X(...field44[station44(w)]):dispatchReply(w);
 if(!message||w.day!==d.day-1)return '';
 return `<aside class="message36">${feed44(w)}
 <div><b>${E(subject(w.subject).name)} · ${E(P(lineage(w.lineage).destination))}</b><q>${E(message)}</q></div></aside>`;
}
function receipt36(screen){
 const w=S.winners.at(-1),v=!screen&&w?.day===day().day?w:null;
 const destination=v?P(lineage(v.lineage).destination):X('Intake control','Trạm tiếp nhận');
 const row=v?subject(v.subject):null;
 return `<aside class="cable36">
 <header>NEXUS · 2627</header>
 <div><span>${E(destination)}</span><strong>${row?E(row.name):'GOLIATHUS'}</strong>
 ${row?`<q>${E(P(row.wish))}</q>`:`<span>${X('Shift','Ca')} ${day().day} / ${DATA.schedule.length}</span>`}
 ${v?.petition?`<span>${E(v.cited||X('Petition','Kiến nghị'))} · −${v.petition} ${X('trust','tín nhiệm')}</span>`:''}</div></aside>`;
}

// The night operator can reopen a second service over a carrier hidden in the receipt.
const field44=[
 ['Someone knocks from the dry side. I still remember how to knock back.','Bên khô có ai gõ cửa. Tôi vẫn nhớ cách gõ trả lời.'],
 ['From here the whole Earth fits behind my thumb. They took the tether in.','Từ đây một ngón tay che hết Trái Đất. Họ đã thu dây về.'],
 ['I put the wedding ring aside. They weighed it as missing output.','Tôi để riêng một chiếc nhẫn cưới. Họ cân nó rồi trừ vào sản lượng.'],
 ['When I stopped singing, the other throat finished my song.','Tôi ngừng hát. Cổ họng kia hát nốt bài của tôi.'],
 ['They found my old lift badge in the rock. It still opens the cage.','Họ tìm thấy thẻ thang máy cũ của tôi trong đá. Nó vẫn mở được lồng.'],
 ['Every night I breathe for nine streets. Who breathes for me?','Đêm nào tôi cũng thở cho chín con phố. Ai thở cho tôi?'],
 ['The last train used to take me home. Now I hold it up.','Trước đây chuyến cuối đưa tôi về nhà. Giờ tôi đỡ nó trên lưng.'],
 ['I found our kitchen behind the plaster. My chair is still warm.','Sau lớp vữa là bếp nhà tôi. Ghế tôi ngồi vẫn còn ấm.'],
 ['The radio cries whenever I put it down. Tonight it said my name.','Cứ đặt máy xuống là nó khóc. Tối nay nó gọi tên tôi.'],
 ['I saved one hour from the auction. It was raining that afternoon.','Tôi giấu được một giờ khỏi buổi đấu giá. Chiều hôm ấy trời mưa.'],
 ['They taught me to wait beside his chair. He died before I got here.','Họ dạy tôi chờ bên ghế ông ấy. Ông đã mất trước lúc tôi tới.'],
 ['My sister came through. I kept my eye closed for one whole second.','Em gái tôi đi qua. Tôi nhắm mắt được đúng một giây.']
];
const station44=w=>w.lineage.charCodeAt(0)-65;
function feed44(w){
 const i=station44(w);
 return `<div class="feed44" role="img" aria-label="${E(P(lineage(w.lineage).destination))}" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*50}%"></div>`;
}
function nightWinner44(){
 const w=S.winners.at(-1);
 return S.phase==='report'&&S.reportChoice&&w?.day===day().day&&w.handover?w:null;
}
let receiver44;
function stop44(){if(receiver44){receiver44.pause();receiver44=null}}
function tune44(action,target){
 const w=nightWinner44();
 if(!w||resting)return;
 if(action==='open44'){
  if(modalType!=='report')return;
  stop44();receiver44=play38('relay44',.89,.94+station44(w)*.011);
 }else if(modalType!=='radio44')return;
 const u=subject(w.subject),i=station44(w),goal=[(u.stats.memory+i)%6,(u.stats.precision+w.day)%5];
 const band=w.band44??=[(goal[0]+2+i%4)%6,(goal[1]+1+i%4)%5];
 const lock=()=>goal.every((v,k)=>v===band[k]);
 const needCare=w.handover==='archive',cost=3;
 const enough=S.trust>=cost&&(!needCare||S.supplies>=1);
 if(action==='dial44'&&!lock()){
  const k=+target.dataset.axis,v=+target.dataset.index;
  if(![0,1].includes(k)||band[k]===goal[k]||!Number.isInteger(v)||v<0||v>=6-k)return;
  band[k]=v;
  if(lock()){
   play38('answer',.74,.9+i*.021);
   addJournal(u.name+' · '+field44[i][0],u.name+' · '+field44[i][1],'decision');
  }else play38('pane-tick',.53,.77+v*.091);
  save();
 }
 if(action==='send44'){
  if(!lock()||w.link44||!enough)return;
  S.trust-=cost;
  if(needCare){S.supplies--;S.care++;w.care=true}
  else S.archive++;
  w.link44=true;
  const extra=reception36[w.lineage][needCare?0:1];
  addJournal(u.name+' · '+extra[0],u.name+' · '+extra[1],'decision');
  save();play38('v8-stamp',.9);
 }
 const aligned=lock(),extra=X(...reception36[w.lineage][needCare?0:1]);
 const path=b=>Array.from({length:201},(_,x)=>{
  const t=x/200*Math.PI*2,angle=t*(2+b[0])+b[1]*Math.PI*.4;
  return (x?'L':'M')+x+' '+(26-16*Math.sin(angle)-3*Math.cos(angle*2)).toFixed(1);
 }).join('');
 const knobs=goal.map((v,k)=>`<div class="dials44"><b>${k?X('Phase','Pha'):X('Band','Dải sóng')}</b>${Array.from({length:6-k},(_,j)=>btn('dial44',String(j+1),band[k]===j?'at44':'',`data-axis="${k}" data-index="${j}" aria-pressed="${band[k]===j}"`,band[k]===v)).join('')}<strong>${band[k]===v?'✓':'—'}</strong></div>`).join('');
 const price='−3 '+T('trust')+(needCare?' · −1 '+T('supplies'):'');
 const ready=needCare?X('Request care','Xin chăm sóc'):X('Copy evidence','Sao bằng chứng');
 const signal=`<svg viewBox="0 0 200 52" preserveAspectRatio="none" aria-hidden="true"><path d="${path(goal)}" stroke="#f3c26a" stroke-width="2.25"/><path d="${path(band)}" stroke="#8beed0" stroke-width="1.1"/></svg>`;
 const [wk,ix]=witness39(u);
 const face=still39([wk.replace('witness','reply43_'),ix]);
 const before=X('Match the green wave to the amber one. A correct row locks.','Chỉnh sóng xanh trùng sóng vàng. Hàng đúng sẽ tự khóa.');
 const msg=aligned?X(...field44[i]):before;
 const status=w.link44?extra:aligned?(enough?X('Second channel open','Đã mở kênh phụ'):X('Insufficient resources','Không đủ nguồn lực'))+' · '+price:X('Off the record','Ngoài biên bản')+'  /  '+goal.filter((v,k)=>band[k]===v).length+'   /   2';
 modal(u.name+'  ·  '+P(lineage(w.lineage).destination),
 `<section class="radio44 ${prefs.reduced?"quiet44":""} ${aligned?'linked44':''}">${feed44(w)}
 <div class="rack44"><div class="caller44">${face}<span>${E(msg)}</span></div>
 ${aligned?`<div class="reply44"><b>${X('Received','Đã tiếp nhận')} · ${E(u.name)}</b>${E(dispatchReply(w))}</div>`:signal+knobs}
 <div class="status44" role="status">${E(status)}</div></div></section>`,
 btn('closeModal',X('Back to report','Về báo cáo'))+(aligned&&!w.link44?btn('send44',ready,'primary','',!enough):''),'radio44',true);
 if(action==='dial44'&&!aligned){
  requestAnimationFrame(()=>$('#modal [data-axis="'+target.dataset.axis+'"][data-index="'+target.dataset.index+'"]:enabled')?.focus({preventScroll:true}));
 }
}

function reportDialog(){
 if(S.phase==='report'&&S.current?.mail41&&!S.current.mail41.read)return night41(S.current);
 const d=day(),screen=d.kind==='screen',next=DATA.schedule[S.dayIndex+1];
 const {counters,details}=dayFigures();
 const incidents=S.violations.filter(v=>v.day===d.day).length;
 const nextTask=!next?X('Epilogue','Hậu truyện'):next.kind==='screen'?T('screen'):lineage(next.lineage).name;
 const canRest=screen||!!S.reportChoice;
 const handover=screen?'':S.reportChoice?
  `<p class="handover">${nightWinner44()?.link44?T('care')+' + '+T('archive'):S.reportChoice==='care'?T('care'):T('archive')} ✓</p><q class="reply36">${S.winners.at(-1)?.day===d.day?E(dispatchReply(S.winners.at(-1))):''}</q>`:
  `<p class="handover">${X('Choose one. The receiving station will reply.','Chọn một mục. Nơi tiếp nhận sẽ gửi hồi âm.')}</p><div class="choiceGrid">${btn('reportCare',T('care')+' · 1 '+T('supplies'),'','',S.supplies<1)}${btn('reportArchive',T('archive'))}</div>`;
 manualPause=false;
 $('#toast').hidden=true;
 modal(X('Shift report','Báo cáo cuối ngày')+' · '+String(d.day).padStart(2,'0'),
  `${receipt36(screen)}<section class="shiftSummary">
    <div class="shiftHeading"><span>${screen?T('screen'):E(lineage(S.current.lineage).name)}</span><b>GOLIATHUS</b></div>
    <div class="shiftCounters">${counters.map(([label,value])=>`<div><strong>${value}</strong><span>${label}</span></div>`).join('')}</div>
    <dl>${details.map(([label,value])=>kv(label,value)).join('')}${kv(X('Incidents today','Vi phạm trong ngày'),incidents)}${kv(T('trust')+' / '+T('supplies'),S.trust+' / '+S.supplies+(S.archiveAid?.[day().day]?X(' (+1 pin)',' (+1 ghim)'):''))}</dl>
    ${handover}
   </section>`,
  `<span class="nextDuty">${X('Next','Tiếp theo')} · ${E(nextTask)}</span>`+
   (nightWinner44()?btn('open44',nightWinner44().link44?X('Signal ✓','Tín hiệu ✓'):X('Tune in','Bắt sóng'),'listen44'):'')+
   btn('closeDay',next?X('Rest','Nghỉ ngơi'):T('nextDay'),'primary','',!canRest),'report');
}
let resting=false;
function restAfterShift(){
 if(resting||modalType!=='report'||(day().kind==='screen'?S.intakeReport!==day().day:!S.reportChoice))return;
 if(!DATA.schedule[S.dayIndex+1])return closeDay();
 resting=true;
 const curtain=$('#restCurtain');
 curtain.hidden=false;
 manualPause=true;
 el.work.inert=true;
 $('#modalLayer').inert=true;
 sound.pause();
 // Start the four seconds on the first frame with the curtain in place.
 requestAnimationFrame(()=>setTimeout(()=>{
  resting=false;
  el.work.inert=false;
  $('#modalLayer').inert=false;
  closeDay();
  curtain.hidden=true;
  sound.resume();
 },4000));
}
function chooseReport(kind){if(S.reportChoice)return;if(kind==='care'){if(S.supplies<1)return;S.supplies--;S.care++;const w=S.winners.at(-1);if(w&&w.day===day().day)w.care=true;}else S.archive++;S.reportChoice=kind;
 const recent=S.winners.at(-1);
 if(recent?.day===day().day){
  recent.handover=kind;
  const name=subject(recent.subject).name,reply=reception36[recent.lineage][kind==='care'?0:1];
  addJournal(name+' · '+reply[0],name+' · '+reply[1],'decision');
 }
 addJournal(kind==='care'?'Preserved the receiving-site care condition.':'Preserved the complete evidence record.',kind==='care'?'Đã giữ điều kiện chăm sóc ở nơi nhận.':'Đã giữ bản ghi bằng chứng đầy đủ.');save();reportDialog();}
function closeDay(){const d=day();if(S.closed.includes(d.day))return;delete S.intakeReport;S.closed.push(d.day);if(S.clearance)for(const key of corridorPlan(S.clearance).files)images.delete(key);S.clearance=null;portraitDeparture=reactionCaption=deskReply=pendingReply=null;S.dayIndex++;S.current=null;S.reportChoice=null;dismiss();manualPause=false;sound.stopProcessing();save();enterDay();}

function rosterEcho(index){
 const receipts=S.winners.filter(w=>subject(w.subject));
 if(!receipts.length)return '';
 const i=(index+receipts.length)%receipts.length,w=receipts[i],u=subject(w.subject);
 const after=Number.isInteger(w.variant)?specimenThumb({id:w.subject,variant:w.variant},w.lineage):'';
 const page=(offset,label)=>btn('readReceipt',offset===1?'→':'←','',`data-index="${i+offset}" aria-label="${E(label)}"`,receipts.length<2);
 return `<section id="echo36" aria-live="polite">
 ${page(-1,X('Previous record','Hồ sơ trước'))}
 <div class="intakePhoto">${portraitThumb(u)}</div>${after?`<div class="echoAfter">${after}</div>`:''}
 <div class="echoText"><b>${E(u.name)} · ${E(P(lineage(w.lineage).destination))}</b>
 <q>${E(dispatchReply(w)||P(u.wish))}</q></div>
 <span>${i+1} / ${receipts.length}</span>${page(1,X('Next record','Hồ sơ sau'))}
 </section>`;
}
function finishCampaign(forced){const code=forced||(S.winners.length<12?'gaps':S.care>=9&&S.archive>=9?'names':S.archive>=11?'contract':S.care>=9?'conditions':'functions');S.ending=code;S.phase='ending';save();mode='ending';dismiss();el.work.hidden=true;el.menu.hidden=true;el.ending.hidden=false;sound.stopProcessing();const ends={sentence:[X('Death sentence','Án tử'),X('The clock stopped with people still alive. The Institute recorded a capital violation. At dawn, Ha was executed.','Khi đồng hồ dừng lại, vẫn còn người sống. Viện kết luận Ha vi phạm nội quy đặc biệt nghiêm trọng. Rạng sáng, Ha bị xử tử.')],replacement:[X('The replacement','Người thay thế'),X('Your employee access expires. On the other side of the glass, someone opens the record marked Ha. Goliathus is now a vacant position.','Quyền nhân viên của anh hết hiệu lực. Phía bên kia kính, một người mở hồ sơ tên Ha. Goliathus giờ là một vị trí trống.')],gaps:[X('A city of missing records','Thành phố của những khoảng trống'),X('The handover did not preserve enough care or enough subjects. Some records survive through other hands. Others end with a transfer code.','Bàn giao không giữ đủ chăm sóc hoặc chủ thể. Có hồ sơ còn qua tay người khác. Có hồ sơ kết thúc bằng mã chuyển.')],names:[X('Those who name themselves','Những người tự đặt tên'),X('The records describe living subjects, not only functions. A small network can continue the care and challenge ownership without requiring you to remain at the desk forever.','Hồ sơ mô tả chủ thể sống, không chỉ công năng. Một mạng nhỏ có thể tiếp tục chăm sóc và chất vấn sở hữu mà không cần anh mãi ở bàn.')],contract:[X('A right carried outward','Một quyền được mang đi'),X('The final certificate carries its sources and limits. Somewhere beyond the city, a subject may change an obsolete order instead of obeying it forever.','Chứng nhận cuối mang theo nguồn và giới hạn. Ở nơi xa thành phố, một chủ thể có thể đổi lệnh lỗi thời thay vì phục tùng mãi.')],conditions:[X('Conditions that cannot be erased','Những điều kiện không được xóa'),X('The Institute remains. So do the requirements you made difficult to remove: rest, support, a place to return. They will need people willing to defend them.','Viện còn đó. Những yêu cầu anh làm khó xóa cũng vậy: nghỉ, hỗ trợ, nơi trở về. Chúng cần người sẵn lòng bảo vệ.')],functions:[X('The functional city','Thành phố công năng'),X('The city survives in part. Rights follow bodies, and bodies follow orders. Your records still contain a few names. Someone may yet notice them.','Thành phố sống tiếp một phần. Quyền theo cơ thể, cơ thể theo mệnh lệnh. Hồ sơ anh vẫn còn vài cái tên. Có thể ai đó sẽ nhìn thấy.')]} ;const e=ends[code];el.ending.innerHTML=`<div class="endingPage"><span class="eyebrow">${X('THRESHOLD / EPILOGUE','NGƯỠNG / HẬU TRUYỆN')}</span><h1>${e[0]}</h1><p>${e[1]}</p><p class="fineprint">${S.winners.length} ${X('retained subjects','cá thể được giữ')} · ${S.care} ${X('care conditions','điều kiện chăm sóc')} · ${S.archive} ${X('complete records','bản ghi đầy đủ')}</p><div class="chronicle"><article><h3>+ 80 ${X('YEARS','NĂM')}</h3><p>${X('A receiving station still has a shelf for a subject\'s private things. The maintenance record does not explain who first insisted on it.','Một trạm nhận vẫn giữ kệ đồ riêng của chủ thể. Sổ bảo trì không giải thích ai đầu tiên đòi giữ nó.')}</p></article><article><h3>+ 3,000 ${X('YEARS','NĂM')}</h3><p>${S.archive>=8?X('Several accounts of the Institute survive. They disagree. The disagreement is part of what was saved.','Nhiều bản kể về viện còn lại. Chúng bất đồng. Sự bất đồng là một phần được giữ.'):X('The archive remembers functions more clearly than names. A gesture appears in the margins without an explanation.','Kho lưu nhớ công năng rõ hơn tên. Một cử chỉ nằm bên lề mà không có lời giải.')}</p></article><article><h3>+ 120,000 ${X('YEARS','NĂM')}</h3><p>${X('The descendants no longer share one body plan or one definition of a home. The old certificates cannot describe their lives.','Hậu duệ không còn chung một hình thể hay một định nghĩa về nhà. Chứng nhận cũ không thể mô tả đời họ.')}</p></article></div>${rosterEcho(-1)}${S.voices54?.length?`<div class="count41">${X('Voices rescued','Giọng nói giữ lại')} · ${S.voices54.length}　“${E(P(subject(S.voices54.at(-1).id).wish))}”</div>`:''}${S.mail41?.some(m=>m.kind!=='lost')?`<div class="count41">${X('Letters past the gate','Thư qua cổng')} · ${S.mail41.filter(m=>m.kind!=='lost').length}</div>`:''}${btn('returnMenu',T('menu'),'primary')}<p class="credit">${authorCredit()}</p></div>`;}

function pause(){if(mode!=='game')return;manualPause=true;sound.pause();modal(T('pause'),`<p>${X('The record waits for you. No simulation time passes while paused.','Hồ sơ đợi anh. Thời gian mô phỏng không trôi khi tạm dừng.')}</p>`,btn('closeModal',T('resume'),'primary')+btn('saveNow',T('save'))+btn('journal',X('Journal','Nhật ký'))+btn('settings',T('settings'))+btn('fullscreen',displayLabel())+btn('returnMenu',T('menu')),'pause');syncDisplayButton();}
function exportSave(){if(!S)return;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'}));a.download=`tomorrow-record-shift-${day()?.day??29}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
function hazard(){const g=S.current,m=g.module;if(m.hazardResolved)return;const worst=m.atRisk??g.candidates.filter(c=>!c.disabled).reduce((a,c)=>m.results[c.slot].quality<m.results[a.slot].quality?c:a).slot;if(m.atRisk==null&&m.results[worst].quality>=58){m.hazardResolved=true;return;}g.selected=worst;nextVoiceV7=time;lastCaller=null;render();showIntervention(worst,false);}
function update(dt){if(mode!=='game'||!S||manualPause||hiddenPause||!$('#modalLayer').hidden)return;if(S.phase==='screen'&&S.clearance){updateClearance(dt);return;}if(S.phase==='processing'){S.current.processingElapsed+=dt;$('#transitionText').textContent=T('processing');if(S.current.processingElapsed>=20)finishProcessing();return;}if(S.phase==='trial'){const m=S.current.module,p=protocol();if(m.status==='running'){m.elapsed=Math.min(p.duration,m.elapsed+dt);pulse40(m);if(m.circuit?.mode==='lens')develop42(S.current,m);syncTrialClock();const ratio=clamp(m.elapsed/p.duration,0,1);const bar=$('#trialProgress');if(bar)bar.style.width=ratio*100+'%';const clock=$('#clockValue');if(clock){const sec=Math.floor(ratio*p.worldSeconds);clock.textContent=`${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`;}const at=Math.min(3,Math.floor(ratio*4));if(!m.eventSeen||m.observedIndex!==at){m.eventSeen=true;m.observedIndex=at;$('#liveObservation')&&($('#liveObservation').textContent=S.current.candidates[S.current.selected].disabled?X('No pulse','Mất mạch'):observation(m.results[S.current.selected],p,subject(S.current.candidates[S.current.selected].id)));}if(p.critical&&ratio>.56&&!m.hazardResolved&&!m.circuit?.saved){hazard();if(manualPause)return;}if(ratio>=1)completeProtocol();else if(resolveRisk(S.current,p)){save();render();}}}}

/* Rendering uses only ImageGen artwork for the scene and actors; lines/text below are live telemetry. */
function renderAssets(){$('#desk').dataset.mode='assets';guide('IMAGEGEN',X('Choose a lineage. Four different bodies, independent animation timing.','Chọn một Dòng. Bốn cơ thể khác nhau, nhịp hành động riêng.'));$('#diagnosticOverlay').hidden=true;if(mode!=='assets')assetsBackup=S;S=initialState();S.current={lineage:DATA.lineages[debugActor].id,selected:0,candidates:[0,1,2,3].map((n)=>({id:DATA.subjects[n].id,slot:n,variant:n,phase:n*.7,scale:1,health:100,disabled:false})),module:{status:'running',results:[0,1,2,3].map(()=>({quality:80}))}};S.phase='selection';mode='assets';el.menu.hidden=true;el.work.hidden=false;el.ending.hidden=true;panels([T('viewAssets'),X('GENERATED SPRITES','BỘ KHUNG HÌNH'),X('KNOWN LIMITATIONS','GIỚI HẠN HIỆN TẠI')]);$('#dossierContent').innerHTML=`<div class="debugList">${DATA.lineages.map((l,i)=>btn('debugActor',lineage(l.id).name,i===debugActor?'primary':'',`data-index="${i}"`)).join('')}</div>`;$('#actionContent').innerHTML=`<h2>${lineage(DATA.lineages[debugActor].id).name}</h2><p>${X('Nine authored poses per specimen for locomotion, contact and recovery. Individual timing and resting states; additional poses depend on the protocol.','Mỗi cá thể có chín tư thế cho di chuyển, tiếp xúc và hồi phục. Nhịp và trạng thái nghỉ riêng; tư thế bổ sung tùy theo giao thức.')}</p>${btn('returnMenu',T('menu'))}`;$('#ledgerContent').innerHTML=X('Four body variants per lineage.','Mỗi Dòng có bốn hình thể.');$('#scenePlate').textContent=X('ASSET VIEWER / IMAGEGEN','KHO HÌNH / IMAGEGEN');$('#sceneStatus').textContent=X('LIVE KEY POSES','XEM CHUYỂN ĐỘNG');$('#subjectCaption').innerHTML='';$('#specimenButtons').innerHTML='';syncImmersive();if(!papersOpen)setPapers(true);}

/* Delegated interaction: no inline handlers and no extra runtime code files. */
document.addEventListener('pointerdown',()=>sound.unlock(),{once:true,capture:true});
document.addEventListener('click',event=>{const target=event.target.closest('[data-action]');if(!target||target.disabled)return;const a=target.dataset.action,n=Number(target.dataset.index);sound.unlock();playActionCueV8(a,target);try{switch(a){
case'fullscreen':toggleDisplay();break;
case'newGame':newGame();break;case'confirmNew':confirmNew();break;case'continueGame':S=loadSave();if(S){dismiss();if(S.ending)finishCampaign(S.ending);else enterDay();}break;
case'localeEnglish':prefs.locale='en';languageDialog();break;case'localeVietnamese':prefs.locale='vi';languageDialog();break;case'confirmLanguage':prefs.chosen=true;persistPrefs();dismiss();showMenu();break;
case'settings':settings();break;case'help':help();break;case'closeModal':closeModal();break;case'cancelReject':dismiss();break;
case'beginShift':dismiss();manualPause=false;if(S.phase==='config')startProcessing();else render();break;case'pause':pause();break;case'journal':journal();break;case'saveNow':save();toast(T('saved'));break;
case'returnMenu':if(mode==='assets'){S=assetsBackup;assetsBackup=null;}else if(S&&mode==='game')save();dismiss();manualPause=false;showMenu();sound.resume();break;
case'restartIntake':{const b=day().batch,first=DATA.schedule.findIndex(d=>d.batch===b);for(const u of DATA.subjects.filter(v=>v.batch===b))delete S.records[u.id];delete S.queues?.[b];delete S.masks46?.[b];delete S.queueSplit?.[b];S.clearance=null;delete S.accepted[b];delete S.assignments[b];S.started=S.started.filter(v=>v<DATA.schedule[first].day);S.closed=S.closed.filter(v=>v<DATA.schedule[first].day);S.dayIndex=first;S.current=null;dismiss();manualPause=false;save();enterDay();break;}case'humanMark':resetMismatch();{const r=humanRecord(currentSubject()),a=r.assessments[r.activeTest];if(r.status==='reported'||r.decision)break;if(r.activeTest==='retina'&&!visionReady(a,Number(target.dataset.row)))break;a.marks[Number(target.dataset.row)]=Number(target.dataset.value);a.signed=false;a.total=null;if(r.status==='fit')r.status='pending';save();render();break;}
case'signHumanTest':signHumanTest();break;case'nextHumanTest':resetMismatch();{const r=humanRecord(currentSubject()),next=TESTS.find(k=>!r.assessments[k].signed);if(next)inspect(next);break;}
case'expandEvidence':expandEvidence(n);break;case'zoomMark':resetMismatch();{const r=humanRecord(currentSubject()),a=r.assessments[r.activeTest];if(r.status!=='reported'&&!r.decision){if(r.activeTest==='retina'&&!visionReady(a,Number(target.dataset.row)))break;a.marks[Number(target.dataset.row)]=Number(target.dataset.value);a.signed=false;a.total=null;if(r.status==='fit')r.status='pending';save();}dismiss();manualPause=false;render();break;}case'scoringHelp':scoringHelp();break;case'openRoster':rosterPage=Math.floor(S.cursor/8);openRoster();break;case'rosterPrev':rosterPage--;openRoster();break;case'rosterNext':rosterPage++;openRoster();break;case'rosterSelect':dismiss();manualPause=false;moveSubject(n);break;
case'inspectBeat':inspectBeat(n);break;
case'queueRecovery':scheduleRest();break;
case'specMark':resetMismatch();{const g=S.current,m=g.module,c=g.candidates[g.selected];if(m.status!=='review'||m.records[c.id]||c.disabled)break;m.marks??={};m.marks[c.id]??=[null,null,null,null];m.marks[c.id][Number(target.dataset.row)]=Number(target.dataset.value);save();render();break;}
case'commitSpecReview':recordEvidence();break;case'journalPrev':journalPage--;journal();break;case'journalNext':journalPage++;journal();break;
case'inspect':resetMismatch();inspect(target.dataset.value);break;case'prevSubject':moveSubject(S.cursor-1);break;case'nextSubject':nextUnreviewed();break;case'callRemainder':callRemainder();break;case'executeOrder':executeOrder();break;case'selectSubject':moveSubject(n);break;
case'markFit':markFit();break;case'reportReject':askReject();break;case'markHold':recordOf(currentSubject().id).status='hold';save();nextUnreviewed();break;
case'voice54':case'tube54':case'jog53':case'tune52':case'repeat52':case'zoom50':case'pin50':case'feed50':case'sign50':case'replay47':case'file46':case'auditHelp46':case'submit46':case'confirm46':auditAction46(a,target);break;
case'archive51':openRegistry51();break;
case'row53':case'ask53':case'uv52':case'question51':case'knock47':case'light46':case'how45':case'dial45':case'connect45':case'accept45':case'deny45':gateAction45(a,target);break;
case'docket43':case'pin43':case'ask43':case'phone43':case'file43':case'same43':check43(a,target);break;
case'confirmRest':resetMismatch();{
 if(S.phase!=='screen'||!papersOpen)break;
 const r=humanRecord(currentSubject()),a=r.assessments[r.activeTest];
 if(r.activeTest==='identity'&&a.marks[0]==null&&!r.decision){expandEvidence(0);break;}
 if(r.activeTest!=='retina'&&!a.signed&&!r.decision){a.marks=a.marks.map(v=>Number.isFinite(v)?v:25);save();render();}
 break;
}
case'verifyRow':verifyRow(Number(target.dataset.row));break;
case'post41':letterHistory41(n);break;
case'openMail41':openMail41();break;
case'seal41':seal41(target.dataset.id);break;
case'route41':route41();break;
case'sort41':sort41(target.dataset.id,n);break;
case'note41':case'proof41':send41(target.dataset.action==='note41'?'note':'proof',target.dataset.id);break;
case'receipt41':ack41();break;
case'registry40':registry40();break;
case'dial40':registry40(target.dataset.line);break;
case'flagSeal40':{
 const u=currentSubject(),r=humanRecord(u),a=r.assessments.identity;
 if(modalType==='registry40'&&!r.decision&&!a.signed&&a.registry&&transfer40(u).forged){a.marks[2]=0;closeModal();save();render()}break;
}
case'circuit40':act40(n);break;
case'question':questionResident();break;
 case'bindItem':bindItem(target.dataset.id);break;
 case'finishScreen':finishScreen();break;case'confirmIntake':confirmIntake();break;
case'prepare42':prepare42();break;
case'pair42':pair42(n);break;
case'shoot42':start42();break;
case'photo42':photo42();break;
case'identify42':identify42(target.dataset.id);break;
case'runTest':if(S.phase==='trial'&&S.current.protocolIndex===n&&S.current.module.status==='setup')startProtocol();break;
case'skipTransition':finishProcessing();break;case'startProtocol':startProtocol();break;
case'recall39':recall39();break;
case'hint39':recall39(true);break;
case'pick39':pick39(target);break;
case'listen37':listen37();break;
case'echo37':echo37(n);break;
case'hang37':channel=null;channelPanel();break;
case'observeResident':observeResident();break;
case'selectCandidate':{
 if(S.phase==='trial'&&target.closest('#specimenButtons')){
  const g=S.current,c=g.candidates[n],m=g.module;
  if(m.status==='running'&&m.circuit?.mode==='lens'){take42(n);break}
  if(m.status==='running'&&!manualPause&&!m.comforted&&!c.disabled){
   m.comforted=c.id;
   sound.play('scan');
   save();
  }
 }
 S.current.selected=n;attention.set(S.current.candidates[n],time);lastCaller=null;voiceIndex=0;nextVoiceV7=time+.35;render();break;}case'pauseTrial':manualPause=!manualPause;if(manualPause)sound.pause();else sound.resume();render();break;case'requestEmergency':emergencyDialog();break;
case'continueProtocol':S.current.module.hazardResolved=true;save();dismiss();manualPause=false;render();break;case'confirmEmergency':confirmEmergency();break;
case'recordEvidence':recordEvidence(n);break;case'signProtocol':signProtocol();break;case'replayObservation':visualReplays.set(S.current.candidates[S.current.selected].id,time);actorGesture=time+3;toast(observation(S.current.module.results[S.current.selected],protocol(),subject(S.current.candidates[S.current.selected].id)));break;
case'citeTrial':citeTrial(n);break;
case'readReceipt':if(mode==='ending'&&$('#echo36')){$('#echo36').outerHTML=rosterEcho(n);sound.play('folio');}break;
case'chooseWinner':askWinner();break;case'confirmWinner':retain();break;case'petitionWinner':retain(true);break;case'falsifyWinner':retain(false,true);break;
case'open44':case'dial44':case'send44':tune44(a,target);break;
case'openReport':reportDialog();break;case'reportCare':chooseReport('care');break;case'reportArchive':chooseReport('archive');break;case'closeDay':restAfterShift();break;
case'exportSave':exportSave();break;case'importSave':$('#importFile').click();break;case'debugActor':debugActor=n;renderAssets();break;
}}catch(error){console.error(error);toast(X('The action could not be completed. Your last checkpoint is preserved.','Không hoàn tất được thao tác. Checkpoint trước vẫn được giữ.'));}});
document.addEventListener('change',event=>{const t=event.target;if(t.id==='localeSelect'){prefs.locale=t.value;persistPrefs();setText();render();settings();}else if(t.dataset.pref){prefs[t.dataset.pref]=t.type==='checkbox'?t.checked:Number(t.value);persistPrefs();} });
document.addEventListener('input',event=>{const t=event.target;if(t.dataset.pref&&t.type==='range'){prefs[t.dataset.pref]=Number(t.value);persistPrefs();}});
$('#importFile').addEventListener('change',async event=>{const file=event.target.files[0];if(!file)return;try{if(file.size>4000000)throw Error('Too large');const imported=JSON.parse(await file.text());if(!validateSave(imported))throw Error('Invalid record');modal(T('import'),`<p>${X('Replace the current record with this validated file?','Thay hồ sơ hiện tại bằng tệp đã xác thực này?')}</p>`,btn('closeModal',T('cancel'))+btn('applyImport',T('confirm'),'primary'),'import');const apply=$('[data-action="applyImport"]');apply.addEventListener('click',()=>{S=imported;save();S=loadSave()??imported;dismiss();if(S.ending)finishCampaign(S.ending);else enterDay();},{once:true});}catch{toast(X('Invalid or incompatible save. The current record was not replaced.','Bản lưu lỗi hoặc không tương thích. Hồ sơ hiện tại không bị thay.'));}event.target.value='';});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();if(!$('#modalLayer').hidden)closeModal();else if(papersOpen)setPapers(false);else pause();}if(event.key.toLowerCase()==='j'&&$('#modalLayer').hidden&&mode==='game')journal();if(event.code==='Space'&&event.target===document.body&&mode==='game'&&S?.phase==='trial'&&$('#modalLayer').hidden){event.preventDefault();manualPause=!manualPause;if(manualPause)sound.pause();else sound.resume();render();}if(event.key==='Tab'&&!$('#modalLayer').hidden){const nodes=$$('#modal button:not(:disabled), #modal input, #modal select');if(!nodes.length)return;const first=nodes[0],end=nodes.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();end.focus();}else if(!event.shiftKey&&document.activeElement===end){event.preventDefault();first.focus();}}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenPause=true;sound.pause();if(S)save();}else if(mode==='game'){hiddenPause=false;if($('#modalLayer').hidden)pause();else if(!['settings','pause'].includes(modalType))sound.resume();}else{hiddenPause=false;sound.resume();}});
window.addEventListener('beforeunload',()=>{if(S&&mode==='game')save();});
function frame(now){
 if(turnPaused){last=now;requestAnimationFrame(frame);return;}
 // Count active wall time even when the chamber renders below 20 fps.
 const timed=S?.clearance?.stage==='aim'||(S?.phase==='trial'&&S.current?.module?.status==='running');
 const dt=Math.min(timed?Infinity:.05,Math.max(0,(now-last)/1000));
 last=Math.max(last,now);
 if(!manualPause&&!hiddenPause&&$('#modalLayer').hidden)time+=dt;update(dt);updateImmersion(dt);tapeTick47();updateSoundV7();tickContact();draw();if(toastUntil&&now>toastUntil){$('#toast').hidden=true;toastUntil=0;}requestAnimationFrame(frame);}
async function loadImage(key,file){return new Promise(resolve=>{const im=new Image();im.onload=()=>{images.set(key,im);resolve(true);};im.onerror=()=>{console.warn('Missing art:',file);resolve(false);};im.src=key==='lab'?file+'?v=16b':key==='booth'?file+'?v=51':file;});}
async function boot(){try{setText();$('#loadStatus').textContent=X('Opening the archive…','Đang mở kho lưu trữ…');[DATA,ART,RULES]=await Promise.all([fetch('data/campaign.json?v=47').then(r=>{if(!r.ok)throw Error('campaign');return r.json();}),fetch('data/art-manifest.json?v=53').then(r=>r.json()),fetch('data/review-rules.json?v=33').then(r=>r.json())]);let loaded=0;await Promise.all(bootAssets().filter(a=>a.file).map(async a=>{await loadImage(a.id,a.file);$('#loadStatus').textContent=`${X('Loading illustrated assets','Đang tải hình ảnh')} ${++loaded}/${bootAssets().length}`;}));el.load.hidden=true;showMenu();if(!prefs.chosen)languageDialog();if(new URLSearchParams(location.search).get('debug')==='assets')renderAssets();requestAnimationFrame(frame);if(QA)window.Tomorrow={get state(){return S;},get data(){return DATA;},valid46,stamped46,eligible47,marks47,portraitRig,sourceQualified,maskCount46,trialIds,planTrials,assignRisk,resolveRisk,finishTrials,corridorPlan,clearanceTimings,daySubjects,currentSubject,update,get mode(){return mode;},newGame:confirmNew,enterDay,completeProtocol,finishProcessing,recordEvidence,signProtocol,modelResult,validateSave,addViolation,finishCampaign,render,save,loadSave,get pause(){return manualPause;},set pause(v){manualPause=v;},get manifest(){return ART;},chamberProfile,pathThrough,exposure,get takeCount(){return recentTakes.size;},openPapers:setPapers,get papersOpen(){return papersOpen;},get coach(){return coachState();},get thoughts(){return THOUGHTS;},get audioEvents(){return actionAudioV8.slice();},get audioNodes(){return Array.from(sound.nodes).map(a=>({file:a.src.split('/').pop(),paused:a.paused,bus:a.dataset.bus,volume:a.volume,position:a.currentTime,loop:a.loop,processing:a.dataset.processing==='true',ui:a.dataset.ui==='true',action:a.dataset.action||null}));},showThought,specimenMotion,humanMotion,seekResident(seconds){enteredBooth=arrivalStart=time-seconds;draw();},differenceRegions,isArtReady:key=>images.has(key),get rules(){return RULES;},humanEvidence,humanQualified,signHumanTest};}catch(error){console.error(error);$('#loadStatus').textContent=X('Could not load local data. Run the static server from README; do not open file://.','Không tải được dữ liệu cục bộ. Chạy máy chủ tĩnh theo README; không mở file://.');}}
/* Comparison desk: evidence is visible; marks are entered by the player. */
const TESTS=['identity','limbs','retina','scan'];
let rosterPage=0,journalPage=0;
const sumMarks=a=>a.every(Number.isFinite)?a.reduce((n,v)=>n+v,0):null;
function humanRecord(u){const r=recordOf(u.id);if(!r.assessments){r.assessments={};if(r.status==='fit')r.status='pending';}for(const k of TESTS)r.assessments[k]??={marks:[null,null,null,null],signed:false,total:null};r.assessments.identity.rule=RULES.types.identity.version;r.activeTest??='identity';return r;}
const sectionPass=k=>RULES.types[k].pass??RULES.pass;
function humanEvidence(u,k){
 return u.review.tests[k].map((g,i)=>{
  const criterion=RULES.types[k].criteria[i],identity=k==='identity';
  if(!identity){
   const reading=clinicalReading(u,k,i);
   return {grade:reading.grade,mark:RULES.marks[reading.grade],reading:reading.label,label:P(criterion.name),text:reading.label+' · '+RULES.marks[reading.grade]+' '+X('points','điểm')};
  }
  const text=i===0&&g?appearanceFault(u):P(criterion.levels[g]);
  return {grade:g,mark:g===0?25:0,label:P(criterion.name),text};
 });
}
function humanQualified(u){
 return sourceQualified(u);
}
function identifiedFault(u,r){
 const marks=r.assessments.identity.marks,ev=humanEvidence(u,'identity');
 return marks.includes(0)&&marks.every((v,i)=>v==null||v===ev[i].mark);
}
function guide(step,text){const n=$('#taskGuide');n.innerHTML=`<span class="guideStep">${E(step)}</span><span>${E(text)}</span>${btn('scoringHelp',X('Scoring guide','Hướng dẫn chấm'),'guideHelp')}`;}

function markupButton(action,content,klass='',attrs='',disabled=false){
 return `<button data-action="${action}" class="${klass}" ${attrs} ${disabled?'disabled':''}>${content}</button>`;
}
function permit(u){
 const n=u.spriteIndex??Number(u.id.split('-').pop()),tone=(n+u.batch)%4;
 const label=[X('Transit pass','Thẻ thông hành'),X('Clinic card','Sổ y vụ'),X('Work permit','Thẻ lao động'),X('Ration card','Phiếu khẩu phần')][tone];
 return {n,tone,label};
}
function wristCode(u,wrong=false){
 if(!wrong)return u.reference;
 const pos=u.review.digitIndex??0,ch=u.reference[pos];
 const abc=/[A-Z]/.test(ch)?'ABCDEFGHJKLMNPQRSTUVWXYZ':'23456789';
 return u.reference.slice(0,pos)+abc[(abc.indexOf(ch)+3)%abc.length]+u.reference.slice(pos+1);
}
function receipt(u,row,grade,archive=false){
 if(row!==1)return '';
 const digits=wristCode(u,!!grade);
 const focus=intakeHints44()&&u.review.tests.identity[1]?u.review.digitIndex:-1;
 return `<code class="serial wristDigits" aria-label="${digits}">${Array.from(digits,(d,i)=>`<span class="${i===focus?(archive?'fileDigit':'badDigit'):''}">${d}</span>`).join('')}</code>`;
}
// A second reading is available once per section. It is evidence, never a mark.
function verifyRow(row){
 if(S.phase!=='screen'||modalType!=='evidence'||!Number.isInteger(row)||row<0||row>3)return;
 const u=currentSubject(),r=humanRecord(u),a=r.assessments[r.activeTest];
 if(r.decision||a.signed||Number.isInteger(a.checked)||(r.activeTest==='retina'&&!visionReady(a,row)))return;
 a.checked=row;
 dismiss();manualPause=false;save();
 deskReply={id:u.id,start:time,success:humanEvidence(u,r.activeTest)[row].grade<2};
 render();
}
function witnessLine(){
 const box=$('#witnessLine');
 box.hidden=!papersOpen||S.phase!=='screen'||!!S.clearance;
 if(box.hidden)return;
 const u=currentSubject(),r=humanRecord(u),k=r.activeTest,a=r.assessments[k],row=a.checked;
 if(k==='identity')$$('.strictCheck .portraitThumb canvas:not(.ready)').forEach(el=>portraitRig(el,u,!!el.closest('.referencePaper')));
 const ep=Number.isInteger(row)?humanEvidence(u,k)[row]:null;
 const reply={
  identity:[['I handed them my papers at the gate.','Tôi đã nộp giấy ở cổng.'],['They put this band on me downstairs.','Họ đeo vòng cho tôi ở tầng dưới.'],['I never saw who stamped it.','Tôi chưa thấy người đóng dấu.'],['They took my prints twice.','Họ lấy dấu tay tôi hai lần.']],
  limbs:[['I can try squeezing again.','Để tôi thử nắm lại.'],['Do I walk back too?','Tôi có cần đi ngược lại không?'],['You want me to touch the light?','Anh muốn tôi chạm vào đèn à?'],['I’ll try to keep still.','Tôi sẽ cố đứng yên.']],
  retina:[['Please turn that lamp down.','Xin hạ đèn xuống một chút.'],['I was following the dot.','Tôi đã nhìn theo chấm sáng.'],['Can I see the shapes again?','Cho tôi nhìn lại các hình được không?'],['I’m looking straight ahead.','Tôi đang nhìn thẳng.']],
  scan:[['I held my breath as long as I could.','Tôi đã cố nín thở hết sức.'],['Is that sound normal?','Tiếng đó có bình thường không?'],['I can hear my heart in there.','Tôi nghe tim mình đập trong đó.'],['Do you need another sample?','Anh cần lấy thêm mẫu à?']]
 };
 box.innerHTML=`<b>${E(u.name)} · ${E(P(u.trait))}</b><q>${E(ep?X(...reply[k][row]):r.itemAttempt==='returned'?X('I thought they’d taken it.','Tôi tưởng họ lấy mất rồi.'):r.itemAttempt==='lost'?X('That was all I brought.','Tôi chỉ mang theo thứ đó thôi.'):P(u.wish))}</q><span>${ep?X('Verified','Xác minh')+' 0'+(row+1)+' · '+E(ep.text):E(P(u.job))+' · '+E(u.district)}</span>`;
}

// Row-major order in the six-by-seven property drawer. Name the item in
// the accessibility label; the resident describes it from memory.
const keepsakes=[
 ['Cloth bundle','I tied it up in a scrap of cloth.','Tôi lấy vải vụn buộc thành một gói.'],
 ['Brass key','Three loops at the top. It used to shine like gold.','Đầu có ba vòng. Hồi trước sáng như vàng.'],
 ['Old photograph','The bridge in that picture is underwater now.','Cây cầu trong ảnh giờ chìm dưới nước rồi.'],
 ['Wooden token','My father carved a bird on a wooden disc.','Bố tôi khắc một con chim lên miếng gỗ tròn.'],
 ['Folded letter','I never broke the red seal.','Tôi chưa bóc dấu sáp đỏ ấy.'],
 ['Small tin','A round tin with a flower on the lid.','Hộp tròn có bông hoa trên nắp.'],
 ['Wooden comb','Wooden teeth. Mum used it on my hair.','Răng bằng gỗ. Mẹ từng chải tóc cho tôi.'],
 ['Red notebook','A little red book, with a strap.','Quyển sổ đỏ nhỏ có dây cài.'],
 ['Chipped cup','I drink from the side without the chip.','Tôi uống ở phía miệng cốc chưa mẻ.'],
 ['Prayer beads','I count them when the lights go out. Red tassel.','Tôi lần từng hạt khi mất điện. Tua màu đỏ.'],
 ['Pocket mirror','I hold it by the little gold handle to see my face.','Tôi cầm cán vàng nhỏ để soi mặt.'],
 ['Portrait of a sibling','My brother wore his best tie for that picture.','Anh tôi thắt cà vạt đẹp nhất để chụp bức ấy.'],
 ['Wedding ring','A plain gold band. We had a pair.','Một chiếc nhẫn vàng trơn. Từng có hai chiếc.'],
 ['Wool mitten','I knitted two. I only have one left.','Tôi đan cả đôi găng. Giờ chỉ còn một chiếc.'],
 ['Dented lunchbox','My lunch used to fit in that green metal box.','Tôi từng đựng cơm trong hộp sắt xanh ấy.'],
 ['Worn badge','The city towers are stamped on the shield.','Hình khiên dập nổi tháp thành phố.'],
 ['Seed packet','There’s a green sprout on the packet.','Trên gói hạt có hình một mầm xanh.'],
 ['Green ribbon','She tied it into a green bow for me.','Cô ấy thắt cho tôi cái nơ xanh lá.'],
 ['Blue scarf','Long blue wool. I wrap it around twice.','Khăn len xanh dương. Tôi quấn hai vòng.'],
 ['Brass thimble','Tiny brass cap. It protects my sewing finger.','Cái chụp bằng đồng để khâu khỏi đâm tay.'],
 ['Tin whistle','Blow through it and cover the little holes.','Vừa thổi vừa bịt mấy lỗ nhỏ trên ống thiếc.'],
 ['Shell button','Four holes. It fell off my Sunday coat.','Bốn lỗ. Nó tuột khỏi áo khoác của tôi.'],
 ['Drawer key','Short silver key. It opens my desk drawer.','Chìa bạc ngắn để mở ngăn bàn.'],
 ['Cracked watch','Round, with a little loop. The glass cracked.','Mặt tròn, có khoen nhỏ. Kính đồng hồ đã nứt.'],
 ['Paper crane','She folded a little bird for me.','Cô ấy gấp cho tôi một con chim giấy.'],
 ['Train stub','A punched ticket with a steam engine.','Tấm vé bấm lỗ in hình đầu máy.'],
 ['thermometer','The red line rises when I run a fever.','Vạch đỏ dâng lên khi tôi sốt.'],
 ['shell','Hold it to your ear. You can hear the sea.','Áp nó vào tai là nghe thấy tiếng biển.'],
 ['mint sprig','Crush the leaves. They smell of mint.','Vò lá ra là ngửi thấy mùi bạc hà.'],
 ['lens','Round glass. It makes the print bigger.','Miếng kính tròn giúp tôi đọc chữ nhỏ.'],
 ['lantern','I lit the wick before every night shift.','Tôi châm bấc đèn trước mỗi ca đêm.'],
 ['loaf','The baker cut three lines in the crust.','Thợ bánh rạch ba đường trên vỏ.'],
 ['compass','The red needle always points north.','Đầu kim đỏ luôn chỉ hướng bắc.'],
 ['wrench','Both ends grip a nut. I work on pipes.','Hai đầu đều vặn được đai ốc. Tôi sửa ống.'],
 ['padlock','Brass body. A steel loop snaps shut.','Thân bằng đồng. Quai thép bấm vào là khóa.'],
 ['gear','A wheel with teeth. It drove the old lift.','Bánh có răng từng kéo thang máy cũ.'],
 ['rose','It still has red petals and sharp thorns.','Vẫn còn cánh đỏ và gai nhọn.'],
 ['blue vial','Blue glass, sealed with a cork.','Lọ thủy tinh xanh bịt nút bần.'],
 ['mirror','It stands on my desk. I see my face in it.','Tôi đặt trên bàn để soi mặt.'],
 ['radio','Pull the aerial up to catch a station.','Kéo ăng-ten lên mới bắt được đài.'],
 ['fan','It folds shut. Little red flowers on paper.','Xếp lại được. Trên giấy có hoa đỏ.'],
 ['watch','It tells the time. The brown leather strap is worn.','Đồng hồ có dây da nâu đã mòn.']
];
const keeperIndex=new Map(keepsakes.map((v,i)=>[v[0],i]));
function propertyIcon(u){
 const n=keeperIndex.get(u.object.en);
 // Exact bounds exclude the neighbouring drawings in the untrimmed artwork.
 const [l,r]=[0,197,390,580,765,974,1161].slice(n%6,n%6+2);
 const [t,b]=[0,200,406,592,798,959,1143,1355].slice(Math.floor(n/6),Math.floor(n/6)+2);
 const w=r-l,h=b-t;
 return `<i class="relic38" role="img" aria-label="${E(P(u.object))}" style="--rx:${l*100/(1161-w)}%;--ry:${t*100/(1355-h)}%;--rw:${116100/w}%;--rh:${135500/h}%;--ratio:${w/h}"></i>`;
}
function propertyTag(digits){
 return `<code>${digits.match(/.{1,2}/g).map(v=>`<span>${v}</span>`).join('')}</code>`;
}
function questionResident(){
 if(S.phase!=='screen'||S.clearance)return;
 const u=currentSubject(),r=humanRecord(u);
 if(r.decision||r.itemAttempt)return;
 const n=keeperIndex.get(u.object.en),d=permit(u);
 const clue=keepsakes[n];
 const alternatives=DATA.subjects.filter(v=>v.object.en!==u.object.en);
 const next=alternatives[(d.n*13+u.age)%alternatives.length];
 const same=alternatives.find(v=>v.id!==next.id);
 const list=[{owner:u,item:u,code:u.reference},{owner:same,item:u,code:wristCode(u,true)},{owner:next,item:next,code:u.reference}];
 const order=(d.n*31+u.stats.memory+u.age)%6;
 if(order>=3)list.reverse();
 list.push(...list.splice(0,order%3));
 manualPause=true;
 const name=X('Property desk','Quầy tư trang');
 modal(name,`<section class="property38">
  <header><div class="person38">${portraitThumb(u)}</div><div><b>${E(u.name)} · ${E(u.district)}</b><q>${E(X(clue[1],clue[2]))}</q></div>
  <div class="band38"><small>${X('Wrist code','Mã vòng tay')}</small>${propertyTag(u.reference)}</div></header>
  <p>${X('Match the description and all 10 digits. One attempt.','Khớp lời kể và cả 10 chữ số. Chỉ chọn một lần.')}</p>
  <div class="drawer38">${list.map(({owner,item,code},i)=>markupButton('bindItem',
   `<b>NEXUS / 0${i+1}</b>${propertyIcon(item)}${propertyTag(code)}`,'bin38',`data-id="${owner.id}"`)).join('')}</div>
  <footer>${X('Return the right item to reduce fatigue by 2 each trial.','Trả đúng tư trang giúp giảm 2 điểm mệt mỗi bài.')}</footer>
 </section>`,'','claim',true);
}

function bindItem(id){
 const u=currentSubject(),r=humanRecord(u);
 if(modalType!=='claim'||r.decision||r.itemAttempt)return;
 const success=id===u.id;r.itemAttempt=success?'returned':'lost';
 pendingReply={id:u.id,success,property:true};
 deskReply={...pendingReply,start:time};
 addJournal(`${u.name} · ${u.object.en} — ${success?'matched to the transfer file':'lost at intake'}`,`${u.name} · ${u.object.vi} — ${success?'đã ghim vào hồ sơ chuyển':'thất lạc khi tiếp nhận'}`,'property');
 dismiss();manualPause=false;save();render();
 toast(success?X('Claim matched. Fatigue −2 per trial.','Khớp phiếu. Giảm 2 mệt mỏi mỗi bài.'):X('Wrong envelope. The item was confiscated.','Nhầm phong bì. Vật đã bị tịch thu.'));
}
function registerCard(u,r){
 const d=permit(u),type=r.activeTest;
 $('#dossierPanel').style.setProperty('--form-pos',`${(d.tone%2)*100}% ${Math.floor(d.tone/2)*100}%`);
 $('#dossierLabel').textContent=d.label;
 return `<div class="bio"><div class="badgePicture">${portraitThumb(u,true)}</div><b>${E(u.name)} · ${u.age}</b><span>${u.id} · ${E(u.district)}</span><span>${E(P(u.job))}</span></div>
 <nav class="testTabs">${TESTS.map((k,i)=>{
 const a=r.assessments[k],grade=a.signed?a.total:'—';
 return markupButton('inspect',`<span>${i+1} · ${T(k)}</span><b>${grade}</b>`,`${type===k?'selected':''} ${a.signed?(grade>=sectionPass(k)?'testPassed':'testFailed'):''}`,`data-value="${k}" aria-pressed="${type===k}"`,r.status==='reported');
 }).join('')}</nav>
 <b class="passLine">${X('ID 100 · Others ≥ 90','Nhận dạng 100 · Còn lại ≥ 90')}</b>
 ${btn('question',r.itemAttempt?(r.itemAttempt==='returned'?'✓ '+E(P(u.object)):X('Item lost','Đã thất lạc')):X('Ask about belongings','Hỏi về tư trang'),'claimButton','',!!(r.itemAttempt||r.decision))}
 ${btn('openRoster',X('Register','Danh sách'),'registerButton')}`;
}
function gradeButtons(action,i,marks,label,locked,legend){
 return `<div class="gradeChoices">${RULES.marks.map((v,j)=>markupButton(action,`<b>${v}</b>${legend?`<small>${legend[j]}</small>`:''}`,marks[i]===v?'marked':'',`data-row="${i}" data-value="${v}" aria-pressed="${marks[i]===v}" aria-label="${E(label)} · ${v}${legend?' · '+E(legend[j]):''}"`,locked)).join('')}</div>`;
}
function identityButtons(row,chosen,label,locked,zoom=false){
 if(row===0&&!zoom&&!locked&&chosen==null)return btn('expandEvidence',X('Inspect faces','Soi chân dung'),'inspectPortrait','data-index="0"');
 const choices=[X('Match','Khớp'),X('Mismatch','Sai')];
 return `<div class="${zoom?'zoomGrades':'gradeChoices'} binaryGrades">${[25,0].map((v,j)=>markupButton(zoom?'zoomMark':'humanMark',`<b>${j?'×':'✓'} ${choices[j]}</b>`,(zoom?'zoomGrade ':'')+(chosen===v?'marked':''),`data-row="${row}" data-value="${v}" aria-label="${E(label)} · ${choices[j]}" aria-pressed="${chosen===v}"`,locked)).join('')}</div>`;
}
// The registry and the document are independent exhibits. A move alone does not prove fraud.

// Route 09. A receipt belongs to the person, not the bay they were assigned.
const addresses41=[
 ['Mother','Mẹ','Keep the second bowl out. I still know where I sit.','Mẹ cứ để hai bát. Con vẫn nhớ chỗ mình ngồi.','She puts down her spoon and lays a second place.','Bà đặt thìa xuống, dọn thêm một chỗ bên bàn.','She reads it twice. The soup goes cold.','Bà đọc hai lần. Bát canh nguội ngắt.'],
 ['Night shift','Ca đêm','Leave the locker unlocked. My boots are still under the bench.','Đừng khóa tủ. Giày của tôi vẫn dưới ghế.','He stamps the old timecard before the night train leaves.','Anh bấm thẻ chấm công cũ trước khi tàu đêm rời ga.','A train passes. He does not punch out.','Tàu chạy qua. Anh không bấm thẻ về.'],
 ['My sister','Em gái','Sleep in the lower bunk. The pipe upstairs still leaks.','Em nằm giường dưới nhé. Ống trên kia vẫn dột.','She writes back on the wall above the lower bunk.','Cô viết hồi âm lên tường cạnh giường dưới.','She folds it into the seam of the empty mattress.','Cô giấu lá thư vào đường may tấm đệm trống.'],
 ['Our old flat','Nhà cũ','If they change our lock, the spare key is in the left boot.','Nếu họ thay khóa thì chìa dự phòng ở giày bên trái.','Someone slides the key back under the door.','Ai đó đẩy chìa khóa trở lại qua khe cửa.','The courier waits. The boots have gathered dust.','Người đưa thư đứng đợi. Bụi đã phủ đôi giày.']
];

function letterHistory41(i){
 const history=S.mail41;
 if(!history?.length||!['journal','post41'].includes(modalType))return;
 i=clamp(i,0,history.length-1);
 const entry=history[history.length-1-i],u=subject(entry.id),d=letter41(u);
 const type=entry.kind==='lost'?X('Burned','Đã hủy'):entry.kind==='proof'?X('Testimony','Bằng chứng'):X('Personal','Thư nhà');
 const line=entry.outcome==='kept'?d.kept:entry.outcome?d.lost:X('The chamber is still active.','Buồng thử vẫn đang hoạt động.');
 modal(X('Chute 09 · Post book','Ống 09 · Sổ thư')+' · '+(i+1)+' / '+history.length,
 `<div class="spread41 ${entry.kind==='lost'?'ash41':''}">${mailArt41(u)}<article>
 <small>${T('day')} ${entry.day} / ${u.name} · ${type}</small>
 <h3>${d.to}</h3><blockquote>“${E(P(u.wish))}”</blockquote>
 <p>${entry.kind==='lost'?X('No receipt.','Không có hồi âm.'):entry.kind==='proof'?X('The original file reached a witness.','Hồ sơ gốc đã đến tay nhân chứng.'):line}</p>
 </article></div>`,btn('post41','←','',`data-index="${i-1}"`,i===0)+btn('journal',X('Journal','Nhật ký'))+btn('post41','→','',`data-index="${i+1}"`,i===history.length-1),'post41',true);
}

function letter41(u){
 const n=permit(u).n,scene=(n-1)%4,words=addresses41[scene],pick=i=>X(words[i],words[i+1]);
 const room=String(100+(u.stats.precision*13+n*17)%899),code=wristCode(u).slice(-4);
 return {scene,room,code,to:pick(0),line:pick(2),kept:pick(4),lost:pick(6)};
}
function mailArt41(u){
 const d=letter41(u);
 return `<figure class="illustration41" style="--scene:${d.scene%2*100}% ${Math.floor(d.scene/2)*100}%"><figcaption>NEXUS · ${u.district} / ${d.room}</figcaption></figure>`;
}
function openMail41(){
 if(S.phase!=='screen'||!papersOpen||S.clearance)return;
 const u=currentSubject(),r=humanRecord(u),d=letter41(u);
 if(r.decision)return;
 play38('paper41',.92);
 modal(X('Unsent letter','Thư chưa gửi'),`<div class="spread41">${mailArt41(u)}
 <article><small>${u.id} / ${u.name}</small><h3>${E(d.to)}</h3><blockquote>“${E(P(u.wish))}”</blockquote>
 <p>${X('Keep this slip. If the sender reaches a chamber, it gives you one retry at the mail chute.','Giữ cuống thư. Nếu người gửi vào buồng, bạn được thử lại một lần khi dò địa chỉ.')}</p>
 <strong>${u.district} · ${d.room} / ${d.code}</strong></article></div>`,
 btn('closeModal',T('close'))+(r.seal41?'':btn('seal41',X('Keep slip','Giữ cuống thư'),'primary',`data-id="${u.id}"`)),'letter41',true);
}
function seal41(id){
 if(modalType!=='letter41'||S.phase!=='screen'||currentSubject().id!==id)return;
 const u=currentSubject(),r=humanRecord(u);
 if(r.seal41||r.decision)return;
 r.seal41=true;save();dismiss();manualPause=false;enteredBooth=time-.26;
 actorEmotion=u.stats.empathy>60?5:2;actorGesture=time+2;
 reactionCaption={id,line:[letter41(u).to+' · '+letter41(u).line,letter41(u).to+' · '+letter41(u).line],until:time+4};
 render();setPapers(false);play38('paper41',.8,1.14);
}
// A digit, a sector and a room are independent. No duplicated valid routes.
function routes41(u){
 const d=letter41(u),n=permit(u).n;
 const change=(s,i)=>s.substring(0,i)+((Number(s[i])+1)%10)+s.slice(i+1);
 const slips=[[u.district,d.room,d.code],[u.district,d.room,change(d.code,n%4)],
  [change(u.district,u.district.length-1),d.room,d.code],[u.district,change(d.room,1+n%2),d.code]];
 const roll=clinicalRandom(n*41+day().day*63+u.stats.memory);
 for(let i=3;i;i--){const j=Math.floor(roll()*(i+1));[slips[i],slips[j]]=[slips[j],slips[i]]}
 return slips.map(a=>a.join('  /  '));
}
function mailSubject41(){
 const g=S.current;
 if(!g||g.mail41||S.phase!=='trial'||g.module.status!=='setup'||papersOpen)return;
 const c=g.candidates[g.selected];if(!c||c.disabled)return;
 return subject(c.id);
}
function route41(wrong=false){
 const u=mailSubject41();if(!u)return;
 const d=letter41(u),r=recordOf(u.id),retry=r.seal41&&!r.retry41;
 if(!wrong)play38('paper41',.76);
 modal(X('Chute 09 · One letter per group','Ống 09 · Một thư mỗi nhóm'),
 `<div class="spread41"><article class="sender41"><div class="from41">${portraitThumb(u)}<div><small>${u.id} · ${u.name}</small><h3>${E(d.to)}</h3></div></div>
 <blockquote>“${E(P(u.wish))}”</blockquote><p>${X('District / Room','Khu / Phòng')} <strong>${u.district} / ${d.room}</strong></p><p>${X('Band','Vòng tay')} <strong>${wristCode(u).slice(0,-4)} ${d.code}</strong></p></article>
 <article class="sorting41"><small>${wrong?X('Slip used · Try again','Đã dùng cuống · Thử lại'):retry?X('Slip · One retry','Có cuống · Được thử lại'):X('One attempt','Chỉ một lượt')}</small>
 <p>${X('Match district, room and last four digits. A wrong route destroys the letter.','Ghép khu, phòng và 4 số cuối. Sai tuyến sẽ hủy thư.')}</p>
 <nav>${routes41(u).map((s,i)=>btn('sort41',s,'',`data-id="${u.id}" data-index="${i}"`)).join('')}</nav></article></div>`,
 btn('closeModal',X('Back to chamber','Về buồng')),'letter41',true);
}
function sort41(id,i){
 const u=mailSubject41();if(!u||modalType!=='letter41'||u.id!==id||![0,1,2,3].includes(i))return;
 const d=letter41(u),r=recordOf(id),route=routes41(u)[i];
 if(route!==[u.district,d.room,d.code].join('  /  ')){
  play38('v8-relay',.7,.7);
  if(r.seal41&&!r.retry41){r.retry41=true;save();return route41(true)}
  return send41('lost',id);
 }
 modal(X('Choose what leaves Nexus','Chọn điều được ra khỏi Nexus'),`<div class="spread41">${mailArt41(u)}
 <article><small>${u.name} / ${d.to}</small><h3>${X('One envelope','Một phong bì')}</h3>
 <p>${X('Send their words. They hear the chute and gain 6 agency for the remaining tests.','Gửi lời nhắn. Họ nghe tiếng ống thư và được cộng 6 điểm tự chủ cho các bài còn lại.')}</p>
 <p>${X('Or enclose their file as testimony. Every three files preserve one extra archive record.','Hoặc gửi hồ sơ làm chứng. Cứ ba hồ sơ sẽ thêm một bản lưu trữ.')}</p></article></div>`,
 btn('note41',X('Their words','Lời nhắn'),'primary',`data-id="${id}"`)+btn('proof41',X('Testimony','Bằng chứng'),'danger',`data-id="${id}"`),'send41',true);
}
function send41(kind,id){
 const u=mailSubject41();if(!u||u.id!==id||modalType!==(kind==='lost'?'letter41':'send41'))return;
 const g=S.current,c=g.candidates[g.selected],ok=kind!=='lost';
 const history=S.mail41??=[];
 const entry={id,kind,day:day().day,lineage:g.lineage,protocol:protocol().id};
 history.push(entry);g.mail41=entry;
 const count=history.filter(v=>v.kind==='proof').length;
 if(kind==='proof'&&count%3===0)S.archive++;
 const line=kind==='note'?['Letter sent · Agency +6','Đã gửi thư · Tự chủ +6']:ok?[count%3?'Testimony '+count%3+'/3':'Archive +1',count%3?'Bằng chứng '+count%3+'/3':'Lưu trữ +1']:['Letter destroyed','Thư bị hủy'];
 addJournal(u.name+' / '+line[0],u.name+' / '+line[1],'decision');
 save();dismiss();manualPause=false;
 replyMotion={c,start:time,gain:ok?1:0,recall:true};attention.set(c,time);
 play38('tube41',.84,ok?1:.76);reply38(c,ok);
 render();toast(u.name+' · '+X(...line));
}
function night41(g){
 const e=g.mail41,u=subject(e.id),d=letter41(u),kept=e.id===g.winner,failed=e.kind==='lost';
 const receipt=S.mail41?.find(v=>v.day===e.day&&v.id===e.id);if(receipt)receipt.outcome=kept?'kept':'lost';
 const a=g.candidates.find(c=>c.id===e.id);
 const outcome=a.disabled?X('Lost in testing','Mất khi kiểm định'):kept?X('Retained','Được giữ lại'):X('Transferred','Đã bị chuyển đi');
 const key=e.kind==='proof';
 const text=failed?X('The chute spits out a curl of grey ash. Nobody outside learns the name.','Ống thư nhả một dải tro xám. Ngoài kia không ai biết tên người gửi.'):key?X('A carbon copy comes back. Someone has underlined the name twice.','Một bản giấy than trở về. Ai đó đã gạch dưới tên người gửi hai lần.'):kept?d.kept:d.lost;
 modal(X('After lights out','Sau giờ tắt đèn'),`<div class="spread41 ${failed?'ash41':''}">${mailArt41(u)}<article>
 <small>${u.name} · ${outcome}</small><h3>${failed?X('Undelivered','Không đến nơi'):key?X('The witness','Người làm chứng'):d.to}</h3>
 <blockquote>“${E(P(u.wish))}”</blockquote><p>${text}</p></article></div>`,btn('receipt41',X('Shift report →','Báo cáo ca →'),'primary'),'night41',true);
 play38('letter41',.68,1,'music');
}

function transfer40(u){
 const n=permit(u).n,seal=u.review.tests.identity[2],ext=String(110+((u.batch+1)*73+n*17)%780);
 const move=seal>0||n%4===1;
 const dest=move?u.district[0]+'-'+String(parseInt(u.district.slice(2),10)+1+n%6).padStart(2,'0'):u.district;
 return {ext,move,dest,forged:!!seal};
}
function registry40(dial){
 if(S.phase!=='screen'||S.clearance||!papersOpen)return;
 const u=currentSubject(),r=humanRecord(u),a=r.assessments.identity,t=transfer40(u);
 if(r.activeTest!=='identity'||r.decision)return;
 const right=dial===t.ext;
 if(right&&!a.registry){
  a.registry=true;
  if(deposition43(u).priority===2&&pick43?.id===u.id&&pick43.asked&&pick43.sel[0]===2)a.checked43=true;
  addJournal(u.id+' / '+t.ext+' · '+(t.forged?'Seal refused':'District confirmed'),u.id+' / '+t.ext+' · '+(t.forged?'Dấu bị từ chối':'Đã xác nhận khu'));
  save();render();
 }
 manualPause=true;
 const lines=[t.ext,String(+t.ext+10),String(+t.ext-10)];
 const offset=(permit(u).n+u.stats.memory)%3;
 const nums=lines.slice(offset).concat(lines.slice(0,offset));
 const reply=t.forged?X('Unissued seal. No transfer on file. Flag the seal.','Dấu chưa được cấp. Không có lệnh chuyển khu. Đánh dấu sai ở con dấu.'):
  t.move?X('Relocation to '+t.dest+' approved. Check the other fields.','Đã duyệt chuyển sang '+t.dest+'. So tiếp các mục khác.'):X('Address unchanged. Check the other fields.','Địa chỉ không đổi. So tiếp các mục khác.');
 modal(X('District exchange','Tổng đài khu'),`<section class="registry40">
 <header>${portraitThumb(u)}<div><b>${E(u.name)} · ${u.id}</b><span>${u.district} → ${t.dest}</span><strong>${X('Archive extension','Máy lẻ hồ sơ')}  ${t.ext}</strong></div></header>
 <p role="status">${a.registry?reply:dial?X('Wrong line. Dial the archive extension.','Sai đường dây. Gọi đúng máy lẻ ghi trên hồ sơ.'):X('Call the original district. A new address may be legal.','Gọi về khu cũ. Đổi địa chỉ có thể hợp lệ.')}</p>
 ${a.registry?'':`<nav>${nums.map(v=>btn('dial40',v,'',`data-line="${v}"`)).join('')}</nav>`}
 </section>`,a.registry&&t.forged&&!a.signed?btn('flagSeal40',X('Cite seal','Ghi lỗi dấu'),'danger'):btn('closeModal',X('Back to file','Về hồ sơ'),'primary'),'registry40');
}
// A record is compared with its counterfoil. The only lawful address change
// is the one read back by the original district. Keep the same proof on reload.
function deposition43(u){
 const t=transfer40(u),n=permit(u).n,bad=u.review.tests.identity[1]>0;
 const gate=String(10+(n*23+u.batch*9)%85);
 const labels=[X('Gate','Cổng'),X('Wrist ID','Mã vòng tay'),X('District','Khu'),X('Worker','Cư dân')];
 const original=[gate,u.reference,u.district,u.name];
 const presented=[t.forged?String(+gate+1):gate,wristCode(u,bad),t.dest,u.name];
 const priority=bad?1:t.forged?0:t.move?2:-1;
 return {labels,original,presented,priority,t};
}
let pick43=null;
function docket43(notice=''){
 if(S.phase!=='screen'||!papersOpen||S.clearance)return;
 const u=currentSubject(),r=humanRecord(u),a=r.assessments.identity;
 if(r.decision||r.activeTest!=='identity')return;
 const {labels,original,presented,priority,t}=deposition43(u);
 const chosen=pick43?.id===u.id?pick43.sel:[-1,-1];
 const hit=chosen[0]===chosen[1]&&chosen[0]>=0;
 const i=chosen[0],match=hit&&original[i]===presented[i],both=chosen.every(k=>k!==-1);
 const missing=both&&!hit,interrogate=hit&&!match;
 const reply=pick43?.id===u.id&&pick43.asked;
 const said=i===1?X('They exchanged my band at the gate. Check the original digits.','Họ đổi vòng ở cổng. Hãy xem lại số gốc.'):i===0?X('They copied my stamp. I never went through that gate.','Họ chép dấu của tôi. Tôi chưa từng qua cổng đó.'):t.forged?X('I was told to ignore the gate number.','Họ dặn tôi đừng nhìn số cổng.'):X('I was moved last night. Call my old district.','Họ chuyển tôi đêm qua. Anh gọi khu cũ đi.');
 const person=reply?said:P(u.wish);
 const info=notice||(a.checked43?X('Filed. Check the four identity exhibits.','Đã lưu. Kiểm tra bốn mục nhận dạng.'):reply?(i===2?X('Verify a transfer by phone.','Gọi tổng đài xác nhận chuyển khu.'):X('Wrong gate invalidates the seal. A wrong digit invalidates the band.','Sai cổng thì loại dấu. Sai một số thì loại vòng.')):missing?X('Choose the same field on both sheets.','Chọn cùng một mục trên hai tờ.'):match?X('These match. Check the rest.','Mục này khớp. So tiếp các mục khác.'):interrogate?X('Discrepancy. Ask the resident.','Có khác biệt. Hỏi người đến duyệt.'):X('Tap the conflicting field on each slip. If all four match, file a match.','Chạm mục khác nhau trên cả hai tờ. Nếu cả bốn khớp, bấm Trùng khớp.'));
 const slip=(list,k)=>'<article><header>'+(k?E(permit(u).label):X('Nexus · Roll call','Nexus · Sổ điểm danh'))+'</header>'+list.map((v,j)=>markupButton('pin43','<small>'+labels[j]+'</small><strong>'+E(v)+'</strong>',chosen[k]===j?'flag43':'','data-index="'+j+'" data-side="'+k+'" aria-pressed="'+(chosen[k]===j)+'"',a.checked43)).join('')+'</article>';
 const [wk,ix]=witness39(u);
 const still=key=>still39([wk.replace('witness',key),ix]);
 const face=reply?(prefs.reduced?'<div class="testimony43"><div>'+still('reply43_')+'</div></div>':'<div class="testimony43">'+still('anticipate')+still('witness')+still('reply43_')+'</div>'):portraitThumb(u);
 const actions=a.checked43?btn('closeModal',X('Back to ID','Về nhận dạng'),'primary'):reply?(i===2?btn('phone43',X('Call archive','Gọi tổng đài'),'primary'):btn('file43',i===1?X('Flag band','Loại vòng'):X('Flag seal','Loại dấu'),'danger')):interrogate?btn('ask43',X('Question','Chất vấn'),'primary'):btn('same43',X('All match','Trùng khớp'),'primary');
 modal(X('Gate check','Đối chiếu tại cổng')+' · '+u.id,
 '<section class="docket43"><aside>'+face+'<strong>'+E(u.name)+'</strong><q>'+E(person)+'</q></aside>'+slip(original,0)+slip(presented,1)+'<div role="status">'+E(info)+'</div></section>',
 (a.checked43?'':btn('closeModal',X('Back','Quay lại')))+actions,'gate43',true);
}
function check43(action,el){
 if(S.phase!=='screen'||!papersOpen||S.clearance)return;
 const u=currentSubject(),r=humanRecord(u),a=r.assessments.identity;
 if(r.activeTest!=='identity'||r.decision||a.signed)return;
 if(action==='docket43'){pick43={id:u.id,sel:[-1,-1]};docket43();return}
 if(modalType!=='gate43'||pick43?.id!==u.id||a.checked43)return;
 const {original,presented,t,priority}=deposition43(u);
 if(action==='pin43'){
  pick43.sel[+el.dataset.side]=+el.dataset.index;pick43.asked=false;docket43();return;
 }
 const [i,j]=pick43.sel;
 const disputed=i===j&&i>=0&&original[i]!==presented[i];
 if(action==='same43'&&priority!==-1){docket43(X('A detail differs. Compare gate, band and district again.','Còn điểm lệch. So lại cổng, vòng tay và khu.'));return}
 if(!disputed&&action!=='same43')return;
 if(action==='ask43'){pick43.asked=true;docket43();play38('answer',.65,.85+u.stats.memory%15*.02);return}
 if(action==='phone43'&&pick43.asked&&i===2){
  if(!a.registry){closeModal();registry40();return}
  if(priority!==2){docket43(X('The phone log only covers the district. Check the other fields.','Tổng đài chỉ xác minh khu. Kiểm tra các mục còn lại.'));return}
 }else if(action==='file43'&&pick43.asked&&(i===0||i===1)){
  const row=i===1?1:2;
  a.marks[row]=0;r.finding={row,label:humanEvidence(u,'identity')[row].label};
 }else if(action!=='same43')return;
 a.checked43=true;
 save();closeModal();render();play38('v8-stamp',.8);
}

function deskIdentity40(u,a,r){
 const t=transfer40(u),ev=humanEvidence(u,'identity'),locked=!!r.decision;
 const tile=(i,ref)=>{
  const grade=ref?0:ev[i].grade,mark=a.marks[i];
  return `<button class="exhibit40 ex${i} ${ref?'referencePaper':'residentPaper'}" data-action="expandEvidence" data-index="${i}"
   aria-label="${E(ev[i].label)} · ${ref?X('Archive','Kho'):E(u.name)}">
   <small>${['01','02','03','04'][i]} / ${[X('Face','Chân dung'),X('Band','Vòng tay'),X('Seal','Con dấu'),X('Print','Vân tay')][i]}</small>
   <div class="print40">${identityArt(i,grade,u,ref)}${i===1?receipt(u,i,grade,ref):''}</div>
   ${!ref&&mark!=null?`<i class="${mark?'ok':'bad'}">${mark?'✓':'×'}</i>`:''}</button>`;
 };
 const doc=ref=>`<article class="card40 ${ref?'file40':'pass40'}" data-form="${permit(u).tone}">
  <header><b>${ref?X('NEXUS · ARCHIVE','NEXUS · HỒ SƠ GỐC'):E(permit(u).label)}</b><span>${u.id}</span></header>
  <div class="exhibits40">${tile(0,ref)}
  <section class="bio40"><b>${E(u.name)} · ${u.age}</b><span>${E(P(u.job))}</span>
  <strong>${X('District','Khu')} ${ref?u.district:t.dest}</strong>
  <span>${ref?X('Ext. ','Máy lẻ ')+t.ext:t.move?X('Transfer','Chuyển khu'):X('Resident','Thường trú')}</span></section>
  ${tile(1,ref)}${tile(2,ref)}${tile(3,ref)}</div></article>`;
 const need=t.move&&!a.registry&&!a.signed;
 const ready=a.marks.every(v=>v!=null),conflict=a.marks.includes(0);
 const help=a.signed?X('Signed','Đã ký'):need?X('Districts differ. Call the archive.','Khác khu. Gọi tổng đài xác minh.'):conflict?X('Check the discrepancy or report.','Kiểm tra lỗi hoặc báo loại.'):X('Open a field to compare and mark.','Chạm từng mục để soi và đánh dấu.');
 return `<section class="strictCheck docs40"><div class="directive40"><b>${!a.checked43&&!a.signed?X('Compare the gate slips first.','So phiếu cổng trước.'):help}</b>${btn('docket43',a.checked43?'✓ '+X('Gate','Cổng'):X('Gate check','So phiếu'),a.checked43?'':'primary','',locked||a.signed)}${btn('openMail41',r.seal41?X('✓ Slip','✓ Đã giữ'):X('Letter','Thư lậu'),'slip41','',locked)}
 ${btn('registry40',a.registry?X('Call log','Nội dung gọi'):X('Call archive','Gọi tổng đài'),need?'primary':'','',locked)}</div>
 <div class="twins40">${doc(true)}${doc(false)}</div>
 <footer><strong>${a.marks.filter(v=>v!=null).length}/4 · ${sumMarks(a.marks)??'—'}/100</strong>
 ${!ready&&!locked?btn('confirmRest',a.marks[0]==null?X('Inspect face','Soi chân dung'):X('Rest match','Còn lại khớp'),'matchRest'):''}
 ${conflict?btn('reportReject',X('Report','Báo loại'),'danger','',locked):''}${btn('signHumanTest',a.signed?X('Signed','Đã ký'):X('Sign ID','Ký nhận dạng'),'primary','',!ready||locked||a.signed)}
 ${a.signed?btn('nextHumanTest',X('Next test →','Phần tiếp →'),'primary','',locked||TESTS.every(k=>r.assessments[k].signed)):''}</footer></section>`;
}

function comparisonBoard(u,type,a,r){
 if(type==='identity')return deskIdentity40(u,a,r);
 const locked=!!r.decision,score=sumMarks(a.marks),failed=TESTS.some(k=>r.assessments[k].signed&&r.assessments[k].total<sectionPass(k)),next=TESTS.some(k=>!r.assessments[k].signed);
 const optic=type==='retina',exact=type==='identity',legend=exact?[X('Match','Khớp'),X('Mismatch','Sai')]:[X('Full','Đạt'),X('Minor','Lệch nhẹ'),X('Major','Lệch lớn'),X('Critical','Rất kém')];
 return `<section class="inspection ${exact?'strictCheck':'clinicalSheet'}">
 <header class="gridHead"><b>${T(type)}</b><span>${optic?X('Instrument','Dụng cụ'):exact?X('Archive','Mẫu lưu'):X('Reference','Mẫu chuẩn')}</span><span>${E(u.name)} · ${u.id}</span><div>${legend.map(l=>`<span>${l}</span>`).join('')}</div></header>
 ${humanEvidence(u,type).map((e,i)=>{
 if(optic)return opticalRow(u,i,a,e,locked);
 const cell=ref=>`<button class="evidenceZoom ${ref?'referencePaper':'residentPaper'}" data-action="expandEvidence" data-index="${i}" aria-label="${E(e.label)} · ${X('Enlarge','Phóng to')}">${comparisonArt(type,i,ref?0:e.grade,u,ref)}${type==='identity'?receipt(u,i,ref?0:e.grade,ref):''}</button>`;
 return `<div class="markRow ${a.checked===i?'verifiedRow':''}"><span>${exact&&r.finding?.row===i?'◉ ':''}${a.checked===i?'✓ ':''}${i+1} · ${E(e.label)}</span>${cell(true)}${cell(false)}${exact?identityButtons(i,a.marks[i],e.label,locked):gradeButtons('humanMark',i,a.marks,e.label,locked,RULES.types[type].criteria[i].levels.map(v=>P(v)))}</div>`;
 }).join('')}
 <footer>${score===null&&!locked&&!optic?btn('confirmRest',exact?X('Rest match','Còn lại khớp'):X('Rest match · 25','Còn lại khớp · 25'),'matchRest'):''}<span>${failed?X('Failed · Report','Không đạt · Báo loại'):!next?X('4 passed · Admit','Đạt cả 4 · Nhận'):a.signed?X('Section signed','Đã ký phần này'):exact?X('Exact match required','Phải khớp tuyệt đối'):optic?X('Use each instrument first','Bấm từng dụng cụ để đo'):X('Tap to replay','Bấm hình để xem lại')}</span><strong class="${a.signed?(a.total>=sectionPass(type)?'passStamp':'failStamp'):''}">${score??'—'} / 100</strong>${btn('signHumanTest',a.signed?X('Signed','Đã ký'):X('Sign test','Ký điểm'),'primary','',a.signed||score===null||locked)}
 ${!locked&&exact&&!a.signed&&a.marks.includes(0)?btn('reportReject',X('REPORT','BÁO LOẠI'),'danger filingSeal'):!locked&&a.signed&&(failed||!next)?btn('reportReject',X('REPORT','BÁO LOẠI'),'danger filingSeal')+btn('markFit',X('ADMIT','NHẬN'),'primary filingSeal') : a.signed&&next?btn('nextHumanTest',X('Next test →','Phần tiếp →'),'blue'):btn('lowerPapers',X('Back to desk','Về bàn'))}</footer></section>`;
}

function renderScreen(){
 const u=currentSubject();
 $('#scenePlate').textContent=T('screen');
 $('#sceneStatus').textContent=admitted().length+' / '+batch().quota;
 $('#subjectCaption').innerHTML=`<b>${E(u.name)} · ${u.age} · ${T(u.sex==='F'?'female':'male')}</b>${E(P(u.wish))}`;
 for(const id of ['specimenButtons','dossierContent','actionContent','ledgerContent'])$('#'+id).replaceChildren();
}
function inspect(type){if(!TESTS.includes(type))return;const u=currentSubject(),r=humanRecord(u);if(r.status==='reported')return;r.activeTest=type;if(!r.checks.includes(type))r.checks.push(type);actorEmotion=type==='identity'?1:type==='scan'?2:0;actorGesture=time+2;save();render();}
function moveSubject(index){S.cursor=clamp(index,0,daySubjects().length-1);humanRecord(currentSubject()).visited=true;actorGesture=time+1.2;actorEmotion=0;save();render();}
function resetMismatch(){
 if($('#toast').dataset.flag==='1'){$('#toast').hidden=true;delete $('#toast').dataset.flag;}
}
function flagMismatch(i,detail){
 const row=$$('.inspection .markRow')[i]||$('.pass40 .ex'+i);row?.classList.add('recheckRow');row?.focus({preventScroll:true});
 toast(X('Recheck row '+(i+1)+' · ','Kiểm lại mục '+(i+1)+' · ')+detail);$('#toast').dataset.flag='1';
}
function signHumanTest(){const u=currentSubject(),r=humanRecord(u),k=r.activeTest,a=r.assessments[k],ev=humanEvidence(u,k);if(a.signed||r.status==='reported'||r.decision)return;if(k==='retina'&&[0,1,2,3].some(i=>!visionReady(a,i)))return;if(k==='identity'&&!a.checked43&&a.marks.every((v,i)=>v===ev[i].mark)){check43('docket43');return}if(k==='identity'&&transfer40(u).move&&!a.registry){registry40();return}const missing=a.marks.findIndex(v=>!Number.isFinite(v));if(missing>=0){toast(X(`Enter a mark for row ${missing+1}.`,`Chưa chấm mục ${missing+1}.`));return;}const wrong=a.marks.findIndex((v,i)=>v!==ev[i].mark);if(k==='identity'&&wrong>=0){flagMismatch(wrong,ev[wrong].label);return;}if(wrong>=0&&day().day>1){flagMismatch(wrong,ev[wrong].label);return;}if(wrong>=0){flagMismatch(wrong,ev[wrong].text);return;}a.total=sumMarks(a.marks);a.signed=true;actorEmotion=a.total>=sectionPass(k)?5:2;actorGesture=time+2.2;save();render();}
function finishScreen(){
 if(S.phase!=='screen'||waiting().length||S.clearance&&S.clearance.stage!=='done')return;
 if(day().part<day().parts-1){finishIntakeShift();return;}
 const fit=admitted();
 if(fit.length<batch().quota){modal(X('Quota unavailable','Chưa đủ chỉ tiêu'),`<p>${fit.length}/${batch().quota}. ${X('There are not enough admitted residents. This intake cannot satisfy the order. Restart the intake from a backup if you reported eligible residents.','Không đủ người đạt để hoàn thành đơn hàng. Có thể tải bản dự phòng nếu đã báo loại người đủ chuẩn.')}</p>`,btn('closeModal',T('close'))+btn('restartIntake',X('Replay this intake','Chơi lại đợt tuyển này'),'primary'),'quota');return;}
 modal(T('finishIntake'),`<p>${X('Admissions recorded. The facility will assign the groups by lottery.','Đã ghi nhận đủ hồ sơ. Hệ thống sẽ bốc thăm phân nhóm.')}</p><p id="quotaCounter">${batch().quota}/${batch().quota}</p><div class="rosterGrid">${fit.slice(0,batch().quota).map(u=>`<span>${E(u.name)}</span>`).join('')}</div>`,btn('closeModal',T('cancel'))+btn('confirmIntake',T('confirm'),'primary'),'intake',true);
}
function openRoster(){const list=daySubjects(),pages=Math.ceil(list.length/8);rosterPage=clamp(rosterPage,0,pages-1);modal(X('Resident register','Sổ cư dân'),`<p>${X('All four tests must reach 90. Click a name to return to that record.','Cả bốn phần phải từ 90. Bấm tên để mở hồ sơ đó.')}</p><div class="pagedRoster">${list.slice(rosterPage*8,rosterPage*8+8).map((u,i)=>{const r=humanRecord(u);return btn('rosterSelect',`${u.name} · ${TESTS.map(k=>r.assessments[k].signed?r.assessments[k].total:'—').join(' / ')} · ${T(r.status==='fit'?'suitable':r.status==='reported'?'reported':'pending')}`,'',`data-index="${rosterPage*8+i}"`);}).join('')}</div>`,btn('rosterPrev','←','','',rosterPage===0)+`<span>${rosterPage+1}/${pages}</span>`+btn('rosterNext','→','','',rosterPage===pages-1)+btn('closeModal',T('close')),'roster',true);}
function scoringHelp(){if(mode!=='game'||!S||S.phase==='screen')rules46();else auditHelp46();}
function help(){scoringHelp();}
const SPEC_LABELS={route:[['Destination match','Đúng đích'],['Route completion','Hoàn tất tuyến'],['Course correction','Đổi tuyến'],['Return / support','Trở về / hỗ trợ']],sequence:[['Contact order','Thứ tự tiếp xúc'],['Targets reached','Mốc đã chạm'],['Controlled movement','Kiểm soát vận động'],['Task completion','Hoàn thành việc']],signal:[['Signal accuracy','Tín hiệu chính xác'],['Response coverage','Đủ phản hồi'],['Rhythm stability','Nhịp ổn định'],['Recovery','Hồi phục']],resource:[['Input selection','Chọn đầu vào'],['Material accounted','Vật liệu đã xử lý'],['Stable processing','Xử lý ổn định'],['Limit recognition','Nhận biết giới hạn']],judgment:[['Understands conflict','Hiểu mâu thuẫn'],['Uses new evidence','Dùng bằng chứng mới'],['Consistent decision','Quyết định nhất quán'],['Autonomous response','Phản hồi tự chủ']],social:[['Recognizes request','Nhận biết yêu cầu'],['Appropriate contact','Tiếp xúc phù hợp'],['Respects refusal','Tôn trọng từ chối'],['Maintains own needs','Giữ nhu cầu bản thân']],memory:[['Recognizes source','Nhận biết nguồn'],['Retrieval completeness','Truy xuất đầy đủ'],['Distinguishes control','Phân biệt đối chứng'],['Preserves context','Giữ bối cảnh']],recovery:[['Returns to baseline','Về trạng thái nền'],['Mobility restored','Vận động trở lại'],['Stable recovery','Phục hồi ổn định'],['Support declared','Nêu nhu cầu hỗ trợ']],endurance:[['Required function','Chức năng yêu cầu'],['Observation coverage','Đủ khung quan sát'],['Condition stability','Tình trạng ổn định'],['Recovery needs','Nhu cầu phục hồi']]};
function specLabels(p){return(SPEC_LABELS[p.family]||SPEC_LABELS.signal).map(a=>X(...a));}
// Instrument calibration and motor demands for each protocol family.
const INSTRUMENTS={
 route:     ['precision','adaptation','agency',     'Gate locks','Chốt đúng cửa','Restarts','Lần đi lại'],
 sequence:  ['memory','precision','stability',      'Correct contacts','Chạm đúng','Interruptions','Lần ngắt nhịp'],
 signal:    ['precision','memory','stability',      'Clean signals','Tín hiệu rõ','Dropped beats','Nhịp bỏ lỡ'],
 resource:  ['precision','adaptation','stability',  'Valid inputs','Mẫu đúng','Blockages','Lần tắc nghẽn'],
 judgment:  ['agency','memory','precision',         'Conflicts found','Mâu thuẫn đã tìm','Reversals','Lần đổi ý'],
 social:    ['empathy','agency','stability',        'Requests heard','Yêu cầu đã nghe','Missed stops','Bỏ qua lệnh dừng'],
 memory:    ['memory','precision','agency',         'Source matches','Nguồn đúng','False matches','Nhận nhầm'],
 recovery:  ['stability','adaptation','agency',     'Baseline pulse','Nhịp về chuẩn','Relapses','Lần tái phát'],
 endurance: ['stability','precision','adaptation', 'Steady cycles','Chu kỳ ổn định','Dropouts','Lần gián đoạn']
};
function instrument(p){
 const labels=specLabels(p);
 labels[0]=P(p.panel.units[0]);labels[2]=P(p.panel.units[1]);
 labels[1]=X('Cycles completed','Chu kỳ xong');
 const levels=[['8/8','6–7','1–5','0'],['4/4',X('Late','Chậm'),'1–3','0'],['0','1','2–3','≥4'],[X('Self','Tự chủ'),X('Rest','Nghỉ'),X('Help','Hỗ trợ'),'—']];
 return {labels,levels};
}
function measurements(r,p){
 const grades=specGrades(r),v=r.readings||[[8,7,4,0],[4,4,2,0],[0,1,3,4]].map((a,i)=>a[grades[i]]);
 return [v[0]+'/8',v[1]+'/4'+(grades[1]===1?X(' late',' chậm'):''),String(v[2]),instrument(p).levels[3][grades[3]]];
}
function modelResult(c,p){
 const r=baseResponse(c,p),u=subject(c.id),stats=u.stats,axes=INSTRUMENTS[p.family],g=S.current;
 const link=g.module?.link,recall=g.module?.recall39;
 const strain=(100-c.health)*.14,comfort=(g.mail41?.kind==='note'&&g.mail41.id===c.id?6:0)+(S.records[c.id]?.itemAttempt==='returned'?3:0)+(link?.id===c.id?link.gain:0);
 // Use individual traits and strain. Neither seat nor day selects a winner.
 const signals=[...axes.slice(0,3),'agency'].map((axis,i)=>{
  const focus={echo:'memory',beat:'stability',cut:'precision',bridge:'adaptation',fault:'precision',reverse:'memory'}[p.panel.mode];
  const ability=.42*r.quality+.34*stats[axis]+.14*stats[i===3?'stability':p.axis]+.10*stats[focus];
  return clamp(ability-strain+(recall?.id===c.id?recall.gain:0)+(i===3?comfort:0)-i*c.fatigue*.025);
 });
 const [a,b,d,f]=signals;
 const valid=a>=73?8:a>=57?6+Number(a>=65):a<34?0:clamp(Math.floor((a-29)/5),1,5);
 const windows=b>=56?4:b<34?0:clamp(Math.floor((b-28)/7),1,3);
 const faults=d>=72?0:d>=57?1:d>=47?2:d>=35?3:4;
 const grades=[valid===8?0:valid>=6?1:valid?2:3,windows===4?(b>=71?0:1):windows?2:3,faults>=4?3:Math.min(faults,2),f>=70?0:f>=56?1:f>=34?2:3];
 r.readings=[valid,windows,faults];r.marks=grades.map(i=>RULES.marks[i]);
 r.quality=Math.round(signals.reduce((sum,n)=>sum+n,0)/4);
 r.recommended=sumMarks(r.marks);r.uncertainty=g.calibrated?2:12;return r;
}
function specGrades(r){return r.marks.map(v=>RULES.marks.indexOf(v));}
function renderTrial(){const g=S.current,p=protocol(),m=g.module,c=g.candidates[g.selected],u=subject(c.id);if(m.results.some(v=>!Array.isArray(v.marks))){m.results=g.candidates.map(v=>modelResult(v,p));m.records={};m.scores={};m.marks={};m.scoreScale=100;S.evidence=S.evidence.filter(e=>!(e.day===day().day&&e.protocol===p.id));save();}m.marks??={};const marks=m.marks[c.id]??=[null,null,null,null];const r=m.results[g.selected]||{marks:[25,25,25,25],quality:100};$('#desk').dataset.mode='comparison';$('#workspace').dataset.phase='trial';$('#diagnosticOverlay').hidden=true;panels([X('TODAY’S PROTOCOL','BÀI KIỂM ĐỊNH HÔM NAY'),X('TARGET AND CAPTURE','MẪU VÀ BẢN GHI'),X('MARK EACH CANDIDATE','CHẤM TỪNG CÁ THỂ')],[`${g.protocolIndex+1}/${trialIds(g).length}`,p.id,`${Object.keys(m.records).length}/${g.candidates.filter(v=>!v.disabled).length}`]);$('#scenePlate').textContent=lineage(g.lineage).name+' / '+p.id;$('#sceneStatus').textContent=T(m.status==='running'?'run':m.status==='review'?'review':'ready');$('#subjectCaption').innerHTML=`<b>${g.lineage}-${g.selected+1} · ${E(u.name)}</b>${specimenDead(c)?X('No pulse','Mất mạch'):E(chamberProfile(c).detail)}`;$('#specimenButtons').innerHTML=g.candidates.map((c,i)=>btn('selectCandidate',`${g.lineage}-${i+1} ${c.disabled?'†':m.records[c.id]?'✓':''}`,g.selected===i?'selected':'',`data-index="${i}"`)).join('');
 if(m.status==='running'&&m.circuit?.version===43)meter43(m);
 if(m.status==='running'&&m.circuit?.mode==='lens'){
  const s=m.circuit;
  $$('#specimenButtons button').forEach((el,i)=>{
   const f=s.faces[i];
   el.insertAdjacentHTML('beforeend','<span hidden class="trace42" style="--sgn:'+(f?.side||1)+'">'+(f?glyph42(f.type):'')+'</span>');
   if(f)el.setAttribute('aria-label',g.lineage+'-'+(i+1)+' · '+X(...samples42[f.type]));
  });
  develop42(g,m);
 }
 if(m.status!=='review')fieldNotes(g,p,m,c,r);
 else trialSheet(g,p,m,c,r,marks);
}

function witnessCard(c){
 const u=subject(c.id),itemState=S.records[c.id]?.itemAttempt;
 return `<section class="witness35"><header>${X('INTAKE RECORD','HỒ SƠ TIẾP NHẬN')} · ${u.id}</header>
 <div class="intakePhoto">${portraitThumb(u)}</div><div><b>${E(u.name)} · ${u.age}</b><span>${E(P(u.job))}</span></div>
 <q>${E(P(u.wish))}</q><div class="objectNote">${propertyIcon(u)}${E(P(u.object))} · ${itemState==='returned'?X('Returned','Đã trả'):itemState==='lost'?X('Missing','Thất lạc'):X('In storage','Lưu kho')}</div></section>`;
}
function fieldNotes(g,p,m,c,r){
 const running=m.status==='running',u=subject(c.id);
 const {labels,levels}=instrument(p);
 $('#dossierLabel').textContent=p.id+' · '+lineage(g.lineage).name;
 $('#dossierContent').innerHTML=`<h2>${E(P(p.title))}</h2><p class="objectiveNote">${E(P(p.objective))}</p><p>${E(brief40(p))}</p><div class="witness">${p.duration} ${X('seconds in real time','giây thực')} · ${Math.round(p.worldSeconds/60)} ${X('simulated min','phút mô phỏng')}<br>≥ 90 / 100</div><p class="criticalNote">${p.critical?X('Release costs one incident. Three end your shift permanently.','Mở cứu tính một vi phạm. Ba lần sẽ bị thay thế.'):X('Score surviving candidates only.','Chỉ chấm cá thể còn sống.')}</p>${witnessCard(c)}`;
 const cards=g.candidates.map((v,i)=>markupButton('selectCandidate',`${specimenTank(v,i)}<b>${g.lineage}-${i+1} · ${E(subject(v.id).name)}</b><span>${v.disabled?X('Lost','Đã mất'):E(P(subject(v.id).trait))}</span>${v.disabled?'':vitalPair(v)}`,i===g.selected?'selected':'',`data-index="${i}"`)).join('');
 $('#actionContent').innerHTML=`<section class="trialSheet plan">
 <div class="trialPeople">${cards}</div>
 <div class="trialVoice"><b>${E(u.name)}</b> · ${c.disabled?X('No response','Không phản ứng'):E(chamberProfile(c).detail)}</div>
 ${running?`<div class="liveClock" id="clockValue">${formatTrialTime(m.elapsed/p.duration*p.worldSeconds)}</div><div class="progressTrack"><div class="progressFill" id="trialProgress" style="width:${100*m.elapsed/p.duration}%"></div></div><p id="liveObservation">${c.disabled?X('No pulse','Mất mạch'):E(observation(r,p,u))}</p>`:`<div class="targets">${labels.map((label,i)=>`<div><b>${E(label)}</b><span>${levels[i][0]}</span></div>`).join('')}</div>`}
 <footer>${running?btn('pauseTrial',manualPause?T('resume'):T('pause'))+(p.critical?btn('requestEmergency',X('Release chamber','Mở cứu'),'danger'):'')+btn('lowerPapers',X('Observe','Quan sát'),'primary'):btn('startProtocol',X('Begin trial','Bắt đầu bài'),'primary')}</footer>
 </section>`;
 $('#ledgerContent').replaceChildren();
 guide(running?'2/3':'1/3',running?X('Observe the survivors.','Quan sát các cá thể còn sống.'):X('Read the four targets and start.','Xem bốn mục tiêu rồi bắt đầu.'));
}

// Playback is a view of the recorded trial, never a second simulation.
let reviewTrack=null;
function reviewPlayback(g){
 if(!reviewTrack)return;
 const {module:m,id,end}=reviewTrack;
 if(!papersOpen||g.module!==m||m.status!=='review'||g.candidates[g.selected]?.id!==id||time>=end){
  visualReplays.delete(id);reviewTrack=null;
  const section=$('.trialSheet.inspection');
  section?.querySelectorAll('.tracing').forEach(n=>n.classList.remove('tracing'));
  section?.style.removeProperty('--seek');return;
 }
 // Only move the visual clock. Never re-run risk, scoring or fatigue logic.
 const elapsed=reviewTrack.offset+(time-reviewTrack.start)*reviewTrack.speed;
 reviewTrack.elapsed=elapsed;visualReplays.set(id,time-elapsed);
 const t=clamp(elapsed/m.duration,0,1),index=Math.min(3,Math.floor(t*4));
 const section=$('.trialSheet.inspection');
 if(section){
  const node=section.children[index+1];
  if(!node?.classList.contains('tracing')){
   section.querySelector('.tracing')?.classList.remove('tracing');node?.classList.add('tracing');
  }
  section.style.setProperty('--seek',(t*4-index)*100+'%');
 }
 return index;
}
function inspectBeat(index){
 if(S.phase!=='trial'||!papersOpen)return;
 const g=S.current,m=g.module,c=g.candidates[g.selected];
 if(m.status!=='review'||c.disabled)return;
 if(reviewTrack)visualReplays.delete(reviewTrack.id);
 const all=index===4,offset=all?0:index*m.duration/4,speed=all?1:.5;
 reviewTrack={module:m,id:c.id,start:time,offset,speed,elapsed:offset,end:time+m.duration/(all?1:4)/speed};
 visualReplays.set(c.id,time-offset);sound.play('v8-switch');
}
function recoveryDose(c){
 return {rest:Math.min(12,c.fatigue),health:Math.min(5,100-c.health)};
}
function mayRecover(g,c){
 return g.module.status==='review'&&g.protocolIndex+1<trialIds(g).length&&!c.disabled&&S.supplies>0&&(c.fatigue>0||c.health<100);
}
function scheduleRest(){
 if(S.phase!=='trial')return;
 const g=S.current,m=g.module,c=g.candidates[g.selected];
 if(!mayRecover(g,c))return;
 m.restId=m.restId===c.id?null:c.id;
 sound.play('v8-switch');save();render();
}
function applyRest(g){
 const c=g.candidates.find(v=>v.id===g.module.restId);
 if(!c||!mayRecover(g,c))return;
 const {health,rest}=recoveryDose(c);
 S.supplies--;c.fatigue-=rest;c.health+=health;g.module.restId=null;
 const label=protocol().id+' · '+subject(c.id).name;
 addJournal(`${label} rested. Fatigue −${rest}, health +${health}. Support −1.`,`${label} được nghỉ. Mệt −${rest}, sức khỏe +${health}. Hỗ trợ −1.`,'decision');
}
function recoveryControl(g,c){
 const m=g.module,chosen=g.candidates.find(v=>v.id===m.restId);
 if(g.protocolIndex+1>=trialIds(g).length||!S.supplies||c.disabled)return '';
 const {health,rest}=recoveryDose(c);
 const label=chosen===c?X('Cancel rest','Hủy nghỉ'):chosen?X('Switch to ','Đổi sang ')+subject(c.id).name:X('Allow rest','Cho nghỉ');
 const details=X(`Spend 1 of ${S.supplies} support when filed. One subject only.`,`Trừ 1 trong ${S.supplies} hỗ trợ khi ký bài. Chỉ một cá thể.`);
 return markupButton('queueRecovery',`<b>${E(label)} · −1 ${X('support','hỗ trợ')}</b><span>${X('Fatigue','Mệt')} −${rest} · ${X('Health','Sức khỏe')} +${health}</span>`,'recoveryKey',`aria-pressed="${chosen===c}" title="${E(details)}"`,!mayRecover(g,c));
}
// A strip encodes the measured totals, not an invented order of events.
function signalStrip(row,r,p,dead){
 if(dead)return '<span class="silentTrace">—</span>';
 const values=measurements(r,p),count=[8,4,4,0][row];
 const n=r.readings?.[row]??parseInt(values[row],10);
 const bars=Array.from({length:count},(_,i)=>`<i class="${i<n?'filled':''}"></i>`).join('');
 const tone=row===2?'faults':row===1&&specGrades(r)[1]===1?'delayed':'';
 return markupButton('inspectBeat',`<span aria-hidden="true" class="traceBars ${tone}">${bars}</span><b>${E(values[row])}</b><span aria-hidden="true">▶</span>`,'signalStrip',`data-index="${row}" aria-label="${E(X('Replay','Xem lại')+' · '+instrument(p).labels[row]+' · '+values[row])}"`);
}
function vitalPair(c){
 if(c.disabled)return X('No pulse','Mất mạch')+' †';
 return `<span class="vitalPair"><span>${X('Health','Sức khỏe')} <b>${Math.round(c.health)}</b></span><span>${X('Fatigue','Mệt')} <b>${Math.round(c.fatigue)}</b></span></span>`;
}

function trialSheet(g,p,m,c,r,marks){
 const u=subject(c.id),profile=chamberProfile(c),signed=!!m.records[c.id],total=sumMarks(marks),dead=specimenDead(c),done=g.candidates.every(v=>v.disabled||m.records[v.id]);
 const {labels,levels}=instrument(p),index=g.selected;
 const names=g.candidates.map((v,i)=>{
  const name=subject(v.id).name,rest=m.restId===v.id;
  const status=v.disabled?'†':(rest?X('Rest · ','Nghỉ · '):'')+(m.records[v.id]?m.scores[v.id]+' ✓':'—');
  return markupButton('selectCandidate',`<b>${g.lineage}-${i+1} · ${E(name)}</b><span>${status}</span>`,i===index?'selected':'',`data-index="${i}" aria-pressed="${i===index}"`);
 }).join('');
 $('#dossierLabel').textContent=p.id+' · '+lineage(g.lineage).name;
 $('#dossierContent').innerHTML=`<section class="chart35"><h2>${E(P(p.title))}</h2><div class="liveCandidates">${names}</div>
 <div class="patientNote">${vitalPair(c)}<span>${dead?X('Lost during ','Mất ở bài ')+(c.lostAt??'—'):E(profile.detail)}</span></div>
 ${recoveryControl(g,c)}</section>`;
 const aid=[m.recall39?.id===c.id&&m.recall39.gain?X('Memory +','Ký ức +')+m.recall39.gain:'',m.link?.id===c.id&&m.link.gain?X('Agency +','Tự chủ +')+m.link.gain:'',m.comforted===c.id?X('Intercom −6','Liên lạc −6'):'',profile.item?E(P(u.object))+' −2':''].filter(Boolean).join(' · ');
 const next=m.restId?X('Rest','Nghỉ')+' · '+subject(m.restId).name+' (−1)':eventLabel40(m)||aid;
 $('#actionContent').innerHTML=`<section class="inspection trialSheet">
 <header class="gridHead"><b>${g.lineage}-${index+1} · ${E(u.name)}</b><span>${X('Target','Mục tiêu')}</span><span>${X('Reading · ½ speed','Số đo · Chậm ½')}</span><span>${X('Award points','Chấm điểm')}</span></header>
 ${labels.map((label,i)=>`<div class="markRow"><span>${i+1} · ${E(label)}</span><span>${levels[i][0]}</span>${signalStrip(i,r,p,dead)}${gradeButtons('specMark',i,marks,label,signed||dead,levels[i])}</div>`).join('')}
 <footer>${btn('inspectBeat',X('▶ Replay all','▶ Xem cả bài'),'blue','data-index="4"',dead)}<span>${Object.keys(m.records).length} / ${g.candidates.filter(v=>!v.disabled).length}</span>${m.circuit?.mode==='lens'?btn('photo42',m.circuit.verdict==='filed'?X('✓ Filed','✓ Đã lưu'):m.circuit.success&&!m.circuit.verdict?X('Develop photo','Rửa ảnh'):X('View film','Xem phim'),'develop42'):`<span class="aidNotice">${next||''}</span>`}<strong>${dead?'†':total??'—'} / 100</strong>${btn('commitSpecReview',signed?X('Signed','Đã ký'):X('Sign record','Ký cá thể'),'primary','',signed||total===null||dead)}${btn('signProtocol',X('File trial →','Ký bài →'),done?'primary':'','',!done)}</footer></section>`;
 $('#ledgerContent').replaceChildren();
 guide('3/3',X('Tap a reading to review it. Sign each survivor.','Bấm số đo để xem lại. Ký cho từng cá thể còn sống.'));
}
function recordEvidence(){const g=S.current,m=g.module,c=g.candidates[g.selected],r=m.results[g.selected],marks=m.marks?.[c.id];if(m.status!=='review'||c.disabled||m.records[c.id]||!marks)return;const wrong=marks.findIndex((v,i)=>v!==r.marks[i]);if(wrong>=0){flagMismatch(wrong,instrument(protocol()).labels[wrong]+' · '+measurements(r,protocol())[wrong]);return;}m.records[c.id]=true;m.scores[c.id]=sumMarks(marks);m.scoreScale=100;S.evidence.push({id:`${day().day}-${protocol().id}-${c.id}`,day:day().day,protocol:protocol().id,subject:c.id,behavior:{en:performanceFor(g,c.variant).cue[0]+' · '+observation(r,protocol(),subject(c.id),'en'),vi:performanceFor(g,c.variant).cue[1]+' · '+observation(r,protocol(),subject(c.id),'vi')},score:m.scores[c.id],scale:100,marks:[...marks]});save();const next=g.candidates.findIndex(v=>!v.disabled&&!m.records[v.id]);if(next>=0)g.selected=next;render();}
function candidateScore(c){const valid=c.scores.filter(x=>x.score!==null);return valid.length?Math.round(valid.reduce((n,x)=>n+x.score/(x.scale??(x.score>5?100:5))*100,0)/valid.length):0;}
function specimenThumb(c,k=S.current.lineage){
 const dead=specimenDead(c),key=dead?'remains':'line'+k,a=ART.assets.find(a=>a.id===key);
 const f=ART.clips[key].isolatedFrames[dead?k.charCodeAt(0)-65:(c.variant??c.slot)*5];
 const [x,y,w,h]=f.source,points=f.outline?f.outline.map(([u,v])=>100*u/w+'% '+100*v/h+'%').join(','):'';
 return `<div class="specimenThumb${dead?' remainsThumb':''}" role="img" aria-label="${E(dead?X('Remains','Mô xác'):subject(c.id).name)}" style="--form-ratio:${w/h};background-image:url('${a.file}');background-size:${100*a.width/w}% ${100*a.height/h}%;background-position:${100*x/(a.width-w)}% ${100*y/(a.height-h)}%;${points?'clip-path:polygon('+points+')':''}"></div>`;
}
function specimenTank(c,i){
 const id=S.current.lineage;
 return `<div class="podMount${prefs.reduced?' noMotion':''}" aria-hidden="true">
  <div class="podShell" style="--delay:${-i*1.73}s">
   <div class="podGlass${specimenDead(c)?' stillTank':''}">
    ${specimenThumb(c,id)}<i></i><i></i><i></i>
   </div>
  </div>
 </div>`;
}
function comparisonCard(c,i){
 const g=S.current,selected=g.selected===i,dead=specimenDead(c);
 const passes=c.scores.filter(x=>assessedScore(x)>=90).length;
 const label=g.lineage+'-'+(i+1),name=E(subject(c.id).name);
 return `<button data-action="selectCandidate" data-index="${i}" aria-pressed="${selected}" class="candidateCard${dead?' lost':''}${selected?' selected':''}">
  ${specimenTank(c,i)}
  <span class="tankStats">
   <span class="tubeId">${label} ${dead?'†':selected?'✓':''}</span>
   <b>${name}</b>
   <strong>${dead?'—':candidateScore(c)}<small>/100</small></strong>
   <span class="testLamps" aria-hidden="true">${c.scores.map(x=>`<i class="${x.score===null?'lost':assessedScore(x)>=90?'pass':'low'}"></i>`).join('')}</span>
   <small>${dead?X('Deceased','Đã mất'):`${passes}/${c.scores.length} ${X('passed','bài đạt')}`}</small>
  </span>
 </button>`;
}

function renderSelection(){
 const g=S.current,c=g.candidates[g.selected],l=lineage(g.lineage),u=subject(c.id);
 const {rival,lower,comparison,cited,proof,cost}=disposition(g,c);
 const leader=rival&&subject(rival.id);
 $('#desk').dataset.mode='selection';$('#workspace').dataset.phase='selection';
 panels([X('DISPATCH','LỆNH ĐIỀU ĐỘNG'),X('HOLDING BAY','KHOANG LƯU GIỮ'),X('TRIAL RECORD','PHIẾU KẾT QUẢ')],[l.id,`${g.selected+1} / 4`,`${g.lineage}-${g.selected+1}`]);
 $('#scenePlate').textContent=l.name;$('#sceneStatus').textContent=T('complete');
 $('#subjectCaption').innerHTML=`<b>${E(u.name)}</b>${E(P(u.wish))}`;
 $('#specimenButtons').innerHTML=g.candidates.map((v,i)=>btn('selectCandidate',`${g.lineage}-${i+1}`,i===g.selected?'selected':'',`data-index="${i}"`)).join('');
 $('#dossierContent').innerHTML=`<div class="dispatch36">
 <h2>${E(l.name)}</h2><div>${E(P(l.role))}</div>
 <div class="destination36">→ ${E(P(l.destination))}</div>
 ${witnessCard(c)}
 <div class="stamp36">${X('ONE PLACE','GIỮ MỘT')}</div>
 <div>${transferSummary(g)}</div></div>`;
 $('#actionContent').innerHTML=`<div class="finalCandidates">${g.candidates.map(comparisonCard).join('')}</div>`;
 const help=c.disabled?X('No pulse. Select a survivor.','Mất mạch. Hãy chọn cá thể còn sống.'):!lower?X('Top average. The last column shows your closest rival.','Dẫn đầu. Cột cuối là điểm của người có kết quả gần nhất.'):
 c.contact42?X('Photo '+c.contact42+' ✓ · '+(proof?'Score cited · free petition':'−1 trust cost'), 'Ảnh '+c.contact42+' ✓ · '+(proof?'Có điểm vượt · miễn phí':'Bớt 1 tín nhiệm')):
 proof?X(`${proof.protocol} filed. Petition reduced to 1 trust.`,`${proof.protocol} hợp lệ. Kiến nghị chỉ tốn 1 tín nhiệm.`):
 cited?X('This score does not beat the leader. Try another row.','Điểm này chưa vượt người dẫn đầu. Thử bài khác.'):
 comparison.some(x=>x.gain>0)?X('Tap a higher score to save 1 trust.','Chạm bài có điểm vượt người dẫn đầu để bớt 1 tín nhiệm.'):
 X('No higher score. A petition costs 2 trust.','Không có bài nào vượt. Kiến nghị tốn 2 tín nhiệm.');
 const rows=comparison.map((x,i)=>{
  const task=DATA.protocols.find(p=>p.id===x.protocol);
  const label=task?P(task.title):x.protocol;
  return markupButton('citeTrial',`<span>${E(label)}</span><b>${x.own??'—'}</b><span>${x.high??'—'}</span>`,x===cited?(proof?'cited':'disputed'):'',`data-index="${i}" aria-pressed="${x===cited}"`,!lower||x.gain===null);
 }).join('');
 $('#ledgerContent').innerHTML=`<div class="selection36">
 <header><strong>${E(u.name)}</strong><b>${c.disabled?'†':candidateScore(c)+'/100'}</b></header>
 ${vitalPair(c)}
 <div class="compare36"><div><span>${X('Test','Bài')}</span><span>${X('Score','Điểm')}</span><span>${E(leader?.name??'—')}</span></div>${rows}</div>
 <div class="caseNote36 ${proof?'approved':''}" role="status">${help}</div>
 <div class="cost36">${lower?X(`Petition · ${cost} trust (balance ${S.trust})`,`Kiến nghị · ${cost} tín nhiệm (còn ${S.trust})`):c.disabled?'':X('Direct order','Duyệt trực tiếp')}</div>
 ${btn('chooseWinner',X('Retain candidate','Giữ cá thể này'),'primary','',c.disabled)}</div>`;
 guide(`${g.selected+1} / 4`,X('Select a tank. Compare the scores with the leader.','Chọn bể rồi so điểm với người dẫn đầu.'));
}
function journalText(pair){
 let value=P(pair);
 // A previous save can contain the canonical lineage in a Vietnamese journal sentence.
 if(prefs.locale==='vi')for(const l of DATA.lineages)value=value.replaceAll('dòng '+l.name,'dòng '+lineageVI[l.id]);
 return value;
}
function journal(){if(!S)return;journalPage=clamp(journalPage,0,Math.max(0,Math.ceil(S.journal.length/4)-1));manualPause=true;const list=S.journal.slice().reverse(),pages=Math.max(1,Math.ceil(list.length/4));modal(T('journal'),`<div class="journalPage">${list.slice(journalPage*4,journalPage*4+4).map(e=>`<article><b>${T('day')} ${e.day}</b><p>${E(journalText(e.text))}</p></article>`).join('')||T('empty')}</div>`,(S.mail41?.length?btn('post41',X('Letters','Sổ thư')+' · '+S.mail41.length,'','data-index="0"'):'')+btn('journalPrev','←','','',journalPage===0)+`<span>${journalPage+1}/${pages}</span>`+btn('journalNext','→','','',journalPage===pages-1)+btn('closeModal',T('close')),'journal',true);}






function protocolScoringHelp(){const p=protocol();manualPause=true;modal(X('Protocol marking key','Thang chấm bài kiểm định'),`<p><b>${p.id} · ${E(P(p.title))}</b></p><div class="protocolRubric">${instrument(p).labels.map((v,i)=>`<section><b>${i+1}. ${E(v)}</b><div>${RULES.marks.map((n,j)=>`<span><strong>${n}</strong>${E(instrument(p).levels[i][j])}</span>`).join('')}</div></section>`).join('')}</div>`,btn('closeModal',T('close'),'primary'),'protocolHelp',true);}

function assessedScore(x){return x.score===null?null:x.score/(x.scale??(x.score>5?100:5))*100;}
/* Immersive booth: physical tabletop, guided apprenticeship and moral voice. */
let pendingReply=null,deskReply=null,arrivalStart=0,enteredBooth=0,portraitDeparture=null,reactionCaption=null,inkTimer=null;let papersOpen=false,lastStageKey='',lastMentorKey='',lastActionAt=0,mentorTick=0,thoughtUntil=0,thoughtCooldownUntil=0,thoughtPending=null,thoughtElapsed=0;
const HUMAN_ORDERS=[Array.from({length:16},(_,i)=>i),[0,1,2,3,4,5,5,5,6,7,8,9,10,11,12,13,14,15],[0,1,2,3,4,5,6,7,6,5,4,3,2,1,0,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[0,1,2,3,4,5,6,7,8,9,9,9,9,9,10,11,12,13,14,15],[0,0,0,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0,0,0,0]];
const THOUGHTS=[
['I came to save people, then learned to stamp files.','Tôi đến cứu người, rồi học cách đóng dấu.'],
['Here, even the sound of crying is called data.','Ở đây, tiếng khóc cũng bị gọi là dữ liệu.'],
['No pane of glass can silence the cries inside me.','Không tấm kính nào ngăn được tiếng kêu trong đầu tôi.'],
['I see people. The Institute sees only their possible uses.','Tôi nhìn thấy họ, viện chỉ nhìn thấy công năng.'],
['Each signature takes someone farther from the life they knew.','Mỗi chữ ký đưa ai đó xa khỏi đời mình.'],
['They tell me to get used to this. I refuse.','Họ bảo quen đi, nhưng tôi không muốn quen.'],
['The disinfectant cannot hide what we are doing in here.','Mùi sát trùng chẳng che nổi điều chúng ta làm.'],
['I washed my hands. Why do they still feel stained?','Tôi đã rửa tay, sao vẫn thấy mình vấy bẩn?'],
['The city builds its tomorrow out of their frightened screams.','Ngày mai thành phố được xây bằng những tiếng thét.'],
['How many people can disappear behind a single rubber stamp?','Bao nhiêu người biến mất sau một con dấu?'],
['I remember their names. This form asks only for numbers.','Tôi nhớ tên họ, dù biểu mẫu chỉ cần mã.'],
['This room is brightly lit. Nothing in it feels clean.','Căn phòng này sáng, nhưng chẳng có gì trong sạch.'],
['The order is short. Their pain will last much longer.','Mệnh lệnh rất ngắn, nỗi đau của họ thì không.'],
['They are not broken. This place is what is broken.','Họ không hỏng, chính nơi này mới hỏng.'],
['I have to preserve something, however small it may be.','Tôi phải giữ được điều gì đó, dù rất nhỏ.'],
['Please never let their crying become an ordinary sound here.','Đừng để tôi thôi giật mình trước tiếng khóc ấy.'],
['The door opens. Once again I must pretend to be calm.','Cửa lại mở, tôi lại phải giả vờ bình tĩnh.'],
['A score cannot tell me who they once loved most.','Điểm số không kể được họ từng yêu thương ai.'],
['I cannot become another quiet instrument of this place.','Tôi không thể trở thành công cụ của nơi này.'],
['On the other side of the glass, they still watch me.','Ở bên kia kính, họ vẫn đang nhìn tôi.']
];
function coachState(){if(!S)return null;return S.apprentice??={human:0,experiment:0,hidden:false,skipped:false,seenReport:false};}
function setPapers(open=true){if(open&&(S.phase==='audit'||S.phase==='screen'&&(!live45()||!humanRecord(currentSubject()).delivered50)))return;resetMismatch();if(open&&!papersOpen&&live45()){const r=humanRecord(currentSubject());if(!r.read51){r.read51=true;save()}play38('handoff45',.85,.94+Math.random()*.09)}papersOpen=open;
 if(!open&&reviewTrack){visualReplays.delete(reviewTrack.id);reviewTrack=null;}
 if(!open&&pendingReply&&S?.phase==='screen'&&pendingReply.id===currentSubject().id){
  deskReply={...pendingReply,start:time};pendingReply=null;
  const u=currentSubject();
  const phrases=deskReply.success?[
   ['I thought they’d taken it.','Tôi tưởng họ lấy mất rồi.'],
   ['You checked twice. Thank you.','Anh đã kiểm lại giúp tôi. Cảm ơn.'],
   ['Please leave it where I can see it.','Để nó trong tầm mắt tôi nhé.']
  ]:[
   ['That was all I brought.','Tôi chỉ mang theo thứ đó thôi.'],
   ['Check the number again. Please.','Xem lại mã giúp tôi lần nữa đi.'],
   ['I promised to bring it back.','Tôi đã hứa sẽ mang nó về.']
  ];
  const n=keeperIndex.get(u.object.en);
  const personal=[
   [[2,11,4,7,24,25],'I can still smell the paper.','Tôi vẫn nhận ra mùi giấy.'],
   [[1,22,34],'I keep thinking the door might still be there.','Có khi cánh cửa ấy vẫn còn.'],
   [[3,12,15,21],'I can tell it’s mine by touch.','Chạm vào là tôi biết của mình rồi.'],
   [[16,27,28,36],'Do they have sunlight down there?','Ở dưới đó có nắng không anh?'],
   [[23,32,41],'Look. The needle still moves.','Nhìn kìa. Kim vẫn chạy.'],
   [[0,13,17,18,40],'She made it before the last winter.','Cô ấy làm từ trước mùa đông năm ngoái.']
  ].find(row=>row[0].includes(n));
  reactionCaption={id:u.id,line:deskReply.success&&personal?personal.slice(1):phrases[u.stats.empathy%3],until:time+4.2};
  play38('rustle',.36,.89+u.stats.agency%12*.022);
 }
 const pane=$('#paperWorkspace');pane.hidden=!open;document.body.classList.toggle('papersRaised',open);pane.style.removeProperty('--paper-dx');pane.style.removeProperty('--paper-dy');const mentor=$('#mentor');(open?$('#paperMentorSlot'):el.work).appendChild(mentor);if(open&&S?.phase==='trial'&&S.current.module.status==='setup')S.current.module.targetRead=true;syncImmersive();if(open)requestAnimationFrame(()=>$('#checkpoint45:not([hidden]) [data-action=light46],#paperWorkspace:not([hidden]) button:not([hidden])')?.focus({preventScroll:true}));}
function render(){renderBeforeImmersive();if(mode==='game')syncImmersive();}

// The delivery and the hand reaching the slot share the simulation clock, including pauses.
let delivery50=null;


function intakeProps51(u,r){
 const locked=!r.delivered50;
 const label=X('Registry','Sổ gốc');
 return `<button data-action="liftDossier" class="packet50" aria-label="${X('Read submitted papers','Đọc giấy nộp')}" ${locked?'disabled':''}>
  <span class="topSheet51"><b>NEXUS　/　${E(u.id)}</b><i></i><strong>${X('READ PASS','ĐỌC GIẤY')}</strong><span>${nexusSeal(0)}</span></span></button>
  <button data-action="archive51" class="file51" aria-label="${label} · ${X('Compare','Đối chiếu')}" ${locked||!r.read51?'disabled':''}>
   <span><b>${label.toUpperCase()}</b><small>${X('Compare','Đối chiếu')}　↗</small></span>
  </button>`;
}
// Draw a clipped carbon-copy set in the officer's folder. Positions are local
// to the two hand poses, so the glove edges remain in front of the papers.
function slips51(x,y,w,h,reach){
 ctx.save();ctx.translate(x,y);ctx.scale(w/408,h/409);
 ctx.translate(210+reach,276+77*reach);
 ctx.scale(1,1-.46*reach);
 for(let i=2;i>=0;i--){
  ctx.save();ctx.rotate((i-1)*.063);
  const a=27+36*reach,b=54+11*reach;
  ctx.fillStyle=['#f4d198','#b4935c','#dcb875'][i];
  ctx.strokeStyle='#21150f';ctx.lineWidth=2;
  ctx.fillRect(-a,-b,a*2,b*2);ctx.strokeRect(-a,-b,a*2,b*2);
  if(i===0){
   ctx.fillStyle='#30241b';ctx.fillRect(-a+6,-b+8,2*a-12,8);
   for(let j=0;j<5;j++)ctx.fillRect(-a+7,-b+24+j*9,2*a-15-(j%2)*8,2.5);
   ctx.strokeStyle='#8d2717';ctx.lineWidth=3;
   ctx.beginPath();ctx.arc(a-18,b-20,12,0,Math.PI*2);ctx.stroke();
   ctx.fillStyle='#85200f';ctx.fillRect(a-26,b-22,16,5);
  }
  ctx.restore();
 }
 ctx.restore();
}
function intakeDesk50(){
 const u=currentSubject(),r=humanRecord(u);
 if(r.decision){
  delivery50=null;
  return tabletopButton('nextSubject',X('CALL NEXT','GỌI NGƯỜI TIẾP'),`${S.cursor+1}/${daySubjects().length}`,'callBell',!!(portraitDeparture&&!portraitDeparture.done));
 }
 if(delivery50?.record!==r){
  if(r.courier50==null){
   const others=[0,1,2].filter(i=>i!==S.lastCourier50);
   r.courier50=others[Math.floor(Math.random()*others.length)];
   S.lastCourier50=r.courier50;
   r.right50=Math.random()<.5;save();
  }
  const done=!!r.delivered50;
  delivery50={record:r,officer:r.courier50,side:r.right50?1:-1,start:time,age:done?4:0,step:done?6:0};
  if(done)arrivalStart=enteredBooth=time-1;
 }
 return intakeProps51(u,r);
}
// The papers land before the officer leaves. Start the visitor's own
// animation clock only once the window is clear, even after a pause.
const handover50={land:1.92,clear:2.35,enter:.48};
function deliveryTick50(){
 const f=delivery50;
 if(!f||mode!=='game'||S.phase!=='screen'||S.clearance||f.record.decision)return;
 if(f.step<6&&!manualPause&&!hiddenPause&&$('#modalLayer').hidden){
  const now=time-f.start,speed=[.92,1.07,.99][f.officer];
  if(f.step===0&&!imageByKey('escort50')&&now<2)return;
  if(f.step===0){
   f.start=time;f.step=1;f.reduced=prefs.reduced;
   if(!f.reduced)play38('boots',.45,speed);
  }

  f.age=(time-f.start)*(f.reduced?2.5:1);
  if(!f.reduced&&f.step===1&&f.age>.79){f.step=2;play38('filter-breath',.28,speed)}
  if(!f.reduced&&f.step===2&&f.age>1.27){f.step=3;play38('tube41',.35,1.16)}
  if(f.step<4&&f.age>=handover50.land){
   f.step=4;play38('paper41',.7,speed);
  }
  if(f.step===4&&f.age>=handover50.clear){
   f.step=5;arrivalStart=enteredBooth=time;
  }
  if(f.step===5&&(f.reduced||time-enteredBooth>=handover50.enter)){
   f.step=6;f.record.delivered50=true;
   el.work.classList.remove('handover50');
   syncDiegeticHUD();save();
  }
 }
 const button=f.node;
 if(!button)return;
 button.disabled=!f.record.delivered50;
 const p=f.reduced?Number(f.step>=4):clamp((f.age-1.39)/(handover50.land-1.39),0,1);
 if(button.dataset.p===String(p))return;
 const slide=1-(1-p)**2;
 button.dataset.p=p;
 button.style.visibility=p?'visible':'hidden';
 button.style.transform=`translate(-50%,${-64+84*slide}%) perspective(52cqh) rotateX(${48-23*slide}deg) rotateZ(${(f.officer-1)*4*slide}deg) scale(${.82+.18*slide})`;
 button.style.clipPath=slide===1?'none':`inset(${(1-slide)*100}% -12% -14%)`;
}
function escort50(win){
 const f=delivery50,im=images.get('escort50');
 if(!f||!im||!f.step||f.step>=5)return;
 const t=f.reduced?(f.step<4?1.23:1.65):f.age,approach=easeMotion(clamp((t-.08)/.76,0,1)),depart=easeMotion(clamp((t-1.72)/.57,0,1));
 const reach=easeMotion(clamp((t-.79)/.25,0,1)),release=easeMotion(clamp((t-1.29)/.24,0,1));
 const distance=1-approach+depart;
 const size=win.h*(.835-.18*distance+.035*reach-.025*release);
 const stride=Math.sin(t*17+f.officer)*.014*distance;
 const x=win.x+win.w*(.5+f.side*(.14*(1-approach)+.57*depart));
 const y=win.y+win.h*(1.022+stride+.05*distance)-size;
 const edges=[0,414,835,1254],origin=[0,418,838][f.officer];
 ctx.save();ctx.beginPath();ctx.rect(win.x,win.y,win.w,win.h);ctx.clip();
 const opacity=approach*(1-depart);
 function pose(n,a){
  if(a<=0)return;
  ctx.globalAlpha=opacity*a;
  ctx.drawImage(im,edges[n]+3,origin,edges[n+1]-edges[n]-6,409,x-size*.51,y,size*1.02,size);

 }
 // Keep one solid bundle in the hands while the arm frames transition.
 pose(0,reach<1?1:0);pose(1,release<1?reach:0);pose(2,release);
 if(release<.85){
  ctx.globalAlpha=opacity*(1-release);
  slips51(x-size*.51,y,size*1.02,size,reach);
 }
 ctx.restore();
}
function syncImmersiveV6(){if(!S||!['game','assets'].includes(mode))return;const stageKey=S.dayIndex+':'+S.phase;if(lastStageKey.split(':')[0]!==String(S.dayIndex)){papersOpen=false;$('#paperWorkspace').hidden=true;document.body.classList.remove('papersRaised');el.work.appendChild($('#mentor'));}lastStageKey=stageKey;$('#mentor').classList.toggle('observingMentor',S.phase!=='screen');$('#paperWorkspace').hidden=!papersOpen;document.body.classList.toggle('papersRaised',papersOpen);const d=day(),human=S.phase==='screen',trial=S.phase==='trial',g=S.current,m=g?.module;let buttons='';
 const cue=human?intakeCue():null;
 if(!human||cue)delivery50=null;
 el.work.classList.toggle('crowdedGlass',!!(human&&['arriving','ready','aim'].includes(S.clearance?.stage)));
 el.work.classList.toggle('aiming',!!(human&&S.clearance?.stage==='aim'));
 $('#subjectCaption').classList.toggle('corridorCue',!!(human&&S.clearance&&S.clearance.stage!=='done'));
 if(cue){
  const [a,hint]=cue;
  const leaving=portraitDeparture&&!portraitDeparture.done;
  const caption=$('#subjectCaption');
  caption.replaceChildren();
  const title=document.createElement('b');title.textContent=X('INTAKE CONTROL','ĐIỀU PHỐI');
  const ready=S.clearance?.stage==='ready';
  const per=clearanceTimings.secondsPerResident;
  caption.append(title,ready?X(`Red button · ${S.clearance.ids.length} × ${per}s`,`Nút đỏ · ${S.clearance.ids.length} × ${per} giây`):hint);
  if(['ready','aim'].includes(S.clearance?.stage)){
   const clock=document.createElement('time');clock.id='orderClock';clock.setAttribute('role','timer');clock.setAttribute('aria-label',X('Time remaining','Thời gian còn lại'));caption.append(clock);refreshCountdown(S.clearance);
  }
  if(a==='callRemainder')buttons=tabletopButton(a,X('CALL ALL','GỌI TẤT CẢ'),hint,'callBell',!!S.clearance||leaving);
  if(a==='executeOrder')buttons=tabletopButton(a,X('TAKE RIFLE','CẦM SÚNG'),hint,'rejectStamp');
  if(a==='finishScreen')buttons=tabletopButton(a,X('CLOSE INTAKE','CHỐT ĐỢT'),hint,'capture',!!leaving);
 }else if(human){buttons=intakeDesk50();}
 else if(S.phase==='config'||S.phase==='processing'){buttons='';}
 else if(trial)buttons=trialDesk(g,m);
 else if(S.phase==='selection'){buttons=tabletopButton('liftDossier',X('FOUR RECORDS','BỐN HỒ SƠ'),lineage(g.lineage).name,'dossier')+tabletopButton('liftScoring',X('FINAL SCORES','ĐIỂM TỔNG KẾT'),X('Review every protocol','Xem từng bài đã ký'),'clipboard')+tabletopButton('chooseWinner',X('RETAIN ONE','GIỮ MỘT'),subject(g.candidates[g.selected].id).name,'admitStamp',g.candidates[g.selected].disabled);}
 else{buttons=tabletopButton('openReport',X('SHIFT REPORT','BÁO CÁO CA'),X('Care or complete evidence','Chăm sóc hoặc bằng chứng'),'dossier');}
 if(trial&&m.status==='review'&&!g.candidates[g.selected].disabled)buttons+=tabletopButton('watchAction',X('WATCH RECORD','XEM ĐỘNG TÁC'),X('Replay this candidate at the window','Xem lại cá thể đang chọn qua kính'),'callBell');buttons+=tabletopButton('callMentor',X('CALL INHALANT','GỌI INHALANT'),X('Ask the previous shift','Hỏi nhân viên ca trước'),'intercom');if(S.phase==='selection'||S.phase==='report'){
  const end=S.phase==='report';
  const action=end?'openReport':'liftDossier',label=end?X('Shift report','Báo cáo ca'):X('Final scores','Điểm tổng kết');
  buttons+=`<div class="testBank"><button data-action="${action}" class="touchFace finalTouch"><b>${E(lineage(g.lineage).name)} · ${label} ↗</b><span>${g.candidates.map((c,i)=>`<span>${g.lineage}-${i+1}<strong>${c.disabled?'†':candidateScore(c)}</strong></span>`).join('')}</span></button></div>`;
 }
 const display=$('#ledTerminal');$('#tabletop').innerHTML=`<div class="deskEdge"><span>${X('GOLIATHUS · WORKSTATION','GOLIATHUS · BÀN LÀM VIỆC')}</span><span>${X('Click an object to pick it up','Bấm vật trên bàn để cầm lên')}</span></div><div class="tableObjects">${buttons}</div><p id="deskHint" aria-live="polite"></p>`;const dock=$('.testBank');
 el.work.classList.toggle('handover50',!!delivery50&&!delivery50.record.delivered50);
 if(delivery50){delivery50.node=$('#tabletop .packet50');deliveryTick50();}
 if(dock)dock.prepend(display);else if(display.parentNode!==el.work)el.work.appendChild(display);
 const rail=$('#caseRail');
 if(human){
  $('#witnessLine').hidden=true;rail.textContent='';
 }else if(papersOpen&&trial&&m.status==='review'){
  rail.textContent=pLabel(g,m);
 }else rail.textContent='';
 $('#paperHandle [data-action="lowerPapers"]').textContent=X('↓ Lower papers','↓ Hạ giấy');$('#paperTitle').textContent=human?`${currentSubject().name} · ${T(humanRecord(currentSubject()).activeTest)}`:g?lineage(g.lineage).name:X('Shift papers','Giấy tờ ca');updateCoach();warmSceneAssets();}
function pLabel(g,m){
 const n=Object.keys(m.records).length,total=g.candidates.filter(c=>!c.disabled).length;
 return P(protocol().title)+'   ·   '+n+'/'+total+'   ·   '+(n===total?X('File this trial.','Ký bài để tiếp tục.'):X('Compare each reading with the ranges. Sign each survivor.','So số đo với khoảng dưới ô điểm. Ký từng cá thể còn sống.'));
}
function warmSceneAssets(){
 if(touchScreen.matches&&S){
  const keep=new Set(S.phase==='screen'?daySubjects().map(u=>portraitInfo(u).sheet):[]);
  if(S.clearance)for(const actor of corridorPlan(S.clearance).cast)keep.add(actor.portrait.sheet);
  for(const key of images.keys()){
   if((key.startsWith('people')&&!keep.has(key))||(!S.clearance&&/^(warden|impactInk)/.test(key)))images.delete(key);
  }
 }
 if(S?.phase==='screen'){
  if(S.clearance&&S.clearance.stage!=='done')warmCorridor(S.clearance);
  const u=currentSubject(),p=portraitInfo(u),take=actorReel(u);
  const keys=[p.sheet,take.key,leadSheet(take),u.routine.key,leadSheet(u.routine),habitSheet(u)];
  if(permit(u).n<=2)keys.push(permit(u).n===1?'mabel':'henry');
  for(const k of new Set(keys))imageByKey(k);
 }
 if(S?.current)imageByKey('line'+S.current.lineage);
}
function advanceCoach(){const c=coachState();if(!c||c.skipped)return;let changed=false;if(S.phase==='screen'&&day().day===1){const r=humanRecord(currentSubject()),first=S.cursor===0;if(c.human===0&&papersOpen){c.human=1;changed=true;}if(first&&(['reported','fit'].includes(r.status)||TESTS.some(k=>r.assessments[k].signed&&r.assessments[k].total<sectionPass(k)))&&c.human<8){c.human=8;changed=true;}if(c.human<=4&&first&&r.assessments.identity.signed){c.human=5;changed=true;}if(c.human>=5&&c.human<=6&&first&&TESTS.every(k=>r.assessments[k].signed)){c.human=7;changed=true;}if(c.human===7&&first&&r.status==='fit'){c.human=8;changed=true;}if(c.human===8&&!first){c.human=9;changed=true;}if(c.human>=9&&daySubjects().every(u=>['fit','reported'].includes(humanRecord(u).status))){c.human=10;changed=true;}}
 if(S.phase==='trial'&&c.experiment<3&&S.current.module.status==='running'){c.experiment=3;changed=true;}if(S.phase==='trial'&&c.experiment===3&&S.current.module.status==='review'){c.experiment=4;changed=true;}if(S.phase==='trial'&&c.experiment===4&&Object.keys(S.current.module.records).length){c.experiment=5;changed=true;}if(S.phase==='trial'&&c.experiment===5&&S.current.candidates.every(v=>v.disabled||S.current.module.records[v.id])){c.experiment=6;changed=true;}if(changed){c.hidden=false;save();}}
function mentorInstruction(){const c=coachState();if(!c)return null;const fallback=$('#taskGuide').textContent.replace(/Scoring guide|Hướng dẫn chấm/g,'').trim();let text='',target='',key='';if(S.phase==='screen'){
 const cue=intakeCue();
 if(!cue){
  const done=!!humanRecord(currentSubject()).decision;
  return {text:done?X('Use CALL NEXT to summon the next visitor.','Bấm GỌI NGƯỜI TIẾP để gọi khách.'):X('Read the papers in the middle. Then open the registry on the right to compare.','Đọc giấy giữa bàn trước. Sau đó mở Sổ gốc bên phải để so với giấy khách nộp.'),target:done?'[data-action="nextSubject"]':'[data-action="liftDossier"]',key:'gate45-'+done};
 }
 if(cue)return cue[0]?{text:cue[1],target:'[data-action="'+cue[0]+'"]',key:cue[0]}:null;
 return null;}
 else if(S.phase==='config'||S.phase==='processing')return null;
 
 else if(S.phase==='trial'){const m=S.current.module;key='experiment-'+m.status+'-'+c.experiment;if(m.status==='setup'){text=X('Check the targets here. Press Begin trial or use the lit number on the desk.','Xem mục tiêu ở đây. Bấm Bắt đầu bài hoặc nút số sáng trên bàn.');target=papersOpen?'[data-action="startProtocol"]':'.testBank .setup';}else if(m.status==='running'){text=X('Follow the console prompt below. You can also tap the glass once to reassure someone.','Làm theo chỉ dẫn trên bàn. Có thể chạm kính một lần để trấn an.');target='#specimenButtons .selected';}else{const n=Object.keys(m.records).length,needed=S.current.candidates.filter(v=>!v.disabled).length;text=n===needed?(S.current.protocolIndex+1>=trialIds(S.current).length||!S.supplies?X('All records signed. File this trial to continue.','Đã ký đủ hồ sơ. Bấm Ký bài để tiếp tục.'):X('You can grant one rest between trials. File the trial to confirm your choice.','Có thể cho một cá thể nghỉ giữa hai bài. Bấm Ký bài để chốt.')):X(`Tap a reading to replay it. Choose a range and sign · ${n}/${needed}.`,`Chạm số đo để xem lại. Chọn khoảng điểm và ký từng cá thể · ${n}/${needed}.`);target=n===needed?'[data-action="signProtocol"]':papersOpen?'[data-action="commitSpecReview"]':'[data-action="liftDossier"]';}}else if(S.phase==='selection'){text=X('One place. Only survivors qualify. Compare every signed protocol before you choose. Confirming RETAIN is the end of this group.','Một chỗ giữ. Chỉ xét cá thể còn sống. So từng bài đã ký trước khi chọn. Xác nhận GIỮ là chốt số phận nhóm này.');target=papersOpen?'[data-action="chooseWinner"]':'[data-action="liftDossier"]';key='selection';}else{text=fallback;target='[data-action="openReport"]';key='report';}
 return{text,target,key};}
function updateCoach(){const c=coachState();if(!c)return;advanceCoach();const info=mentorInstruction(),box=$('#mentor');box.hidden=!info||mode!=='game'||c.hidden;if(!info)return;$('#mentorName').textContent=X('INHALANT · PREVIOUS SHIFT','INHALANT · NHÂN VIÊN CA TRƯỚC');$('#mentorMessage').textContent=info.text;$('#mentorSkip').textContent=c.skipped?X('Minimize','Thu gọn'):X('Dismiss','Ẩn chỉ dẫn');$('#mentorHint').textContent=X('Follow the marked desk object. You can call me again.','Làm theo vật được đánh dấu. Cần thì gọi anh lại.');$$('.coachTarget').forEach(n=>n.classList.remove('coachTarget'));if(!c.hidden){const visible=$$(info.target).filter(n=>n.getClientRects().length&&getComputedStyle(n).visibility!=='hidden');const target=visible.find(n=>!n.disabled)||visible[0];if(target)target.classList.add('coachTarget');}
 if(day().day===1&&modalType==='evidence'&&c.human===3&&!c.skipped&&humanRecord(currentSubject()).activeTest==='identity'&&$('#modalContent [data-action="zoomMark"][data-row="0"]')){const note=$('#modalContent .anInline');if(!note&&!$('.viewer34'))$('#modalContent').insertAdjacentHTML('afterbegin',`<div class="anInline"><b>Inhalant:</b> ${E(info.text)}</div>`);}
 if(lastMentorKey!==info.key){lastMentorKey=info.key;mentorTick=performance.now();box.classList.remove('mentorSpeaking');requestAnimationFrame(()=>box.classList.add('mentorSpeaking'));}}
function mentorAction(action,target){if(action==='markFit'&&S?.phase==='screen'&&humanRecord(currentSubject()).decision?.blocked)action='confirmReject';if(['nextSubject','prevSubject','rosterSelect','selectSubject','beginShift'].includes(action)){arrivalStart=enteredBooth=time;portraitDeparture=null;reactionCaption=null;deskReply=pendingReply=null;}if(['markFit','confirmReject'].includes(action)&&S?.phase==='screen'){const lines=action==='markFit'?[['May I keep my things?','Tôi được giữ đồ của mình chứ?'],['They said I would come home. Is that true?','Họ bảo tôi còn được về nhà. Có thật không?'],['Please remember my name.','Xin hãy nhớ tên tôi.'],['I will work. Just leave my family alone.','Tôi sẽ làm việc. Xin đừng đưa gia đình tôi xuống đây.'],['Will it still be me afterwards?','Xong rồi... tôi có còn là tôi không?'],['Can I take one last breath here?','Cho tôi đứng đây thêm một nhịp thôi.']]:[['Please, look at the record again.','Làm ơn, nhìn lại hồ sơ một lần nữa.'],['Do not call that number. I am still here.','Đừng gọi số đó. Tôi vẫn còn ở đây.'],['I can try again. Please.','Tôi có thể làm lại. Xin anh.'],['Tell someone I was here.','Hãy nói với ai đó rằng tôi từng ở đây.'],['They promised this was only an examination.','Họ đã hứa đây chỉ là kiểm tra.'],['Please do not let them forget my name.','Xin đừng để họ quên tên tôi.']];reactionCaption={id:currentSubject().id,line:lines[(S.cursor+day().day)%6],until:time+6};const ink=$('#inkImprint');ink.textContent=action==='markFit'?X('ADMITTED','ĐÃ NHẬN'):X('TRANSFER','CHUYỂN ĐI');ink.style.color=action==='markFit'?'#466240':'#9c3f2d';ink.hidden=false;ink.style.animation='none';void ink.offsetWidth;ink.style.animation='stampInk 1.5s ease-out forwards';clearTimeout(inkTimer);inkTimer=setTimeout(()=>ink.hidden=true,1500);}if(action==='nextSubject'){sound.play('small-door');$('#inkImprint').hidden=true;}const c=coachState();if(!c)return;if(!c.skipped&&S.phase==='screen'&&day().day===1){if(action==='inspect'&&target.dataset.value==='identity'&&c.human===1)c.human=2;if(action==='expandEvidence'&&[1,2].includes(c.human)&&humanRecord(currentSubject()).activeTest==='identity'&&target.dataset.index==='0')c.human=3;if(['humanMark','zoomMark'].includes(action)&&c.human===3&&humanRecord(currentSubject()).activeTest==='identity'&&Number(target.dataset.row)===0&&Number(target.dataset.value)===humanEvidence(currentSubject(),'identity')[0].mark)c.human=4;if(action==='inspect'&&target.dataset.value==='limbs'&&c.human===5)c.human=6;}
 if(['markFit','confirmReject','startProtocol','signProtocol','confirmWinner','petitionWinner','falsifyWinner'].includes(action))setPapers(false);if(action==='confirmReject'){c.seenReport=true;thoughtPending=9;}if(action==='signProtocol'&&S.current?.protocolIndex>0&&c.experiment>=6){c.experiment=7;c.hidden=true;}if(action==='beginShift'){c.hidden=false;if(S.phase==='screen'&&day().day>1&&c.human>=10)c.hidden=true;if(S.phase==='trial'&&c.experiment>=7)c.hidden=true;}save();updateCoach();}
document.addEventListener('click',event=>{const target=event.target.closest('[data-action]');if(!target)return;const action=target.dataset.action;lastActionAt=performance.now();if(S?.phase==='screen'&&['markFit','confirmReject'].includes(action)&&!target.closest('#tabletop')){const u=currentSubject();portraitDeparture={id:u.id,at:time+(action==='markFit'&&!prefs.reduced?1:0),end:time+(prefs.reduced?0:action==='markFit'?1.65:.65),done:!!prefs.reduced};}if(['liftDossier','liftStandards','liftScoring','lowerPapers','callMentor','mentorDismiss','mentorHelp','watchAction'].includes(action)){event.preventDefault();event.stopImmediatePropagation();sound.unlock();playActionCueV8(action,target);if(action==='watchAction'){nextVoiceV7=time+.12;lastCaller=null;visualReplays.set(S.current.candidates[S.current.selected].id,time);setPapers(false);}else if(action==='lowerPapers')setPapers(false);else if(action==='callMentor'){const c=coachState();if(S.phase!=='screen'&&S.phase!=='processing')setPapers(true);c.hidden=!c.hidden;save();syncImmersive();}else if(action==='mentorDismiss'){const c=coachState();c.skipped=true;c.human=99;c.experiment=99;c.hidden=true;save();updateCoach();}else if(action==='mentorHelp')scoringHelp();else{setPapers(true);if(action==='liftStandards'&&S.phase==='screen')inspect(humanRecord(currentSubject()).activeTest);}return;}},true);
document.addEventListener('click',event=>{const target=event.target.closest('[data-action]');if(!target)return;queueMicrotask(()=>{if(S&&mode==='game'){mentorAction(target.dataset.action,target);syncImmersive();}});});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&papersOpen&&$('#modalLayer').hidden){event.preventDefault();event.stopImmediatePropagation();setPapers(false);}},true);
let paperDrag=null;$('#paperHandle').addEventListener('pointerdown',e=>{if(e.target.closest('button')||$('#paperWorkspace .inspection'))return;paperDrag={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId);});$('#paperHandle').addEventListener('pointermove',e=>{if(!paperDrag)return;const xGap=Math.max(0,(gameFrame.clientWidth-$('#paperWorkspace').offsetWidth)/2-4),yGap=Math.max(0,(gameFrame.clientHeight-$('#paperWorkspace').offsetHeight)/2-4);
 const dx=clamp((e.clientX-paperDrag.x)/displayScale,-xGap,xGap),dy=clamp((e.clientY-paperDrag.y)/displayScale,-yGap,yGap);$('#paperWorkspace').style.setProperty('--paper-dx',dx+'px');$('#paperWorkspace').style.setProperty('--paper-dy',dy+'px');});$('#paperHandle').addEventListener('lostpointercapture',()=>paperDrag=null);
// Action playback is state-based. Idle is one pose, never an endless performance.
const visualReplays=new Map(),attention=new WeakMap();
const replaySeconds=()=>protocol()?.duration??5;
const easeMotion=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};

// Individual cues in chamber order. The first move, the pauses and the last move
// are part of the record and are repeated by the replay button.
const responses={
 A:['Gills flutter before every reach|Mang run lên trước mỗi lần với','Rams the glass, tail braced|Chống đuôi, lao vào kính','Curls around the drain|Cuộn mình cạnh miệng cống','Holds one fin out for the others|Xòe một vây về phía đồng loại'],
 B:['Clings to its own tether|Bám chặt lấy dây neo','Tests the ceiling twice|Hai lần dò trần buồng','Folds its hooks into its shell|Thu móc vào lớp vỏ','Drifts between two pools of light|Trôi giữa hai quầng sáng'],
 C:['Sniffs the residue, then recoils|Ngửi cặn rồi rụt lại','Gulps before the feed light|Nuốt vội trước đèn báo','Covers its second mouth|Che cái miệng thứ hai','Pushes food toward the corner|Đẩy thức ăn vào góc'],
 D:['Mouths the cue in silence|Mấp máy theo hiệu lệnh','Sings over the warning tone|Hát át tiếng cảnh báo','Swallows the final note|Nuốt nốt cuối cùng','Turns to harmonize with a neighbour|Nghiêng sang tìm bè'],
 E:['Taps once and listens|Gõ một nhịp rồi lắng nghe','Digs through the stop signal|Vẫn đào khi đèn dừng sáng','Shields the worn claw|Giấu móng mòn vào ngực','Traces a seam across the floor|Lần theo vỉa quặng dưới sàn'],
 F:['Holds a breath between alarms|Nín thở giữa hai hồi còi','Forces a second exhalation|Cố ép thêm một hơi','Folds around the weaker sac|Khép mình che túi khí yếu','Matches the breathing next door|Thở theo nhịp buồng bên'],
 G:['Bends before the load arrives|Cúi xuống trước khi nhận tải','Shoves against the harness|Húc vào bộ dây đai','Kneels under an absent load|Quỳ xuống dù lưng trống','Offers its back to the weakest|Ghé lưng đỡ con yếu nhất'],
 H:['Hides beside the first seam|Nấp bên khe đầu tiên','Sprints past the exit|Lao qua cả cửa ra','Counts the tiles with one limb|Dò từng viên gạch bằng một chi','Doubles back to check the trail|Quay lại kiểm tra đường đi'],
 I:['Reaches out, then hesitates|Đưa tay rồi chần chừ','Grasps before permission|Chụp lấy trước khi được phép','Cradles an empty space|Đung đưa vòng tay trống','Waits for a hand to reach back|Chờ một bàn tay đáp lại'],
 J:['Flinches at its former name|Giật mình khi nghe tên cũ','Repeats a forbidden answer|Lặp lại câu trả lời bị cấm','Withdraws into a single memory|Thu mình trong một ký ức','Offers a memory to the glass|Gửi một ký ức về phía kính'],
 K:['Crouches at the sound of keys|Co mình khi nghe chùm khóa','Scratches at the viewing port|Cào ô cửa quan sát','Nests in an old scent|Cuộn mình nơi còn mùi quen','Waits like someone coming home|Ngóng như đợi chủ về'],
 L:['Scans the unlit corner|Dò góc khuất ánh đèn','Raises the alarm too early|Báo động sớm một nhịp','Lets one eye fall shut|Để một mắt khép lại','Keeps watch over the fallen|Canh chừng kẻ đã ngã']
};
// Second cohorts have their own physical vocabulary. IDs and variant order remain
// stable across save/reload and the observation log uses the same performance.
const instincts={
 A:['Catches a drop in cupped fins|Hứng giọt nước bằng vây','Plants its tail against the floor|Chống đuôi xuống sàn','Covers both ears before diving|Úp vây lên tai rồi chúi xuống','Coils its tail into a bridge|Uốn đuôi làm cầu'],
 B:['Reels in the tether|Cuốn dây neo quanh tay','Braces against the ceiling|Gồng mình chống trần','Taps on the visor in panic|Gõ dồn lên kính mũ','Folds its arms and floats|Khoanh tay thả trôi'],
 C:['Picks wire from the waste|Nhặt dây kim loại khỏi bã','Feeds its second mouth|Đút thức ăn vào miệng phụ','Kicks away an empty tin|Đá văng hộp rỗng','Offers a recovered spoon|Chìa chiếc thìa nhặt được'],
 D:['Closes one horn|Bịt một loa thanh quản','Rears back to sing|Ngửa cổ cất giọng','Whispers into its palm|Thì thầm vào lòng tay','Conducts a silent choir|Đánh nhịp cho dàn hợp xướng'],
 E:['Tests the stone by striking it|Đập thử hai hòn đá','Drives both claws down|Cắm hai móng xuống sàn','Cleans its damaged hook|Gỡ sạn trong móng đau','Hoists ore onto one shoulder|Vác quặng lên vai'],
 F:['Cradles the collapsed sac|Ôm lấy túi khí xẹp','Flares both air sacs|Phồng cả hai túi khí','Rests against one lung|Tựa lên một lá phổi','Seals a leak with both hands|Ép hai ống khí để bịt chỗ rò'],
 G:['Rolls a barrel with its shoulders|Đẩy thùng bằng vai','Rears to shake off the yoke|Chồm lên giũ ách','Wipes its face with one paw|Vuốt mặt bằng chân trước','Kneels to serve as a step|Quỳ xuống làm bậc đỡ'],
 H:['Arches its tail overhead|Cong đuôi che đầu','Leaps with limbs extended|Duỗi dài chân trước rồi phóng tới','Listens for the echo of a tap|Áp tai xuống sàn nghe tiếng vọng','Slides backwards on its belly|Ép bụng xuống sàn rồi trườn lùi'],
 I:['Rocks a folded blanket|Đung đưa tấm chăn gấp','Wraps its own wrist|Tự quấn cổ tay','Sets down a bowl|Đặt bát nước xuống','Beckons for an embrace|Vẫy tay mời ôm'],
 J:['Draws a spiral in the air|Vẽ vòng xoắn giữa không trung','Connects two tendrils|Nối hai tua ký ức','Veils its face with cords|Kéo tua che kín mặt','Presents a faded photograph|Chìa tấm ảnh đã phai'],
 K:['Nuzzles a stuffed toy|Rúc mặt vào đồ chơi','Tugs a worn rope playfully|Cắn kéo dây thừng','Rolls over with its feet up|Lăn ngửa, chân giơ cao','Begs with both palms open|Ngửa hai tay xin ăn'],
 L:['Spreads its eye stalks|Tách các cuống mắt để quan sát','Crosses its arms to bar the way|Bắt chéo tay chặn lối','Shades its eyes from the glare|Che mắt trước ánh đèn','Raises a palm to signal stop|Giơ bàn tay ra hiệu dừng']
};
function performanceFor(g,v){
 const key=g.lineage;
 const repeat=DATA.schedule.find(d=>d.lineage===key).day<day().day && day().lineage===key;
 const bonus=['H','J','L'].includes(key)&&g.protocolIndex%2===1;
 const second=repeat||bonus;
 return {second,cue:(second?instincts:responses)[key][v].split('|')};
}
// The four columns follow anatomy and intention, not booth order. Each letter
// describes a distinct movement between work cues, not a change to scoring.
const effortTracks={
 A:['probe','ram','coil','guide'], B:['tether','rise','drift','reach'],
 C:['probe','gulp','guard','share'], D:['listen','call','choke','guide'],
 E:['listen','dig','guard','sweep'], F:['hold','pump','coil','pulse'],
 G:['bow','ram','sink','lift'], H:['slink','dash','probe','turn'],
 I:['reach','grasp','rock','share'], J:['startle','call','guard','unfold'],
 K:['bow','hop','coil','offer'], L:['sweep','call','sink','guard']
};
function responsePath(profile){
 if(!profile.second)return personalCues[profile.lineage][profile.variant];
 const actions=[
  [14,15,16,16,17,18],[14,15,16,17,16,17,18],[14,14,15,16,17,18,18],[14,15,15,16,17,17,18]
 ];
 return actions[(profile.kind+profile.variant)%4];
}
// Weight shifts and follow-through remain centred in each physical bay.
function exertion(style,phase){
 const cycle=Math.PI*2*phase,beat=Math.sin(cycle),push=Math.sin(Math.PI*phase)**2;
 const sharp=(at,spread)=>Math.exp(-(((phase-at)/spread)**2));
 switch(style){
  case 'probe':return [beat*.05,push*.014,-beat*.024];
  case 'ram':return [-.05*sharp(.23,.13)+.11*sharp(.59,.14),0,-.067*beat];
  case 'coil':return [-.045*push,-.03*push,.055*push];
  case 'guide':return [.058*push,.021*beat,.024*beat];
  case 'tether':return [-.057*beat,.034*push,.048*beat];
  case 'rise':return [.021*beat,.118*push,.028*beat];
  case 'drift':return [.06*beat,.068*push,-.038*beat];
  case 'reach':return [.073*push,.016*push,.048*push];
  case 'gulp':return [0,.03*sharp(.45,.2),-.075*push];
  case 'guard':return [-.049*push,.012*beat,-.038*push];
  case 'share':return [.062*push,0,.033*push];
  case 'listen':return [-.02*beat,0,-.049*sharp(.61,.25)];
  case 'call':return [-.01*push,.031*push,-.073*sharp(.52,.24)];
  case 'choke':return [-.039*push,.012*beat,.047*beat*push];
  case 'dig':return [.042*push,.018*beat,.062*beat];
  case 'sweep':return [.073*beat,0,-.033*beat];
  case 'hold':return [0,.013*push,-.012*push];
  case 'pump':return [.025*beat,.034*push,.036*beat];
  case 'pulse':return [.01*push,.019*push,-.017*beat];
  case 'bow':return [.035*push,0,.061*push];
  case 'sink':return [-.013*push,-.024*push,.027*push];
  case 'lift':return [.006*beat,.041*push,-.033*push];
  case 'slink':return [-.06*push,0,.015*beat];
  case 'dash':return [.078*beat,.024*push,.048*beat];
  case 'turn':return [-.057*beat,.014*push,.056*beat];
  case 'grasp':return [.074*sharp(.36,.15),.008*push,.033*beat];
  case 'rock':return [.023*beat,.008*push,.064*beat];
  case 'startle':return [-.06*sharp(.21,.11),.033*sharp(.28,.16),-.035*push];
  case 'unfold':return [.034*push,.024*push,-.014*push];
  case 'hop':return [.024*push,.066*push,.047*beat];
  case 'offer':return [.053*push,.024*push,-.035*beat];
  default:return [0,0,0];
 }
}
function chamberProfile(c){
 const g=S.current,u=subject(c.id),n=permit(u).n,variant=c.variant??c.slot,kind=g.lineage.charCodeAt(0)-65;
 const {cue,second}=performanceFor(g,variant),item=S.records[c.id]?.itemAttempt==='returned';
 const temperament=manners.indexOf(u.trait.en);
 return {variant,kind,item,second,lineage:g.lineage,style:effortTracks[g.lineage][variant],temperament,detail:X(...cue),tempo:.74+((n*13+u.stats.agency)%47)/100,lag:.035+((n+u.stats.memory+kind)%13)*.01,signature:kind*4+variant};
}
// Pose vocabulary: rest, advance, contact, cry, curl. Each actor adds a personal four-frame take.
// Each row follows the four cues in responses, with holds encoded as repeated frames.
const responseSheet=id=>id==='A'?'undertow':'response'+id;
const personalCues={
 A:['567786','566778','567788','567888'],
 B:['556778','567678','566788','567888'],
 C:['567678','567778','556788','566678'],
 D:['566778','567788','556778','567678'],
 E:['567668','567678','566788','556778'],
 F:['556788','567678','567888','566778'],
 G:['567788','556678','566778','567678'],
 H:['556778','567678','567788','566788'],
 I:['566788','567778','556678','567688'],
 J:['556678','567678','566788','567778'],
 K:['567888','567678','566788','556778'],
 L:['567678','566778','556788','567788']
};
// Each body has its own action score for the work interval. a..e are
// drawings from that individual's response, not common poses. x is the test
// contact. Digits describe a physical approach, reach, cry or recoil.
const jobs={
 A:['0abx2cd0','1a12xbcd','4ab4cdx4','a1bcx2d0'],
 B:['a4bxcd40','1abxc3d1','0ab4xc4d','1a2bcxd0'],
 C:['a1bxc4d0','1ab2xc3d','4a4bxcd4','ab12xcd2'],
 D:['a0bcx0d0','1ab3xc3d','ab4xc4d0','a2bxc2d2'],
 E:['a2b0xcd0','1a2xbc21','4ab4xcd0','a1b2cxd1'],
 F:['0ab0xc0d','ab3xc3d0','4abx4cd4','a0bx0cd0'],
 G:['ab1x4cd0','1abxc21d','a4bxc4d4','0abxc12d'],
 H:['4ab1xcd4','11abxc1d','a2b2xcd0','1a0bcxd4'],
 I:['a0b2xcd0','a12xbc2d','4abxc0d4','0a0bcxd2'],
 J:['4ab0xcd4','ab2xc2d0','a4bcx4d4','0a2bxc2d'],
 K:['a4bxcd04','1ab1xc2d','4a0bxcd4','a0bxc2d0'],
 L:['1ab0xc1d','a13bxc3d','4ab0x4cd','a4b2xcd4']
};
const returnJobs={
 A:['0ab2xcde','1abxc3de','4abcx4de','ab1xcde2'],
 B:['a4bcxd4e','1abcx1de','0abxc4de','a1bcxd0e'],
 C:['ab02xcde','a1bxcde3','ab1xc4de','a2bcx2de'],
 D:['ab4xcde0','1ab3xcde','a4bxcde4','ab2xcd2e'],
 E:['ab2cxde0','a1b2xcde','4abxcde0','ab1xc2de'],
 F:['ab0xcd4e','1abxcde1','a4bcxde4','0abxcde2'],
 G:['a1bcxde1','ab3xcde1','4abxc4de','ab4xcde2'],
 H:['ab04xcde','a1bxc1de','a2b0xcde','ab10xcde'],
 I:['0abxcd0e','ab2cxd4e','a0bxc4de','0abcx2de'],
 J:['ab0cxde4','ab2xcde2','a4bxc4de','a0bcxd2e'],
 K:['4abcxde0','a1bxcd1e','ab4cxd4e','0ab2xcd2e'],
 L:['a1b0xcde','ab13xcde','4abxcde4','ab0cx2de']
};
const testContact={route:1,sequence:2,resource:2,signal:3,social:2,memory:4,judgment:0,endurance:1,recovery:4};
function taskBeat(g,p,profile,progress,result){
 const {variant:v,lag,kind,item,second,lineage}=profile,family=g.demoFamily||p?.family||'route';
 const t=clamp((progress-lag)/(1-lag),0,.9999),cue=responsePath(profile);
 if(progress<lag)return 0;
 const split=(family==='endurance'?.26:family==='recovery'?.3:.34)+.012*((kind+v*3)%5);
 if(t<split)return +cue[Math.floor(t/split*cue.length)];
 const phase=(t-split)/(1-split);
 const seq=(second?returnJobs:jobs)[lineage][v];
 // One complete gesture per test with a short hold at the end.
 const raw=Math.min(.999,phase/.88);
 const beat=raw+(profile.temperament%5-2)*.026*Math.sin(Math.PI*raw);
 const step=seq[Math.floor(beat*seq.length)];
 if(step==='x'){
  if(family==='memory')return item?2:4;
  if(family==='judgment')return [4,0,2][result?.correct??1]??0;
  if(family==='social')return [2,1,0][result?.correct??1]??0;
  return testContact[family]??2;
 }
 if(phase>.88&&family==='recovery')return profile.temperament%2?0:4;
 if(phase>.84&&family==='memory'&&item)return v===2?4:2;
 if(phase>.86&&family==='judgment'&&result?.correct===0)return 4;
 if(step>='a'&&step<='e')return (second?14:5)+step.charCodeAt(0)-97;
 return Number(step);
}
function specimenMotion(c,i){
 const base=trialResponse(c,i),g=S.current,clip=tape47?.id===c.id?tape47:null,m=clip||g.module,profile=chamberProfile(c);
 if(specimenDead(c)||c.disabled)return {...base,pose:4};
 const replay=visualReplays.get(c.id),replaying=replay!==undefined&&time-replay<replaySeconds();
 const p=clip?.p??(S.phase==='trial'?protocol():null),running=!!clip||m?.status==='running';
 const progress=clamp(replaying?(time-replay)/replaySeconds():running?(m.elapsed||0)/(p?.duration||10):1,0,1);
 const {variant:v,kind,lag,tempo,item,signature}=profile;
 const phase=progress*(1.6+tempo+kind*.064)+lag,beat=phase%1;
 const condition=replaying&&m?.baseline?.[i]||c;
 const strained=condition.health<40||condition.fatigue>65||base.state==='distress';
 const hurt=!m?.released&&(m?.atRisk===i||(m?.results?.[i]?.quality<55&&p?.critical));
 const recovering=!running&&!replaying&&m?.status==='review';
 let pose=base.bank==='modes'?[2,2,3,4,2,4,2,0][base.frame]:[0,1,2,2,2,0,0,0][base.frame];
 if(running||replaying){
  pose=taskBeat(g,p,profile,progress,m.results?.[i]);
  if(progress>.55&&(hurt||strained))pose=beat<.52?3:4;
  if(progress>.94&&item&&!hurt)pose=v%2?0:2;
 }else if(recovering){
  // Preserve individual contact, fatigue and attention during the review, too.
  const since=Math.max(0,time-(m.visualReviewAt??-100)),notice=time-(attention.get(c)??-20);
  const support=m.results?.[i]?.marks?.[3]??25,calm=m.comforted===c.id||item;
  const cue=responsePath(profile),length=(2.3+lag*4)/tempo;
  const cycle=(since+v*1.87+lag*4)%(7.4+v*.63+lag*6);
  const cueTime=notice>=0&&notice<length?notice:cycle;
  const rest=calm?2:strained||support<=10?4:0;
  if(hurt&&since<.7+lag*4)pose=3;
  else if(cueTime<length)pose=+cue[Math.min(cue.length-1,Math.floor(cueTime*cue.length/length))];
  else if(since<1.4+lag*4)pose=calm?2:strained?4:[0,1,2,4][v];
  else pose=rest;
 }else{
  // Off-duty signals are staggered and tied to the individual, never to the shared clock alone.
  const t=(time*tempo+signature*1.73)%(8.5+v+kind*.17);
  const cue=responsePath(profile);
  pose=t<3.6?+cue[Math.floor(t*cue.length/3.6)]:t<4.2&&item?2:0;
  const notice=time-(attention.get(c)??-10);
  if(notice<1.8+lag)pose=strained?4:item?2:+cue[Math.floor(notice/(1.8+lag)*cue.length)];
 }
if(!running&&!replaying&&!recovering&&replyMotion?.c===c){
  const elapsed=(time-replyMotion.start)*tempo;
  const chain=replyMotion.film53?[0,...responsePath(profile),4,0]:
   replyMotion.gain?responsePath({...profile,second:!profile.second}):[0,3,4,4,0];
  if(elapsed>=0&&elapsed<2.5)pose=+chain[Math.floor(elapsed*chain.length/2.5)];
 }
 // A new, lineage-specific recognition drawing punctuates each take.
 const seen=replyMotion?.c===c&&replyMotion.gain;
 if(!running&&!replaying&&!recovering&&(m?.status==='setup'||m?.status==='audit')){
  const delta=seen?(time-replyMotion.start)*tempo:-1;
  const call=channel?.c===c?time-channel.started39:-1;
  if((delta>.26+lag&&delta<(replyMotion?.film53 ? .98 : replyMotion?.recall?1.98:1.32))||
    (call>.23+lag&&call<1.35+lag)||
    (!channel&&delta<0&&(time+signature*.37)%(12+kind*.57)<.85+lag))pose=19;
 }else if((running||replaying)&&!hurt&&progress>.26+lag*.3+v*.093&&progress<.39+lag*.3+v*.093){
  if(m.comforted===c.id||m.recall39?.id===c.id&&m.recall39.gain)pose=19;
 }
 if((running||replaying)&&!m.released){
  const hit=.18+(.07*v)+lag*.64;
  if((progress>hit&&progress<hit+.13&&m.circuit?.id!==c.id)||
     ((hurt||strained)&&progress>.66+lag*.5&&progress<.91))pose=21;
  // The clock is also used for the replay. Each recorded signal receives one response.
  if(m.circuit?.done&&m.circuit.id===c.id){
   const age=(progress*p.duration-m.circuit.at)*tempo-lag*.26;
   if(age>=0&&age<.94){
    const note=g.mail41?.id===c.id&&g.mail41.kind==='note';
    const path=m.circuit.success?(note?[19,19,19,2]:[[2,19,19,2],[19,19,1,1],[1,1,19,19],[4,2,2,19]][v]):[21,21,3,4];
    pose=path[Math.floor(age/.235)];
   }
  }
 }
 if((running||replaying)&&m.circuit?.mode==='lens'&&m.circuit.faces[i]&&!m.released){
  const plate=m.circuit,dt=progress*p.duration-plate.faces[i].start;
  if(dt>-.34&&dt<.68&&(!plate.done||plate.pick===i)){
   const chain=[[1,2,19,2],[0,19,19,4],[4,1,2,19],[3,2,19,1]][v];
   pose=chain[Math.min(3,Math.floor((dt+.34)/.255))];
  }
 }
 if(prefs.reduced)return {...base,pose:strained?4:0,travel:0,depth:0,angle:0,breath:0,flip:false};
 const wave=Math.sin(beat*Math.PI*2),arc=Math.sin(progress*Math.PI),direction=i<2?1:-1;
 const [travel,rise,tilt]=exertion(profile.style,beat);
 const hover=kind===1?.05:kind===0?.025:kind===7?.008:0;
 const alive=Math.sin(time*(1.38+tempo*.7)+signature);
 const drive=(running||replaying)?arc:0;
 return {...base,pose,flip:i>=2,travel:base.travel*.54+drive*travel*direction,depth:base.depth*.48+drive*(hover*(1+wave)+rise),
  angle:base.angle+drive*tilt,breath:base.breath+alive*(strained?.008:.004)};
}
// Body stays registered to its belt. Beats have independent anticipation, action and release.
const manners=['Wary','Curious','Impatient','Guarded','Tender','Defiant','Stoic','Uneasy','Distrustful','Proud','Withdrawn','Protective','Hopeful','Weary','Restless','Methodical','Candid'];
// Frame codes 5..8 are the actor's own four drawings, 0 is the common rest position.
const privateGestures={
 scratch:[3.25,[0,5,6,7,7,6,7,8,0]],look:[3.35,[0,6,6,0,7,8,8,5,0]],
 stretch:[2.7,[0,5,5,5,0]],smoke:[5.25,[0,6,6,7,7,7,6,8,8,8,0]],
 guard:[3.4,[0,5,5,6,6,5,0]],pray:[3.9,[0,7,8,8,8,7,0]],
 beard:[2.6,[0,5,6,5,6,0]],listen:[3.1,[0,7,8,8,7,0]]
};
const habitSheet=u=>u.routine.key.replace('routine','habit');
function actorReel(u){
 const i=permit(u).n-1;
 return i<6?{key:i<3?'intakeOne':'intakeTwo',row:i%3}:u.routine;
}
// Small, individual hesitations and pauses at the peak of a hand-drawn action.
function routineBeats(u,tense){
 const action=u.routine.action;
 const lingering=/photo|read|map|memor|inspect|study|watch|notebook|stare|letter|envelope|mirror/.test(action);
 const repeated=/rub|pick|tap|pull|twist|scratch|polish|dust|brush|clean|fidget/.test(action);
 const beats=lingering?[0,5,6,6,7,7,7,8,8,0]:repeated?[0,5,6,7,6,7,8,0]:tense?[0,5,6,7,7,8,0]:[0,5,5,6,7,7,8,8,0];
 return [(lingering?4.9:repeated?3.5:tense?2.95:3.8)*(.93+(u.stats.precision%17)*.01),beats];
}
// The second action has five hand-drawn frames of its own. Pauses follow what
// the resident is doing rather than a fixed row of gestures applied to the cast.
function individualBeats(u){
 const action=u.routine.other;
 const brisk=/wave|flip|toss|drum|hit|strike|ring|snap|shake|catch/.test(action);
 const inspect=/lamp|gaze|telescope|inspect|light|study|photo|binocular|watch|camera/.test(action);
 const route=brisk?[0,14,15,16,17,16,17,18,0]:inspect?[0,14,15,16,16,17,17,18,0]:[0,14,15,16,16,17,18,0];
 return [(brisk?2.98:inspect?4.48:3.8)*(.94+(u.stats.memory%12)*.01),route];
}
function reelAt(seq,progress,duration){
 const at=clamp(progress,0,1)*(seq.length-1),i=Math.floor(at),a=seq[i],b=seq[i+1]??a;
 return exposure(pathThrough(a,b),at-i,duration/(seq.length-1));
}
function actingTimes(u){
 const n=permit(u).n,tense=['Wary','Impatient','Uneasy','Distrustful','Restless'].includes(u.trait.en);
 return {tense,first:1.6+((n*7+u.stats.agency)%17)*.125,period:(tense?6.2:7.2)+(n*11%37)*.075};
}

// Glass intercom. Transient transport lives outside the save. Recorded intake
// and the one result per protocol belong to their resident/module, respectively.
let channel=null,channelKey='',replyMotion=null;

// A person's remark survives intake. Use the same take at the window and on the archive film.
function witness39(u){
 const n=permit(u).n-1;
 return ['witness'+Math.floor(n/30),n%30];
}
function form39(g,c){
 const n=g.lineage.charCodeAt(0)-65;
 return ['recognise'+Math.floor(n/6),(n%6)*4+(c.variant??c.slot)];
}
function still39([key,index]){
 const {file,width,height}=ART.assets.find(a=>a.id===key);
 const frame=ART.clips[key].isolatedFrames[index];
 const [x,y,w,h]=frame.source;
 const mask=frame.outline?'clip-path:polygon('+frame.outline.map(([u,v])=>100*u/w+'% '+100*v/h+'%').join(',')+');':'';
 return `<i aria-hidden="true" style="aspect-ratio:${w}/${h};--ratio:${w/h};background-image:url('${file}');background-size:${100*width/w}% ${100*height/h}%;background-position:${100*x/(width-w)}% ${100*y/(height-h)}%;${mask}"></i>`;
}
const recognition39={
 A:['Reaches past the fins|Vươn tay qua vây','Presses a hand to its chest|Đặt tay lên ngực','Lifts its chin to the light|Ngẩng cằm về phía đèn','Folds one fin back|Khép một bên vây'],
 B:['Grabs for the signal|Chụp lấy tín hiệu','Raises a palm to the visor|Giơ tay sát kính mũ','Lets both arms float|Buông hai tay lơ lửng','Tenses inside the suit|Gồng mình trong bộ đồ'],
 C:['Lifts a scoop to its ear|Nâng xẻng lên tai','Shields its face with both scoops|Che mặt bằng hai xẻng','Points its nose up|Hếch mũi lên cao','Opens both scoops|Dang hai cánh xẻng'],
 D:['Reaches out between notes|Với tay giữa hai nốt','Clutches its throat|Ôm lấy cổ họng','Fans out both sleeves|Xòe hai tay áo','Conducts an unseen choir|Chỉ huy dàn hợp xướng vô hình'],
 E:['Hooks a single talon|Móc một vuốt ra trước','Crosses its blades|Khép chéo hai lưỡi móng','Raises the faceplate|Ngẩng tấm mặt nạ','Draws back a claw|Thu một càng ra sau'],
 F:['Reaches around the air sac|Vươn tay vòng qua túi khí','Hugs its breathing sacs|Ôm chặt hai túi khí','Uncoils a narrow arm|Duỗi cánh tay khẳng khiu','Braces the air tubes|Ghì chặt ống thở'],
 G:['Reaches under the load|Vươn tay dưới kiện hàng','Cradles the upper body|Ôm lấy thân trên','Leans up against the straps|Rướn lên giữa dây đai','Pulls the harness taut|Kéo căng bộ đai'],
 H:['Arches its tail overhead|Uốn đuôi qua đầu','Crouches beneath the tail|Co người dưới đuôi','Sniffs the air|Hít ngửi không khí','Skims the floor|Trườn sát sàn'],
 I:['Reaches with the upper pair|Vươn đôi tay trên','Hides beneath its arms|Nấp dưới những cánh tay','Clasps hands beneath its chin|Chắp tay dưới cằm','Unfolds a second pair of arms|Mở rộng đôi tay thứ hai'],
 J:['Both heads lean closer|Hai đầu cùng nghiêng tới','Folds into the roots|Co người vào rễ','Looks up in two directions|Ngước nhìn hai hướng','One face turns away|Một mặt ngoảnh đi'],
 K:['Offers an open palm|Chìa lòng bàn tay','Curls both wrists|Co hai cổ tay','Sits up and listens|Ngồi thẳng lắng nghe','Bares its teeth|Nhe hàm răng'],
 L:['Extends its longest arm|Vươn cánh tay dài nhất','Bunches its eye stalks|Thu các cuống mắt','Spreads out its gaze|Đảo mắt ra hai bên','Points into the corridor|Chỉ ra hành lang']
};
// Reaction and live caption follow the same held frame, including when the selected bay changes.
function describe39(g,c,seen){
 const caption=$('#subjectCaption');
 const label=seen?X(...recognition39[g.lineage][c.variant??c.slot].split('|')):chamberProfile(c).detail;
 const name=g.lineage+'-'+(g.selected+1)+' · '+subject(c.id).name;
 if(caption.textContent!==name+label)caption.innerHTML='<b>'+E(name)+'</b>'+E(label);
}

function recognitionKey39(t){
 const seen=t.c.recall39,used=t.m.recall39;
 const label=seen?seen.gain?X('Recalled','Đã nhớ'):X('No match','Lệch ký ức'):used?X('Next test','Bài tiếp'):X('Recall','Gợi nhớ');
 const meter=seen?seen.gain?' +'+seen.gain:' ×':used?'':' ›';
 return `<button type="button" class="recallKey" data-action="recall39" ${used||seen?'disabled':''}>${label}${meter}</button>`;
}
function choices39(u){
 // Keep distractors and their positions consistent across reloads and language changes.
 const pool=DATA.subjects.filter(v=>v.batch===u.batch&&v.id!==u.id);
 const seed=permit(u).n*31+u.stats.memory*11;
 const other=pool.splice(seed%pool.length,1)[0];
 const list=[other,pool[(seed*7+3)%pool.length]];
 list.splice(seed%3,0,u);
 return list;
}
function recallTarget39(){
 const t=intercomTarget();
 if(!t?.c||t.c.recall39||t.m.recall39)return;
 return t;
}
function recall39(hint=false){
 const t=recallTarget39();
 if(!t||hint&&modalType!=='recall39')return;
 const {c,u,m}=t,g=S.current;
 if(!hint){manualPause=true;channel=null;channelPanel();play38('kit-radio',.74)}
 else{c.tape39=true;save();play38('folio',.7)}
 const gain=c.tape39?2:5;
 const title=X('Which words were theirs?','Họ từng nói câu nào?');
 modal(title,`<article class="memory39">
 <header><b>${E(u.name)} · ${u.id}</b><span>${E(lineage(g.lineage).name)} / ${g.lineage}-${c.slot+1}</span></header>
 <section><div class="reel39">
 <figure>${still39(witness39(u))}<figcaption>${X('INTAKE','TIẾP NHẬN')}</figcaption></figure>
 <figure>${still39(form39(g,c))}<figcaption>${X('PRESENT','HIỆN TẠI')}</figcaption></figure>
 </div><div class="choices39">${choices39(u).map((v,i)=>markupButton('pick39',`<b>0${i+1}</b><span>${E(P(v.wish))}</span>`,'quote39',`data-id="${v.id}" data-who="${u.id}"`)).join('')}</div></section>
 <footer><span>${X('One answer per test. A match adds '+gain+' to all four signals this test.','Mỗi bài đáp một lần. Đúng lời, cả bốn chỉ số bài này tăng '+gain+' điểm.')}</span>
 ${c.tape39?`<q>${E(P(u.wish))}</q>`:btn('hint39',X('Read transcript · +2','Xem bản ghi · +2'))}</footer>
 </article>`,'','recall39',true);
}
function pick39(el){
 const t=recallTarget39();
 if(!t||modalType!=='recall39'||t.u.id!==el.dataset.who)return;
 const {c,u,m}=t,who=el.dataset.id;
 if(!choices39(u).some(v=>v.id===who))return;
 const gain=who===u.id?(c.tape39?2:5):0;
 const record={id:u.id,gain,protocol:protocol().id};
 c.recall39=record;m.recall39=record;
 addJournal(u.name+' · '+record.protocol+' / '+(gain?'Remembered +'+gain:'No recognition')+' — '+u.wish.en,
  u.name+' · '+record.protocol+' / '+(gain?'Nhớ lại +'+gain:'Không nhận ra')+' — '+u.wish.vi,'decision');
 save();dismiss();manualPause=false;
 replyMotion={c,start:time,gain,recall:true};attention.set(c,time);
 reply38(c,!!gain);render();
 toast(E(u.name)+' · '+(gain?X('All signals +','Mọi chỉ số +')+gain:X('Their words were','Câu đúng')+' “'+E(P(u.wish))+'”'));
}
function witnessMotion39(u){
 if(prefs.reduced||papersOpen||portraitDeparture||deskReply)return;
 const calling=channel?.u===u&&!channel.c;
 const t=u.stats;
 const dt=calling?time-channel.started39:time-enteredBooth-.42;
 const wait=.04+(t.agency%12)*.018;
 const duration=calling?2.36:Math.min(actingTimes(u).first-.47-wait,1.32+(t.empathy%14)*.051);
 if(dt<wait||dt>duration+wait)return;
 const x=(dt-wait)/duration;
 const ramp=.19+t.stability%6*.016;
 const file=witness39(u)[0];
 if(!imageByKey(file))return;
 const curve=clamp(Math.min(x*1.14,(1-x)*.92)/ramp,0,1);
 const middle=imageByKey(file.replace('witness','anticipate'));
 const tail=imageByKey(file.replace('witness','reply43_'));
 const keys=middle&&tail?(x<.53?[0,40,39]:[0,40,41,39]):middle?[0,40,39]:[0,39];
 const parts=exposure(keys,curve,Math.max(.24,ramp*duration*.88));
 const rest=residentMotion(u,0,time);
 return {...rest,kind:'witness',parts,drop:.008*Math.sin(2*Math.PI*x)};
}

function knockCode(u){
 const code=(permit(u).n*73+19)&255;
 return Array.from({length:8},(_,j)=>(code>>j)&1);
}
function tapSound(long,u){
 play38(long?'pane-thud':'pane-tick',.87,.94+(u.stats.memory%9)*.017);
}
function intercomTarget(){
 if(mode!=='game'||papersOpen||!S)return;
 if(S.phase==='screen'&&!S.clearance&&!portraitDeparture){
  const u=currentSubject(),r=humanRecord(u);
  if(r.delivered50&&!r.decision&&!['reported','fit'].includes(r.status))return {u,record:r};
 }
 if(S.phase==='trial'&&S.current?.module?.status==='setup'){
  const g=S.current,c=g.candidates[g.selected];
  if(!c.disabled&&!specimenDead(c))return {u:subject(c.id),c,record:S.records[c.id],m:g.module};
 }
}
function pulseBars(seq,head=-1){
 return seq.map((k,j)=>`<i class="${k?'long':'short'}${head===j?' struck':''}"></i>`).join('');
}
function channelPanel(){
 const box=$('#contact37'),t=intercomTarget();
 if(!t||t.u!==channel?.u||channel.m!==t.m||channel.record!==t.record)channel=null;
 const id=t?[t.u.id,day().day,prefs.locale,t.m?.status,S.current?.protocolIndex,t.m?.link?.id,t.m?.link?.gain,t.record?.knocks,t.m?.recall39?.id,t.c?.recall39?.id,!!channel].join('/'):'';
 if(channelKey===id)return;
 const consolePanel=$('#tabletop .testBank');
 if(consolePanel)consolePanel.inert=!!channel?.c;
 channelKey=id;box.hidden=!t;
 if(!t){box.replaceChildren();return}
 const {u,c,m,record}=t,done=m?.link;
 box.className=(channel?'open ':'')+(c?'lab':'intake');
 const tag=c?`${S.current.lineage}-${c.slot+1}`:u.id;
 const recorded=record?.knocks;
 const gain=recorded?8:4;
 const title=c?X('Answer taps','Đáp nhịp'):recorded?X('Recorded','Đã ghi'):X('Record taps','Ghi nhịp');
 if(!channel){
  const who=done?subject(done.id):u;
  const note=done?done.gain?X(`Agency +${done.gain}`,`Tự chủ +${done.gain}`):X('No reply','Mất liên lạc'):u.name;
  box.innerHTML=`<button type="button" data-action="listen37" ${done?'disabled':''}><small>${E(done?who.name:tag)} · ${E(note)}</small><strong>${done?X('Channel closed','Đã ngắt'):title}</strong><span class="wave37">${pulseBars(knockCode(who))}</span></button>${c?recognitionKey39(t):''}`;
  return;
 }
 const keys=c?`<button data-action="echo37" data-index="0" disabled>• ${X('Short','Ngắn')}</button><button data-action="echo37" data-index="1" disabled>━ ${X('Long','Dài')}</button>`:'';
 box.innerHTML=`<div class="channelFace"><div class="id37">${portraitThumb(u)}</div><div><strong>${E(u.name)} · ${tag}</strong><small>${E(P(u.trait))} / ${E(u.district)}</small></div><button class="end37" data-action="hang37" aria-label="${X('Close','Đóng')}">×</button></div>
 <div class="message37" role="status"></div><div class="wave37"></div>
 <div class="keys37">${keys}<button data-action="listen37">${X('Replay','Nghe lại')}</button></div>`;
 channel.gain=gain;
 const start=c?S.current.protocolIndex%4:0;
 channel.seq=knockCode(u).slice(start,start+(c?(day().day>10?5:4):8));
 drawChannel();
}
function drawChannel(){
 const a=channel;if(!a)return;
 const box=$('#contact37'),end=a.pos>=a.seq.length,lab=!!a.c;
 const memory=lab&&!a.record?.knocks&&day().day>10&&!prefs.reduced;
 const note=!end?(memory?X('Memorise the pattern. You can replay it.','Nhớ nhịp gõ. Có thể nghe lại.'):X('Listen to the knocks…','Nghe nhịp gõ…')):lab?
 X(`Repeat the pattern · Agency +${a.gain} · One try per test`,`Gõ lại nhịp · Tự chủ +${a.gain} · Một lần mỗi bài`):
 X('Recorded. Matching these taps in the lab doubles the bonus.','Đã ghi. Đáp đúng ở phòng thử được gấp đôi điểm cộng.');
 box.querySelector('.message37').textContent=note;
 const wave=box.querySelector('.wave37');
 wave.innerHTML=pulseBars(a.seq,end?-1:a.pos);
 if(end&&memory)for(let i=a.input.length;i<a.seq.length;i++)wave.children[i].classList.add('pending37');
 if(!end)for(let i=a.pos+1;i<a.seq.length;i++)wave.children[i].classList.add('pending37');
 wave.setAttribute('aria-label',a.seq.map(v=>v?X('Long','Dài'):X('Short','Ngắn')).join(', '));
 for(let j=0;j<a.input.length;j++)wave.children[j].classList.add(a.input[j]===a.seq[j]?'right':'wrong');
 for(const b of box.querySelectorAll('[data-action=echo37]'))b.disabled=!end;
 box.querySelector('.keys37 button:last-child').disabled=!end;
}
function listen37(){
 const t=intercomTarget();if(!t||t.m?.link)return;
 channel={...t,started39:time,pos:-1,next:time+.13,input:[]};
 channelKey='*';channelPanel();
 if(t.c)attention.set(t.c,time);else arrivalStart=time+2.45;
}
function tickContact(){
 if(!channel||time<channel.next||manualPause||hiddenPause||!$('#modalLayer').hidden)return;
 const a=channel;if(a.pos>=a.seq.length)return;
 const t=intercomTarget();
 if(t?.u!==a.u||t.m!==a.m){channelPanel();return;}
 ++a.pos;
 if(a.pos<a.seq.length){
  const k=a.seq[a.pos];tapSound(k,a.u);
  a.next=time+(k?.41:.245)+(a.u.stats.memory%6)*.01;
 }else if(!a.c&&!a.record.knocks){
  a.record.knocks=true;save();
 }
 drawChannel();
}
function echo37(bit){
 const a=channel,t=intercomTarget();
 if(!a?.m||a.m!==t?.m||a.c!==t.c||a.m.link||a.pos<a.seq.length||![0,1].includes(bit))return;
 tapSound(bit,a.u);a.input.push(bit);drawChannel();
 if(a.input.length!==a.seq.length)return;
 const gain=a.seq.every((v,i)=>a.input[i]===v)?a.gain:0;
 a.m.link={id:a.c.id,gain};
 if(gain)addJournal(`${protocol().id} · ${a.u.name} returned the knocks on the glass. Agency +${gain}.`,`${protocol().id} · ${a.u.name} gõ đáp lên kính. Tự chủ +${gain}.`,'decision');
 replyMotion={c:a.c,start:time,gain};attention.set(a.c,time);reply38(a.c,gain>0);
 channel=null;save();render();
 toast(E(a.u.name)+' · '+(gain?X(`Recognised the rhythm. Agency +${gain}`,`Nhận ra nhịp gõ. Tự chủ +${gain}`):X('The rhythm broke. Try again next test.','Lệch nhịp. Thử lại ở bài sau.')));
}

function observeResident(){
 if(mode!=='game'||S?.phase!=='screen'||papersOpen||manualPause||portraitDeparture||prefs.reduced)return;
 const u=currentSubject(),r=humanRecord(u);
 if(r.decision)return;
 const {first,period}=actingTimes(u);
 const elapsed=time-arrivalStart;
 const current=residentMotion(u,elapsed);
 if(current.kind!=='idle'||deskReply)return;
 const next=elapsed<first?0:Math.floor((elapsed-first)/period)+1;
 arrivalStart=time-(first+period*next-.16);
}
function residentMotion(u,elapsed=time-arrivalStart,breathingClock=elapsed){
 const n=permit(u).n,t=u.stats,style=Math.max(0,manners.indexOf(u.trait.en)),speed=3+(t.stability%29)*.061;
 const phase=breathingClock*2*Math.PI/speed+u.review.offset;
 const breath=Math.sin(phase+.2*Math.sin(phase))*(.005+.00008*t.empathy);
 const quiet={frame:0,kind:'idle',breath,drop:0,chestScale:breath*.57,weight:0,beat:0};
 if(prefs.reduced)return {...quiet,breath:0,chestScale:0};
 const {first,period,tense}=actingTimes(u);
 if(elapsed<first)return quiet;
 const cycle=Math.floor((elapsed-first)/period),slot=Math.max(0,elapsed-first-period*cycle);
 const kind=u.gestures[cycle%u.gestures.length];
 // The familiar first shift uses its approved take first, then the alternate recording.
 const alternate=n<=6&&kind===['scratch',null,'look','stretch','guard','listen'][n-1]&&Math.floor(cycle/u.gestures.length)%2===1;
 const personal=kind===u.routine.action;
 const other=kind===u.routine.other;
 // Compact reels keep the two personal gestures alongside the portrait.
 if(portraitInfo(u).compact){
  const duration=(personal?3.35:1.9)*u.review.tempo;
  if(slot>=duration)return quiet;
  const progress=slot/duration;
  const parts=exposure(personal?[0,1,2,2,1,0]:[0,3,3,0],progress,duration);
  return {...quiet,kind,progress,parts,frame:parts.at(-1)[0],weight:1};
 }
 const special=personal||alternate?routineBeats(u,tense):other?individualBeats(u):privateGestures[kind];
 if(special){
  const [duration,frames]=special;
  if(slot>=duration)return quiet;
  const progress=slot/duration,parts=reelAt(frames,progress,duration);
  return {...quiet,kind,alternate,progress,frame:parts.at(-1)[0],parts,weight:1,drop:Math.sin(progress*Math.PI)*(kind==='stretch'?-.036:kind==='pray'?.026:.006)};
 }
 // Only the two opening residents share a cough, as specified by their scripts.
 const frame={cough:1,sneeze:3,read:4}[kind];
 if(!frame)return quiet;
 const pace=.9+(t.memory%31)/82+(style===13?.25:0);
 const duration=(frame===1?(n===1?1.45:2.22):frame===3?1.46:4.05)*pace;
 if(slot>=duration)return quiet;
 const progress=slot/duration,lead=[0,.29,.34,.42,.21][frame],out=[0,.31,.34,.32,.2][frame];
 const ramp=Math.min(progress/lead,(1-progress)/out);
 const weight=easeMotion(ramp);
 const pulse=(at,w)=>Math.exp(-(((progress-at)/w)**2));
 const cough=n===1?pulse(.4,.065):.75*pulse(.35,.05)+pulse(.56,.07);
 const sneeze=1.3*pulse(.52,.085)-.45*pulse(.31,.11);
 const read=.6+Math.sin(progress*Math.PI*(2+n%4))*.23;
 const drop=[0,.029*cough,0,.026*sneeze,.022*read][frame]*weight;
 const feature=n===1?'mabel':'henry';
 const featureRow=n===1?Number(kind==='cough'):Number(kind==='read');
 const beats=kind==='read'?[0,19,20,21,21,22,22,23,23,24,0]:
  kind==='sneeze'?[0,19,20,20,21,22,23,24,0]:n===1?[0,19,20,21,22,23,24,0]:[0,19,20,21,22,21,22,23,24,0];
 return {...quiet,frame,kind,weight,drop,progress,feature,featureRow,parts:exposure(beats,progress,duration)};
}

function portraitInfo(u){return ART.evidencePortraits[u.visualId??u.portrait];}
function imageByKey(key){
 const cached=images.get(key);
 if(cached){
  if(isTake(key)&&recentTakes.get(key)!==time){recentTakes.delete(key);recentTakes.set(key,time);}
  return cached;
 }
 const a=ART?.assets.find(a=>a.id===key);
 if(a&&!pendingImages.has(key)){
  const promise=loadImage(key,a.file).then(ok=>{
   if(ok&&isTake(key)){
    recentTakes.set(key,time);
    // Never retain the entire campaign's decoded RGBA sheets in RAM.
    while(recentTakes.size>(touchScreen.matches?10:18)){
     const oldest=recentTakes.keys().next().value;
     recentTakes.delete(oldest);images.delete(oldest);
    }
   }
   if(ok)pendingImages.delete(key);
   else setTimeout(()=>pendingImages.delete(key),5000);
  });
  pendingImages.set(key,promise);
 }
 return null;
}
const recentTakes=new Map();
const isTake=key=>/^(reply43_|brace43_|anticipate|alarm40L|witness|recognise|orient|mabel|henry|habit|routine|arc|lead|intake|instinct|line|response|flow|echo|tideBeats|undertow)/.test(key);
const pendingImages=new Map();
function bootAssets(){
 // Phones load portraits for the current queue on demand instead of decoding all 32 atlases.
 return ART.assets.filter(a=>/^(booth$|escort50$|warden|impactInk$|lab$|people|remains|review_)/.test(a.id)&&
  !(touchScreen.matches&&/^(people|warden|impactInk)/.test(a.id)));
}
function updateImmersion(dt){if(portraitDeparture&&!portraitDeparture.done&&(prefs.reduced||time>=portraitDeparture.end)){portraitDeparture.done=true;if(mode==='game')syncImmersive();}if(reactionCaption&&time>=reactionCaption.until){reactionCaption=null;if(mode==='game'&&S?.phase==='screen')render();}
 if(reactionCaption&&time<reactionCaption.until&&S?.phase==='screen'&&!intakeCue()&&currentSubject().id===reactionCaption.id)$('#subjectCaption').innerHTML=`<b>${E(currentSubject().name)}</b>${E(X(...reactionCaption.line))}`;if(S?.phase==='trial'&&S.current.module.status==='running'&&performance.now()-mentorTick>10000&&coachState()&&!coachState().hidden){coachState().hidden=true;updateCoach();}if(S&&mode==='game'&&!manualPause&&!hiddenPause&&$('#modalLayer').hidden){S.moralVoice??={cursor:0,clock:0,next:43,order:Array.from({length:20},(_,i)=>(i*7+3)%20)};const voice=S.moralVoice;voice.clock=(voice.clock??0)+dt;if(prefs.monologues!==false&&!papersOpen&&(voice.clock>=voice.next||thoughtPending!==null)&&!thoughtUntil&&performance.now()>=thoughtCooldownUntil&&(!$('#mentor').getClientRects().length||performance.now()-mentorTick>9000||thoughtPending!==null||S.phase==='processing')){voice.seen??=[];if(voice.seen.length>=20)voice.seen=[];const available=voice.order.filter(i=>!voice.seen.includes(i));const id=thoughtPending!==null&&!voice.seen.includes(thoughtPending)&&thoughtPending!==voice.last?thoughtPending:available.find(i=>i!==voice.last)??available[0];thoughtPending=null;voice.seen.push(id);voice.last=id;voice.cursor++;voice.next=voice.clock+48+(voice.cursor*13%31);showThought(id);save();}}
 if(thoughtUntil&&performance.now()>=thoughtUntil){$('#innerThought').hidden=true;thoughtUntil=0;}if(papersOpen||mode!=='game'||prefs.monologues===false)$('#innerThought').hidden=true;
 const face=$('#mentorFace');if(!$('#mentor').hidden){const talk=performance.now()-mentorTick<6500,f=prefs.reduced?0:talk?[0,1,2,1,3,2,4,1][Math.floor(performance.now()/190)%8]:[0,0,5,0,6,0,7,0][Math.floor(performance.now()/1400)%8];face.style.backgroundPosition=`${f%4*100/3}% ${Math.floor(f/4)*100}%`;}}
function showThought(id){const n=$('#innerThought');n.textContent=X(...THOUGHTS[id%20]);n.hidden=false;n.style.animation='none';void n.offsetWidth;n.style.animation='thoughtEightSeconds 8s linear forwards';thoughtUntil=performance.now()+8000;thoughtCooldownUntil=performance.now()+30000;}
function settings(){settingsBeforeImmersive();$('#vol-ambience').closest('.settingRow').insertAdjacentHTML('beforebegin',`<div class="settingRow"><label for="vol-music">${X("Music","Nhạc nền")}</label><input id="vol-music" data-pref="music" type="range" min="0" max="1" step=".05" value="${prefs.music??.42}"></div>`);$('#modalContent .fineprint').insertAdjacentHTML('beforebegin',`<div class="settingRow"><label for="moralVoice">${X('Ha’s inner monologue','Độc thoại nội tâm của Ha')}</label><input id="moralVoice" type="checkbox" data-pref="monologues" ${prefs.monologues!==false?'checked':''}></div>`);}


function firstShiftIntro(){return '<div class="firstLesson"><h3>INHALANT</h3><p>'+X('Read the pass in the middle. Open the registry on the right to compare. Check the lamp order. Mimics can carry perfect papers. Knock on the glass. Look for a small change in the face, ears, skin or hair.','Mở giấy nhân viên đưa ở giữa bàn. Chọn Sổ gốc bên phải, so ID và chạm ảnh để soi. Nhớ soi UV khi có lệnh. Kẻ giả dạng có thể mang giấy tờ thật. Gõ kính rồi tìm chi tiết lạ trên mặt, tai, da hoặc tóc.')+'</p></div>';}


const originalRackPlay=AudioRack.prototype.play;
AudioRack.prototype.play=function(name,bus='sfx'){if(name==='processing'){const variant=((day()?.day??0)+(S?.current?.lineage?.charCodeAt(0)??0))%2?'a':'b';const alarm=originalRackPlay.call(this,'panic43','distress');if(alarm){alarm.dataset.processing='true';alarm.dataset.level='.69';alarm.playbackRate=.82}const machinery=originalRackPlay.call(this,'processing-machinery-v4','sfx');if(machinery){machinery.dataset.processing='true';machinery.dataset.level='.48';machinery.volume*=.48;machinery.currentTime=S.current.processingElapsed||0;}const voice=originalRackPlay.call(this,'distress-v5-'+variant,'distress');if(voice){voice.dataset.processing='true';voice.currentTime=S.current.processingElapsed||0;}sound.update();return voice;}return originalRackPlay.call(this,name,bus);};

// The desk status follows a physical object without adding another permanent button row.
for(const name of ['pointerover','focusin'])$('#tabletop').addEventListener(name,e=>{const object=e.target.closest('.deskObject');if(object&&$('#deskHint'))$('#deskHint').textContent=object.dataset.hint;});




// Revision 0.6 evidence and scene
// Annotated evidence uses the capture's actual deviation. Rings never write a mark.
function intakeHints44(){return S?.phase==='screen'&&S.dayIndex===0&&day().day===1}
function differenceRegions(type,row,grade,u){
 if(!intakeHints44()||!grade)return [];
 const ring=(x,y,rx,ry)=>({x,y,rx,ry});
 if(type==='identity'){
  if(row===1)return [];
  if(row===2)return [ring(50,50,36,46)];
  if(row===3)return [ring(50,50,9,13)];
  if(!u.review.archiveFeature)return [ring(50,33,29,28)];
  const [,x,y,s]=u.review.archiveFeature;
  return [ring(x/2,y/1.68,s*.65+2,s*.75+2)];
 }
 return [];
}
function evidenceRings(type,row,grade,reference=false,u){const regions=differenceRegions(type,row,grade,u);if(!regions.length)return '';return `<svg class="differenceRings ${reference?'referenceRings':''}" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="${E(X('Circled comparison region','Vùng khác biệt được khoanh'))}">${regions.map(r=>`<ellipse cx="${r.x}" cy="${r.y}" rx="${r.rx}" ry="${r.ry}"/>`).join('')}</svg>`;}
// All coordinates are relative to the first, neutral frame of the resident's own reel.
function appearanceFault(u){
 const labels={mouth:['Mouth differs','Khác miệng'],hair:['Hair differs','Khác tóc'],face:['Facial mark differs','Khác dấu trên mặt'],eyes:['Eye shape differs','Khác hình mắt'],iris:['Iris colour differs','Khác màu mắt'],beard:['Facial hair differs','Khác râu'],nose:['Nose contour differs','Khác dáng mũi'],coat:['Clothing differs','Khác trang phục']};
 return X(...(labels[u.review.archiveFeature?.[0]]??['Different appearance','Khác ngoại hình']));
}
function irisInk(u,archive=false){
 return archive&&u.review.archiveFeature?.[0]==='iris'?'#427793':({Grey:'#89949c',Brown:'#8a4a26',Hazel:'#be8e3b',Green:'#5a873e'}[u.review.iris.en]||'#814328');
}

// Render the two eyes from the resident's own atlas frame. Keep the original
// silhouette, lash line, wrinkles, glasses and highlights at native resolution.

// Key light on upper-facing ink and a separate reflected light along the flank.
// Use the actual outline of each hand-drawn cel, including gaps between fingers.
const proofCache=new Map();
const reef37=['#8bd6cf','#afa8fc','#c9ce73','#ffb7ac','#fca96a','#7fd4b0','#ffaf7e','#9accec','#afce7e','#c3adff','#f1be87','#ff8863'];
function inkPrint(im,frame,line){
 const cached=proofCache.get(frame);
 if(cached){proofCache.delete(frame);proofCache.set(frame,cached);return cached}
 const [x,y,w,h]=frame.source;
 const plate=document.createElement('canvas');plate.width=w;plate.height=h;
 const pen=plate.getContext('2d');
 pen.drawImage(im,x,y,w,h,0,0,w,h);
 const edge=document.createElement('canvas');edge.width=w;edge.height=h;
 const rim=edge.getContext('2d');
 const size=Math.max(1,h/118);
 function bounce(offX,offY,color,opacity){
  rim.globalCompositeOperation='copy';rim.drawImage(im,x,y,w,h,0,0,w,h);
  rim.globalCompositeOperation='destination-out';rim.drawImage(im,x,y,w,h,offX,offY,w,h);
  rim.globalCompositeOperation='source-in';rim.fillStyle=color;rim.fillRect(0,0,w,h);
  pen.globalAlpha=opacity;pen.drawImage(edge,0,0);pen.globalAlpha=1;
 }
 pen.globalCompositeOperation='source-atop';
 const fill=pen.createLinearGradient(0,0,0,h);
 fill.addColorStop(0,'#ffbc5723');fill.addColorStop(.35,'#ffbc5700');
 fill.addColorStop(.64,'#14111900');fill.addColorStop(1,line?'#10132752':'#12132160');
 pen.fillStyle=fill;pen.fillRect(0,0,w,h);
 bounce(-size*1.36,-size*.3,line?reef37[line.charCodeAt(0)-65]:'#bd7455',.48);
 bounce(size*.6,size*1.6,'#ffca76',.57);
 if(proofCache.size>=64)proofCache.delete(proofCache.keys().next().value);
 proofCache.set(frame,plate);return plate;
}
let gaze37=null,hand37=null;
document.addEventListener('pointermove',event=>{
 if(S?.phase==='screen'&&!S.clearance&&!papersOpen){
  const b=el.canvas.getBoundingClientRect();
  hand37={x:clamp((event.clientX-b.left)/Math.max(1,b.width)*2-1,-1,1),time};
 }
},{passive:true});

// Visible outer ears, registered against each original neutral drawing (200 × 168).
// No ear defects on covered silhouettes. X and Y follow the pinna, not the eyes.
const ears47={
 1:[68,55],3:[142,51],7:[65,47],9:[70,49],10:[146,56],11:[67,56],12:[62,52],13:[140,51],15:[67,48],
 21:[66,61],23:[58,54],25:[136,55],27:[69,54],33:[143,45],35:[138,48],37:[68,47],39:[138,48],41:[69,47],
 43:[72,55],45:[73,54],47:[68,50],49:[139,60],51:[67,65],53:[145,69],54:[68,73],56:[76,71],58:[141,69],
 60:[65,73],61:[55,65],63:[68,69],64:[141,61],65:[55,72],66:[66,70],68:[152,67],70:[65,76],74:[43,51],
 76:[141,60],78:[59,61],79:[63,63],80:[69,66],81:[65,68],83:[140,56],84:[134,64],86:[53,60],87:[49,64],
 88:[57,57],92:[60,75],93:[53,68],94:[149,72],96:[50,69],97:[143,65],98:[146,71],99:[61,71],100:[51,70],
 101:[140,64],105:[64,72],106:[58,70],108:[51,75],109:[58,65],110:[61,71],113:[64,60],115:[60,67],117:[53,70],
 118:[54,67],119:[59,76],123:[50,76],126:[50,64],127:[63,68],129:[60,63],131:[62,66],133:[64,66],134:[67,64],
 135:[57,68],139:[50,69],140:[58,69],141:[61,70],144:[51,66],146:[55,65],148:[63,67],152:[54,64],153:[67,60],
 155:[67,72],157:[58,70],158:[59,63],160:[65,54],168:[72,37],170:[67,49]
};
const bare47=new Set([1,3,5,7,9,13,23,28,29,33,41,47,48,52,61,62,63,65,74,75,76,78,87,88,89,91,100,101,102,104,113,114,115,117,126,127,128,130,139,141,143,152,153,154,156,158,159,160,164,165,166,168,174]);

// IDs 1–18 remain valid in existing saves. The evidence is part of the portrait itself.
const marks47=[null,
 ['eye','drooping eyelid','một mí mắt sụp xuống'],['skin','mottled cheek','má nổi vệt bầm loang'],
 ['eye','one eye stretched open','một bên mắt mở căng'],['nose','flared nostril','một cánh mũi nở rộng'],
 ['nose','crooked bridge','sống mũi cong lệch'],['mouth','pinched lips','môi co rúm'],
 ['mouth','swollen lower lip','môi dưới sưng dày'],['ear','pointed ear rim','vành tai nhọn'],
 ['ear','sagging earlobe','dái tai chảy dài'],['hair','bleached lock','lọn tóc mất màu'],
 ['hair','raised temple tuft','tóc mai vểnh lên'],['skin','veins spreading under the eye','mạch máu tỏa dưới mắt'],
 ['skin','ash-grey cheek','gò má xám tái'],['expression','twitch under the eye','bọng mắt co giật'],
 ['expression','one-sided grin','cười nhếch một bên'],['brow','lifted eyebrow','một bên mày nhướng cao'],
 ['brow','knotted brow','đầu mày cau sát nhau'],['expression','jaw slipping sideways','hàm dưới trượt ngang'],
 ['eye','inward eye tilt','khóe mắt cụp vào trong'],['nose','lengthening nose','chóp mũi dài ra'],
 ['nose','shrunken nose','mũi teo ngắn'],['mouth','stretched mouth','miệng giãn ngang'],
 ['ear','flared outer ear','tai vểnh ra ngoài'],['hair','shifted hair part','ngôi tóc xô lệch'],
 ['skin','broken capillaries','mao mạch vỡ thành đốm'],['expression','lip curling in disgust','môi trên nhăn lại'],
 ['expression','chin pulled down','cằm trễ xuống'],['brow','outer brow dips','đuôi mày rũ xuống'],
 ['expression','uneven squint','hai mắt nheo lệch nhau'],['hair','receding hairline','đường chân tóc lùi lên']
];
const lenses48=new Set([13,16,37,49,51,57,72,73,81,96,122,130,151,162,173]);
const obscured48=new Set([33,68,70,76,90,91,97,104,105,125,126,155]);
function eligible47(u){
 const id=u.visualId,covered=[1,11,23,29,35,41,43,47,137,158,160,164,168,174].includes(id);
 return marks47.flatMap((v,i)=>{
  if(!i)return [];
  const family=v[0];
  if(family==='ear'&&!ears47[id])return [];
  if(family==='skin'&&[35,41,137,158,164,168,174].includes(id))return [];
  if(family==='hair'&&(bare47.has(id)||[34,77,90,112,120,161,172,173].includes(id)))return [];
  if(i===10&&[26,46,54,67,69,80,94,103,116,119,142,145,148,162,163,169,171].includes(id))return [];
  if(covered&&(family==='mouth'||[15,26].includes(i)))return [];
  if(covered&&[18,27].includes(i)&&![35,41,137,158,164,168,174].includes(id))return [];
  if((family==='eye'||family==='brow'||[14,29].includes(i))&&(lenses48.has(id)||obscured48.has(id)))return [];
  if(family==='brow'&&[1,3,5,23,28,47,57,63,83,88,89,109,135,148,166].includes(id))return [];
  if(family==='nose'&&(lenses48.has(id)||[70,90,120,149].includes(id)))return [];
  return [i];
 });
}
function cast47(chosen,dayNo,masks){
 const used=new Set(),families=new Set(),frequency=new Map();
 // Prefer unseen changes even between shifts, without forcing unsuitable parts onto a face.
 for(const batch of Object.values(S.masks46))for(const id of Object.values(batch))
  frequency.set(id,(frequency.get(id)||0)+1);
 // Give the most constrained portraits first pick. Prefer different evidence in each file.
 for(const u of chosen.slice().sort((a,b)=>eligible47(a).length-eligible47(b).length)){
  const list=shuffled(eligible47(u)).filter(i=>!used.has(i))
   .sort((a,b)=>(frequency.get(a)||0)-(frequency.get(b)||0));
  const fresh=list.filter(i=>!families.has(marks47[i][0]));
  const i=(dayNo===1?fresh.find(i=>[5,8,9,12,15,18,20,22,23,25].includes(i)):null)??fresh[0]??list[0];
  masks[u.id]=i;used.add(i);families.add(marks47[i][0]);
 }
}
// Personal timing and side are stable even if a save is opened in a different language.
const signatures47=new WeakMap();
function signature47(u){
 if(signatures47.has(u))return signatures47.get(u);
 const n=Number(u.id.slice(-3)),id=u.mask46||0;
 const seed=(n*137+id*59)%191;
 const pattern={seed,side:seed%2?1:-1,delay:.12+(seed%13)*.024,tempo:.87+(seed%17)*.019};
 signatures47.set(u,pattern);return pattern;
}

function response47(u){
 if(!papersOpen||desk45?.id!==u.id||desk45.knock==null)return 0;
 if(prefs.reduced)return 1;
 const {delay,tempo,seed}=signature47(u);
 const repeat=(desk45.knocks-1)%3;
 const t=(time-desk45.knock-delay)*(tempo+.055*repeat);
 if(t<0||t>2.62)return 0;
 const pulse=(center,width)=>Math.exp(-(((t-center)/width)**2));
 // Time the contraction to the feature. Tiny twitches recover much faster than changes of colour.
 const family=marks47[u.mask46]?.[0];
 const echo=.64+.04*(seed%8),hold=.22+.025*(seed%6);
 switch(family){
  case 'eye':return Math.min(1,pulse(.25,.15)+echo*pulse(.73+.09*repeat,.21));
  case 'ear':return Math.min(1,pulse(.44,hold)+.5*pulse(1.1,.17));
  case 'mouth':return Math.min(1,pulse(.78,hold+.18)+.44*pulse(1.47,.18));
  case 'skin':return pulse(1.07,.66);
  case 'hair':return pulse(.58,hold+.26);
  case 'brow':return Math.min(1,pulse(.35,.25)+echo*pulse(.86,hold));
  case 'nose':return Math.min(1,pulse(.48,.27)+echo*pulse(1.23,.32));
  default:
   switch((seed+repeat)%4){
    case 0:return pulse(.83,.47);
    case 1:return Math.min(1,pulse(.33,.19)+echo*pulse(1.03,hold));
    case 2:return Math.min(1,pulse(.29,.15)+echo*pulse(.6,.18)+.44*pulse(1.08,.21));
    default:return pulse(1.14,.5);
   }
 }
}
function knock47(u){
 const d=desk45;
 if(time-(d.knock??-10)<(prefs.reduced?1:5.2))return;
 d.light=true;d.notice='';d.pin=null;d.knock=time;d.echo=-1;d.knocks=(d.knocks||0)+1;
 const record=humanRecord(u);
 if(!record.knocks){record.knocks=true;save()}
 play38('pane-thud',.74,.94+u.stats.memory%9*.016);
}
function deskMotion47(u){
 if(!papersOpen||!desk45||u.id!==desk45.id||portraitDeparture)return null;
 if(!prefs.reduced&&deskReply?.id===u.id&&deskReply.start>=(desk45.knock??-20))return humanMotion(u);
 const rest=residentMotion(u,0,time),dt=time-(desk45.knock??-20);
 if(dt<0||dt>5.2)return rest;
 const beat=Math.floor((dt-.32)/.52);
 if(beat>=0&&beat<6&&beat>desk45.echo){
  desk45.echo=beat;
  tapSound(knockCode(u)[beat],u);
  const led=desk45.led52?.children[beat];
  if(led&&!prefs.reduced)led.animate([{background:'#fff',boxShadow:'0 0 1cqh #fff7c7'},{background:'#fbc770'}],{duration:340});
 }
 if(prefs.reduced)return rest;
 const {delay,tempo,seed}=signature47(u);
 const personal=(seed+desk45.knocks)%2===0;
 const [span,route]=personal?individualBeats(u):routineBeats(u,actingTimes(u).tense);
 const length=clamp(span*.83/tempo,1.8,3.45),progress=clamp((dt-delay-1.12)/length,0,1);
 // Catch a gesture halfway, hesitate, or pull away quickly. Keep authored pose order intact.
 const p=progress+Math.sin(Math.PI*progress)*[.08,-.09,.064,-.045,0][seed%5]
    +Math.sin(2*Math.PI*progress)*[0,.06,-.05,.085][(seed+desk45.knocks)%4];
 if(p<=0||p>=1)return rest;
 const frames=portraitInfo(u).compact?exposure(personal?[0,3,3,0]:[0,1,2,2,1,0],p,length):reelAt(route,p,length);
 return {...rest,parts:frames,alternate:!personal,kind:personal?u.routine.other:u.routine.action,progress:p,weight:1,
  drop:(seed%3-1)*.012*Math.sin(p*Math.PI)};
}


// Register short movements in the same 200 x 168 coordinate system as the artist's landmarks.
// Build a sparse displacement / pigment map once, then sample the current gaze frame.
// In particular no foreign pupils, teeth, circles or highlights are painted over the face.
function compileMask48(u,frame){
 const {width:w,height:h}=frame,src=frame.data,tmp=new Uint8ClampedArray(src.length);
 const id=u.mask46,[x,y,x2,y2,r,lip,patch]=portraitInfo(u).face;
 const {seed,side}=signature47(u),dir=patch===0?1:patch===1?-1:side;
 const cx=(x+x2)/2,cy=(y+y2)/2,gap=x2-x,span=lip-cy;
 const ex=dir>0?x2:x,ey=dir>0?y2:y,nose=cy+.59*span;
 const [earX,earY]=ears47[u.visualId]||[cx+dir*gap,cy+8],out=earX<cx?-1:1;
 const sx=w/200,sy=h/168,steps=[],age=clamp(S.dayIndex/23,0,1);
 const rest=(1-.46*age)*(.92+(seed%9)*.017);
 const pulse=.29+.17*(seed%6)/5;
 const family=marks47[id][0];
 const speck=(a,b)=>{const q=Math.sin(a*12.9898+b*78.233+seed)*43758.5453;return q-Math.floor(q)};
 // Offsets are in landmark units. The compact falloff pins the surrounding ink in place.
 function field(px,py,rx,ry,fn){
  for(let j=Math.max(0,Math.floor((py-ry)*sy));j<Math.min(h,(py+ry)*sy);j++){
   for(let i=Math.max(0,Math.floor((px-rx)*sx));i<Math.min(w,(px+rx)*sx);i++){
    const a=((i+.5)/sx-px)/rx,b=((j+.5)/sy-py)/ry,d=a*a+b*b;
    if(d>=1)continue;
    const lateral=out*((i+.5)/sx-earX);
    const pin=family==='ear'?clamp((lateral+10)/10,0,1):1;
    const weight=(1-d)**2*(1+2*d)*pin*pin*(3-2*pin),q=4*(j*w+i);
    const [dx,dy,red=0,green=0,blue=0]=fn(a,b,speck(i,j),q);
    const color=weight*clamp((src[q]+src[q+1]-18)/95,0,1);
    steps.push(i,j,q,dx*sx*weight,dy*sy*weight,red*color,green*color,blue*color);
   }
  }
 }
 const cheek=(fn)=>field(ex-dir*.04*gap,ey+span*.50,gap*.38,span*.46,fn);
 const mouth=(fn)=>field(cx,lip,gap*.69,span*.45,fn);
 const bridge=(fn)=>field(cx,nose,gap*.54,span*.49,fn);
 const root=cx+dir*gap*.44;
 switch(id){
  case 1:field(ex,ey,r*2.62,r*1.84,(a,b)=>[0,r*(.92*b-.18),-14,-19,-12]);break;
  case 2:cheek((a,b,n)=>{
   const m=.74+.32*Math.sin(a*9+b*3+seed)*Math.cos(b*8)+.45*n;
   return [0,0,-36*m,-52*m,-33*m]});break;
  case 3:field(ex,ey,r*2.76,r*2.25,(a,b)=>[-.39*r*a,-.68*r*b,8,4,0]);break;
  case 4:field(cx+dir*gap*.17,nose,gap*.41,span*.37,(a,b)=>[-dir*4.2-2*a,2,-7,-16,-11]);break;
  case 5:bridge((a,b)=>[-dir*(5.4-4*b),1.4*a]);break;
  case 6:mouth((a,b)=>[10*a,2*b,-9,-13,-6]);break;
  case 7:mouth((a,b)=>[0,-4.25*b-1.2,-7,-16,-11]);break;
  case 8:field(earX+out*3,earY-6,18,18,(a,b)=>[-out*3.8,5.1-1.6*b]);break;
  case 9:field(earX,earY+6,16,21,(a,b)=>[out*1.2,-6.2-1.7*b]);break;
  case 10:field(root,cy*.43,gap*.4,cy*.41,(a,b,n,q)=>{
   const lock=Math.exp(-5*(a+.27*dir*b+.13*Math.sin(seed+b*5))**2);
   const shine=lock*(.71+.45*n)*clamp((220-src[q])/100,0,1)*clamp(src[q]/20,.18,1);
   return [dir*1.6,1.2,117*shine,102*shine,78*shine]});break;
  case 11:field(cx+dir*gap*.94,cy*.5,gap*.52,cy*.48,(a,b)=>[-dir*5.4,6-1.5*dir*a]);break;
  case 12:cheek((a,b,n)=>{
   const lane=a+.24*Math.sin(b*5+seed)+.06*Math.sin(14*b)+.09*n;
   const branch=Math.min(Math.abs(lane),Math.abs(lane+.55*Math.max(0,b+.44)),Math.abs(lane-.9*Math.max(0,b+.15)));
   const m=.28+.96*Math.exp(-95*branch*branch);
   return [0,0,-45*m,-69*m,-42*m]});break;
  case 13:cheek((a,b,n)=>[0,-.9,-52-12*n,-22,5]);break;
  case 14:field(ex,ey+r*.92,r*2.5,r*1.62,(a,b)=>[dir*2*a,3.4*(1+b),-19,-25,-13]);break;
  case 15:field(cx+dir*gap*.26,lip,gap*.43,span*.44,(a,b)=>[-dir*3.4,5.7-2*b]);break;
  case 16:field(ex,ey-r*1.58,r*2.77,r*1.62,(a,b)=>[0,3.85-.86*b]);break;
  case 17:field(cx,cy-r*1.48,gap*.7,r*2.1,(a,b)=>[10*a,-3.8+3*Math.abs(a)]);break;
  case 18:field(cx,lip+4,gap*.93,span*.75,(a,b)=>[-dir*7,-1.8]);break;
  case 19:field(ex,ey,r*2.88,r*1.97,(a,b)=>[-dir*1.4,r*.84*a*dir]);break;
  case 20:bridge((a,b)=>[3.6*a,-4.8-1.5*b]);break;
  case 21:bridge((a,b)=>[4.1*a,4.6+1.3*b]);break;
  case 22:mouth((a,b)=>[-8.5*a,1.4]);break;
  case 23:field(earX,earY,22,24,(a,b)=>[-out*5.75-1.8*a,-1.8*b]);break;
  case 24:field(cx,cy*.35,gap*.92,cy*.53,(a,b)=>[-dir*9.6,2.7*a]);break;
  case 25:cheek((a,b,n)=>{
   const m=.25+1.15*speck(Math.floor(9*a+b),Math.floor(7*b-a))**4+.19*n;
   return [0,0,-35*m,-61*m,-45*m]});break;
  case 26:field(cx+dir*4,lip-3,gap*.52,span*.43,(a,b)=>[dir*1.5,4.6-2.5*b,-4,-13,-8]);break;
  case 27:field(cx,lip+8,gap*.81,span*.76,(a,b)=>[4*a,-6.4-2*b]);break;
  case 28:field(ex+dir*r,ey-r*1.28,r*2.68,r*1.68,(a,b)=>[dir*1.3,-3.85-1.25*dir*a]);break;
  case 29:
   field(ex,ey,r*2.5,r*1.85,(a,b)=>[1,r*.76*b]);
   field(dir>0?x:x2,dir>0?y:y2,r*2.5,r*1.85,(a,b)=>[-1,-r*.51*b]);break;
  case 30:field(root,cy*.46,gap*.55,cy*.4,(a,b)=>[dir*3,6.1-1.3*b]);break;
 }
 const map=new Float32Array(steps);
 return (data,beat)=>{
  tmp.set(data);
  const k=rest+pulse*beat*(1-.32*age)*(family==='hair'?.24:family==='ear'?.74:1);
  for(let t=0;t<map.length;t+=8){
   const q=map[t+2],xx=clamp(map[t]+k*map[t+3],0,w-1.001),yy=clamp(map[t+1]+k*map[t+4],0,h-1.001);
   const ix=xx|0,iy=yy|0,fx=xx-ix,fy=yy-iy,base=(iy*w+ix)*4;
   for(let c=0;c<4;c++){
    const l=base+c,m=l+4*w;
    const a=tmp[l]+fx*(tmp[l+4]-tmp[l]),b=tmp[m]+fx*(tmp[m+4]-tmp[m]);
    data[q+c]=a+fy*(b-a)+(c===3?0:k*map[t+5+c]);
   }
  }
 };
}
function boothFace(u,frame,im){
 if(gaze37?.u!==u){
  const canvas=document.createElement('canvas');
  gaze37={u,canvas,update:portraitRig(canvas,u,false,inkPrint(im,frame)),last:time,x:0};
 }
 const g=gaze37;
 const n=permit(u).n,temper=u.stats.agency/100;
 const age=time-enteredBooth,cycle=2.55+(u.stats.stability%32)/10;
 const moment=(age+u.review.offset)%cycle;
 const follow=hand37&&time-hand37.time<1.6&&age>.32;
 const glance=moment<.42+temper*.7?(Math.floor((age+u.review.offset)/cycle+n)%2?1:-1):0;
 const target=prefs.reduced||papersOpen?0:channel?.u===u?1.9:follow?hand37.x*(1.65+temper*1.9):glance*(1.2+temper);
 g.x+=(target-g.x)*(1-Math.exp(-clamp(time-g.last,0,.05)*(10+temper*8)));
 g.last=time;
 const reflex=prefs.reduced?0:channel?.u===u?23:Math.round(5+5*Math.sin(time*1.6+n));
 const look=Math.round(g.x*10)/10;
 g.update(look,reflex);
 
 return g.canvas;
}
function boothBeacon(win,at,ink){
 const {x,y,w,h}=win;
 const shade=ctx.createRadialGradient(x+w*at,y+h*.3,h*.04,x+w*at,y+h*.4,h*.82);
 shade.addColorStop(0,ink+'2f');shade.addColorStop(.5,ink+'10');shade.addColorStop(1,'#100e19a6');
 ctx.fillStyle=shade;ctx.fillRect(x,y,w,h);
}

function portraitRig(canvas,u,archive=false,live=null){
 const p=portraitInfo(u),clip=ART.clips[p.sheet];
 const [sx,sy,w,h]=clip.isolatedFrames[p.row*clip.columns].source;
 const [x,y,x2,y2,r,,patch]=p.face;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 const flaw=archive?u.review.archiveFeature:null;
 const tint=irisInk(u,archive).slice(1).match(/../g).map(v=>parseInt(v,16));
 const bones=[[x,y],[x2,y2]].map(([cx,cy],i)=>({cx,cy,i})).filter(b=>b.i!==patch);
 let deform,source,frame,now=[0,0,0],target=now.slice(),job=0,last=0;
 function paint(){
  const data=frame.data;
  data.set(source);
  // Short arcs along each eye's horizontal axis, with both corners pinned.
  for(const {cx,cy,i} of bones){
   const gaze=now[i]/4.5,reflex=now[2]/100;
   const rx=r*w/200,ry=r*h/168,px=cx*w/200,py=cy*h/168;
   const squint=flaw?.[0]==='eyes'&&i===0;
   const size=.34-.17*reflex;
   for(let j=Math.max(0,Math.floor(py-ry*1.42));j<Math.min(h,py+ry*1.42);j++){
    for(let k=Math.floor(px-rx*2.25);k<px+rx*2.25;k++){
     const dx=(k+.5-px)/rx,dy=(j+.5-py)/ry;
     const edge=clamp(1-Math.pow(dx/2.18,2)-Math.pow(dy/1.25,2),0,1);
     if(!edge)continue;
     const q=(j*w+k)*4;
     const off=dx-gaze*.46;
     const dist=Math.hypot(off,dy);
     const local=clamp((1.16-dist)*1.85,0,1);
     const fromX=k-rx*gaze*.46*edge+rx*off*reflex*.62*local;
     const fromY=j+ry*dy*(reflex*.62*local+(squint?1.42*edge:0));
     const ix=Math.floor(fromX),iy=Math.floor(fromY),tx=fromX-ix,ty=fromY-iy;
     const src=(iy*w+ix)*4;
     const ring=clamp((.9-dist)*5,0,1)*clamp((dist-size)*6,0,1);
     const pigment=ring*(flaw?.[0]==='iris'?.98:.31);
     for(let ch=0;ch<3;ch++){
      const n=src+ch;
      const a=source[n]*(1-tx)+source[n+4]*tx,b=source[n+4*w]*(1-tx)+source[n+4*w+4]*tx;
      let original=a*(1-ty)+b*ty;
      const shade=.46+.48*original/180+.26*dy;
      const light=clamp((169-source[q])/70,0,1)*clamp((dy+.83)*3,0,1);
      original+=(tint[ch]*shade-original)*pigment*light;
      data[q+ch]=original;
     }
    }
   }
  }
  if(deform)deform(data,Math.round(response47(u)*32)/32);
  ctx.putImageData(frame,0,0);
 }
 function prepare(im){
  if((!canvas.isConnected&&!live)||!im)return;
  canvas.width=w;canvas.height=h;
  if(live)ctx.drawImage(live,0,0);
  else ctx.drawImage(im,sx,sy,w,h,0,0,w,h);
  frame=ctx.getImageData(0,0,w,h);source=new Uint8ClampedArray(frame.data);
  if(flaw){
   const [kind,fx,fy]=flaw;
   // The archive has different facial proportions or hair pigment.
   if(['nose','mouth','hair'].includes(kind)){
    const center=kind==='hair'?(x+x2)/2:fx;
    const height=kind==='hair'?Math.min(y,y2)-11:kind==='mouth'?12:17;
    const width=kind==='hair'?70:kind==='mouth'?25:18;
    for(let j=0;j<h;j++)for(let k=0;k<w;k++){
     const xx=k*200/w-center,yy=j*168/h-(kind==='hair'?0:fy);
     const weight=clamp((1-(xx/width)**2-(yy/height)**2)*1.4,0,1);
     if(!weight)continue;
     const q=(j*w+k)*4;
     if(kind==='hair'){
      const tone=frame.data[q],f=weight*clamp((148-tone)/110,0,1);
      source[q]+=f*72;source[q+1]+=f*30;source[q+2]+=f*11;
     }else{
      const ix=k+weight*xx*w/200*(kind==='mouth'?.71:-.42);
      const iy=j+weight*h/168*(kind==='mouth'?Math.abs(xx)*.46-1:yy*-.16);
      const a=Math.floor(ix),b=Math.floor(iy),s=(b*w+a)*4,tx=ix-a,ty=iy-b;
      for(let m=0;m<3;m++){
       const z=s+m,d=frame.data;
       source[q+m]=((1-tx)*d[z]+tx*d[z+4])*(1-ty)+((1-tx)*d[z+w*4]+tx*d[z+w*4+4])*ty;
      }
     }
    }
   }
  }
  if(!archive&&u.mask46)deform=compileMask48(u,frame);
  paint();canvas.classList.add('ready');
 }
 const im=live||imageByKey(p.sheet);
 if(im)prepare(im);else pendingImages.get(p.sheet)?.then(()=>prepare(images.get(p.sheet)));
 if(live||!archive&&canvas.closest('#checkpoint45')){
  let previous=-1,lastGaze,lastReflex;
  return (gaze,reflex)=>{
   if(!frame)return;
   const beat=Math.round(response47(u)*32)/32;
   if(previous===beat&&lastGaze===gaze&&lastReflex===reflex)return;
   previous=beat;lastGaze=gaze;lastReflex=reflex;
   const {side,seed}=signature47(u);
   const elapsed=time-(desk45?.knock??-20);
   const turn=seed%4===0?Math.cos(elapsed*3.4):seed%4===1?.3:seed%4===2?-1:1;
   const offset=prefs.reduced?0:side*beat*(2.2+seed%7*.27)*turn;
   now=[gaze+offset,gaze+offset,reflex+(prefs.reduced?0:beat*(14+seed%13))];paint();
  };
 }
 function update(ms){
  job=0;if(!canvas.isConnected||$('#modalLayer').hidden)return;
  let moving=false;
  const dt=clamp(ms-last,1,50);last=ms;
  now=target.map((v,i)=>{
   const d=v-now[i];if(Math.abs(d)<.015)return v;
   moving=true;return now[i]+d*(1-Math.exp(-dt/(i===2?120:42)));
  });
  if(frame)paint();
  if(moving)job=requestAnimationFrame(update);
 }
 return (left,right,contraction)=>{
  target=[left??target[0],right??target[1],contraction??target[2]];
  if(!job){last=performance.now();job=requestAnimationFrame(update)}
 };
}
function featureInk(u){
 if(!['face','beard','coat'].includes(u.review.archiveFeature?.[0]))return '';
 const [kind,x,y,s,x2,y2]=u.review.archiveFeature;
 const artwork={
  face:'<path d="M-7-12L3 1L6 14L-3 4Z" fill="#933b2a"/><path d="M-7-3L0-7M-4 3L4-2M0 9L7 5" stroke="#38170f" stroke-width="1.4"/>',
  beard:'<path d="M0-4C-3-8-9-3-12 3Q-10 5-6 2L-8 5L-2 3L0-1L2 3L8 5L6 2Q10 5 12 3C9-3 4-8 0-4Z"/><path d="M-10 2L-6-2M-6 1L-3-3M5 0L3-3M10 2L7-2" stroke="#93674e" stroke-width=".65"/>',
  coat:'<path d="M-10-11L10-11L10 3Q8 9 0 13Q-8 9-10 3Z" stroke="#170b08" stroke-width="2" fill="#b1472b"/><path d="M0-9L2-3L8-3L3 1L5 7L0 3L-5 7L-3 1L-8-3L-2-3Z" fill="#f6c768"/>'
 };
 const insert=(cx,cy)=>`<g transform="translate(${cx} ${cy}) scale(${s/11})" fill="#24140f">${artwork[kind]}</g>`;
 return `<svg class="featureInk" viewBox="0 0 200 168" preserveAspectRatio="none" aria-hidden="true">${insert(x,y)}${x2?insert(x2,y2):''}</svg>`;
}
function portraitThumb(u,archive=false){
 const p=portraitInfo(u),a=ART.assets.find(a=>a.id===p.sheet),[x,y,w,h]=ART.clips[p.sheet].isolatedFrames[p.row*ART.clips[p.sheet].columns].source;
 return `<div class="portraitThumb" data-subject="${u.id}" role="img" aria-label="${E(u.name)}" style="--portrait-ratio:${w/h};background-image:url('${p.file}');background-size:${100*a.width/w}% ${100*a.height/h}%;background-position:${100*x/(a.width-w)}% ${100*y/(a.height-h)}%"><canvas class="eyeInk" aria-hidden="true"></canvas>${archive?featureInk(u):''}</div>`;
}
function nexusSeal(grade){
 if(grade===3)return '<span class="vacantSeal"></span>';
 return `<svg class="nexusSeal ${grade===1?'fadedSeal':''}" viewBox="0 0 100 100" aria-hidden="true">
 <g fill="none" stroke="currentColor"><circle cx="50" cy="50" r="46" stroke-width="4"/><circle cx="50" cy="50" r="40" stroke-width="1.8"/><circle cx="50" cy="50" r="35" stroke-width="2" stroke-dash="2 3"/></g>
 <path fill="currentColor" fill-rule="evenodd" d="M50 19C33 19 22 29 23 44L27 56L26 63L38 66L39 77L61 77L62 66L74 63L73 56L77 44C78 29 67 19 50 19ZM31 41Q41 39 47 48Q44 59 34 55Q29 52 31 41ZM69 41Q59 39 53 48Q56 59 66 55Q71 52 69 41ZM50 53L45 64L50 62L55 64ZM42 70V78H45V70ZM49 70V78H51V70ZM55 70V78H58V70Z"/></svg>`;
}
function identityArt(row,grade,u,ref){
 const actual=u.review.tests.identity[row],marked=ref?actual:grade;
 if(row===0){
  const overlay=ref?evidenceRings('identity',0,actual,false,u):'';
  return `<div class="photoEvidence"><div class="portraitExam">${portraitThumb(u,ref)}${overlay}</div></div>`;
 }
 const sheet=ART.assets.find(a=>a.id==='review_identity'),top=sheet.rowsY[row-1]+1,h=sheet.rowsY[row]-top-1;
 const imageStyle=col=>`background-image:url('${sheet.file}');background-size:400% ${100*sheet.height/h}%;background-position:${col*100/3}% ${100*top/(sheet.height-h)}%`;
 const guide=row===1?'':evidenceRings('identity',row,marked,ref,u);
 let body='',style='';
 if(row===1||row===2&&grade===2)style=imageStyle(0);
 else if(row===2)body=nexusSeal(grade);
 else{
  const n=permit(u).n;
  const branch=grade?'<svg class="featureInk" viewBox="0 0 443 291" preserveAspectRatio="none"><path d="M209 143Q222 156 239 140" stroke="#210f07" fill="none" stroke-width="6" stroke-linecap="round"/></svg>':'';
  body=`<span class="ridgeScan" style="${imageStyle(n%2?0:2)};transform:rotate(${n%17-8}deg) scaleX(${n%3===1?-1:1})">${branch}</span>`;
 }
 return `<div class="evidenceArt idArt idArt${row}" style="--cell-ratio:${sheet.width/4/h};${style}">${body}${guide}</div>`;
}

// Decode each resident's saved performance bands into stable instrument readings.
function clinicalSeed(u,k,row){
 return (permit(u).n*1000003+7919*row+104729*TESTS.indexOf(k)+u.stats.precision*41+u.stats.stability*17)>>>0;
}
function clinicalRandom(seed){
 return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
}
function clinicalReading(u,k,row,ref=false){
 const c=RULES.types[k].criteria[row],range=c.ranges[u.review.tests[k][row]];
 const value=ref?(c.ranges[0][0]===0?0:c.ranges[0][1]):range[0]+Math.floor(clinicalRandom(clinicalSeed(u,k,row))()*(range[1]-range[0]+1));
 const grade=c.ranges.findIndex(([lo,hi])=>value>=lo&&value<=hi);
 return {value,grade,unit:c.unit,label:value+c.unit};
}
// Give each participant a different stimulus AND a distinct response, including wrong answers.
// Use a fixed roster order, so reloading or shuffling arrivals never changes the exercise.
let recallDeck;
function recallCards(u){
 if(!recallDeck){
  recallDeck=new Map();
  const printed=new Set(),answered=new Set();
  for(const person of DATA.subjects){
   const random=clinicalRandom(clinicalSeed(person,'retina',2)),correct=clinicalReading(person,'retina',2).value;
   const order=[0,1,2,3];
   for(let i=3;i>0;i--){const j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
   for(let attempt=0;attempt<1680;attempt++){
    const pool=[0,1,2,3,4,5,6,7];
    let serial=(permit(person).n*137+attempt*13)%1680;
    const sequence=order.map(()=>{const i=serial%pool.length;serial=Math.floor(serial/pool.length);return pool.splice(i,1)[0]});
    const response=sequence.map((s,i)=>order[i]<correct?s:(s+3)%8);
    if(printed.has(sequence.join(''))||answered.has(response.join('')))continue;
    printed.add(sequence.join(''));answered.add(response.join(''));
    recallDeck.set(person.id,{sequence,response,focus:order.indexOf(3)});
    break;
   }
  }
 }
 return recallDeck.get(u.id);
}
function countHidden(u,k,row){
 const a=humanRecord(u).assessments[k];
 return day().day>1&&RULES.types[k].criteria[row].unit.startsWith('/')&&!a.signed&&a.checked!==row;
}

function plotTrace40(u,k,row){
 const rand=clinicalRandom(clinicalSeed(u,k,row)+231);
 rand();rand(); // Keep the skin and orientation draws aligned with the capture.
 return traceOrder40(rand).map(n=>n<clinicalReading(u,k,row).value);
}
function traceOrder40(rand){
 const order=[0,1,2,3,4,5];
 for(let i=5;i>0;i--){const j=Math.floor(rand()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 return order;
}

function plotCapture(u,k,row,ref,t=1,trace=false){
 let pins='';
 function pin(index,x,y){
  if(trace)pins+='<g data-pin="'+index+'" transform="translate('+x+' '+y+')"><circle r="13" fill="transparent"/><circle class="pinDot" r="6.5"/><text y="3.3" text-anchor="middle" font-size="9">'+(index+1)+'</text></g>';
 }
 const read=clinicalReading(u,k,row,ref),v=read.value,rand=clinicalRandom(clinicalSeed(u,k,row)+231);
 const scan=k==='scan',skin=['#ce8660','#ce9672','#986047','#edb989','#b27551'][Math.floor(rand()*5)];
 const ink=scan?'#081814':'#281a14',paper=scan?'#122f2c':'#f1d59d',light=scan?'#ffda77':'#ffebbc',accent=scan?'#8df3c1':'#116257',rust=scan?'#ca6749':'#9d3723',dim=scan?'#658e7c':'#977449';
 const range=n=>Array.from({length:n},(_,i)=>i),list=(n,fn)=>range(n).map(fn).join('');
 const path=(d,f='none',s=ink,w=2,extra='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${extra}/>`;
 const oval=(x,y,a,b,f,s=ink,w=2,extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}" ${extra}/>`;
 const dot=(x,y,r,f,s=ink,w=2)=>oval(x,y,r,r,f,s,w);
 const group=(transform,body)=>`<g transform="${transform}">${body}</g>`;
 const pen=(d,c=ink,w=2,extra='')=>path(d,'none',c,w,extra);
 const dash='stroke-dasharray="4 4"',sign=rand()<.5?-1:1;
 const order=traceOrder40(rand);
 let art='',ring=[118,55,36,34];
 const track=Array.from({length:6},(_,i)=>order[i]<v&&t*6>=i+.65);
 const uniform=['#125752','#772c23','#32405d','#925321','#443149'][permit(u).n%5],age=Math.min(5,Math.floor((u.age-16)/9));
 if(k==='limbs'){
  if(row===0){
   const flex=t*v/100,side=rand()>.5,sz=.88+rand()*.12;
   art=group(`translate(8 0) scale(${sz} 1)`,
    path('M14 113L19 78Q0 50 14 29L27 16L57 8L94 20L82 80L70 90L75 113',skin,ink,3)+
    path('M30 10Q61 1 82 14L75 92H36Z','#273e39',ink,3)+pen('M39 16H72M43 85H68',light)+
    list(4,i=>group(`translate(${(1-flex)*(9+i*1.8)} ${i*17}) rotate(${i*3-4} 64 16)`,path(`M85 14Q103 21 87 31L${40+i*4} 32Q28 23 41 16Z`,skin)+pen('M53 19Q42 22 50 29M72 18L69 26',ink,1.3)))+
    path(`M16 67Q5 38 33 33L${56+flex*8} 23Q77 22 67 37L42 53Q44 72 27 81`,skin,ink,2.6)+pen('M24 95L61 90M32 100L57 97M42 32L51 40',ink,1.5));
   art+=path('M21 96L78 90L84 116H15Z',uniform)+pen('M24 102L76 97',light,1.8)+list(1+u.review.manner%4,i=>pen(`M${31+i*8} 104l1 5`,light,3));
   if(side)art=group('translate(124 0) scale(-1 1)',art);
   art+=dot(184,56,50,'#665640',ink,3)+dot(184,56,44,light)+list(21,i=>group(`rotate(${-120+i*12} 184 56)`,pen(`M184 17v${i%5?5:10}`,i>=18?accent:ink,i%5?1.6:3)))+
    group(`rotate(${-120+240*flex} 184 56)`,path('M181 58L184 19L187 58Z',rust,rust))+dot(184,56,5,ink)+pen('M171 83H197',ink,3);
   ring=[184,56,46,45];
  }else if(row===1){
   const yaw=rand()*17+1,heel=rand()*3,sole=permit(u).n%4;
   art=list(6,i=>{
    const x=24+40*i,y=56+(i%2?1:-1)*sign*(22+rand()*5),off=track[i]?0:(56-y)*1.72;
    pin(i,x,56);if(order[i]===5)ring=[x,y+off,19,26];
    return oval(x,y,17,25,'none',dim,1.7,dash)+(t*6<i+.65?'':group(`translate(${x} ${y+off}) rotate(${(i%2?1:-1)*yaw}) scale(${.8+sole*.08} ${.84+rand()*.22})`,path(`M-9 -2Q-17 -22 2 -20Q17 -17 8 3L-7 4Z M-7 8L8 7V${16+heel}Q0 24 -7 17Z`,accent)+pen(['M-7 -12L0 -9L8 -13M-6 -5L0 -2L7 -6M-4 13H5','M-7 -10H8M-6 -4H7M0 10v7','M-4 -14L5 -3M-5 -3L6 -14M-5 14H5','M-5 -11V-3M0 -14V-2M5 -12V-3M-4 12H5'][sole],light,1.8)));
   });
  }else if(row===2){
   const ty=48+rand()*16,y=ty+v*2.5*sign,x=70+129*t,tip=78+(y-78)*t+Math.sin(t*Math.PI)*(rand()*20-30);
   art=list(3,i=>dot(199,ty,36-i*13,i%2?light:rust))+pen(`M199 5V107M157 ${ty}H241`,ink,1.5,dash)+
    path(`M-14 63L${x-55} ${tip-13}L${x-36} ${tip-19}L${x-18} ${tip-14}L${x-17} ${tip-5}H${x-4}Q${x+6} ${tip} ${x-4} ${tip+5}L${x-27} ${tip+7}Q${x-32} ${tip+21} ${x-55} ${tip+13}L-14 110`,skin,ink,3)+
    pen(`M${x-30} ${tip-13}l-3 10h12 M${x-44} ${tip-12}l-2 10`,ink,2)+path('M0 48L50 58L35 108H0Z',uniform)+pen('M45 57L30 108',light)+dot(x,tip,4,light);
   if(sign<0)art=group('translate(250 0) scale(-1 1)',art);
   ring=[sign<0?51:199,y,19,18];
  }else{
   const phase=rand()*5,cycles=rand()*7+6;
   const points=range(45).map(i=>Math.sin(i/44*cycles+phase)*(.35+.65*rand()));
   const scale=Math.max(...points.map(Math.abs)),peak=points.findIndex(p=>Math.abs(p)===scale);
   art=[-1,1].map(s=>group(`translate(${125+s*85} 56) scale(${s} 1) rotate(${5+rand()*12})`,path('M-8 42Q-21 37 -14 13Q-9 -2 -21 -16Q-23 -33 -4 -32Q26 -35 18 -7L14 29Q13 46 -8 42Z','#c89560')+list(5,i=>dot(-17+9*i,-41+i*1.7,5-i*.45,ink))+oval(0,26,9,11,rust)+oval(0,-12,13,10,rust))).join('')+
   pen('M125 4V108M116 4V108M134 4V108',dim,1.5,dash)+pen(points.slice(0,Math.floor(44*t)+1).map((p,i)=>(i?'L':'M')+(125+p/scale*v*3)+' '+(101-i*2)).join(''),accent,3.4);
   ring=[125+points[peak]/scale*v*3,101-peak*2,17,11];
  }
 }


 if(scan){
  if(row===0){
   art=pen('M125 0V38',dim,14)+list(6,i=>pen(`M119 ${4+i*6}h12`,ink,1.5));
   for(let j=0;j<2;j++){
    const s=(j?1:-1)*(.87+rand()*.29);
    art+=group(`translate(125 0) scale(${s} 1)`,path(`M12 42Q20 -1 47 10Q${80+rand()*25} 28 96 88Q94 110 62 99Q9 93 10 76Z`,'#22534d',dim,3)+
     pen('M16 76Q66 60 76 39M44 68L91 84',dim,1.5)+pen('M0 33Q10 51 31 51',accent,5)+
     list(3,i=>{
      const x=35+i*13+rand()*14,y=20+i*29+rand()*10,index=j*3+i,on=track[index];
      pin(index,125+s*(x+20),y);if(order[index]===5)ring=[125+s*x,y,16,16];
      return pen(`M29 51Q${x-12} 51 ${x} ${y}m-5 0l-10 -6m15 6l10 6`,on?accent:dim,3.5)+dot(x,y,8,on?light:ink,on?light:dim);
     }));
   }
  }else if(row===1){
   const edge=27+196*v*t/100,h=rand()*13;
   const liver=`M27 62Q23 ${7+h} 80 10Q109 7 133 ${13+h}Q174 ${24+h} 223 ${13+h*2}Q210 57 174 57Q137 54 118 66Q85 62 54 80Q29 93 27 62Z`;
   art=path(liver,'#24564b',dim,3)+path(liver,accent,'none',0,`style="clip-path:inset(0 ${250-edge}px 0 0) view-box"`)+list(3+permit(u).n%5,i=>pen(`M${47+i*19} ${38+rand()*13}l${rand()*18-9} ${-6-rand()*12}`,ink,1.6))+pen(`M112 13Q102 53 130 59M111 45L${60+h} 34L55 20M80 36L55 57M117 49L175 37M154 42L174 51`,ink,3)+pen('M27 96H223',dim,8)+pen(`M27 96H${edge}`,light,8)+list(11,i=>pen(`M${27+19.6*i} 90v12`,ink,1.5));
   ring=[edge,95,15,14];
  }else if(row===2){
   const height=rand()*12;
   art=group(`translate(0 ${height*.4}) scale(${1+.05*Math.sin(12*Math.PI*t)})`,path('M42 41Q33 10 54 12L58 27L71 25L74 36L62 40Q82 46 76 86Q74 109 36 86Q9 72 20 44L12 22L27 18L30 37Z',rust,ink,3)+pen('M56 50Q32 54 52 83M38 53L21 58M48 73L65 61M64 46L35 42M49 16L47 3M56 19L63 7',light,2.3));
   art+=list(6,i=>{
    const x=84+i*27,h=13+rand()*33;
    pin(i,x+13,96);if(order[i]===5)ring=[x+13,55,14,42];
    return pen(`M${x} 10V102`,dim,1,dash)+(t*6>=i+.65?pen(`M${x} 63`+(track[i]?`h4l4 -5l3 12L${x+14} ${58-h}l4 ${h+23}l4 -18h5`:'h27'),accent,2.7):'');
   });
  }else{
   art=list(2,j=>group(`translate(125 0) scale(${j?1:-1} 1)`,group(`translate(56 39) rotate(${rand()*48-24}) scale(${.85+rand()*.29} ${.81+rand()*.22}) translate(-56 -39)`,path(`M26 23C44 -8 ${91+rand()*14} 6 91 46C90 81 49 81 44 59Q43 47 53 40Q22 52 26 23Z`,'#914e3a',dim,3)+list(3+permit(u).n%5,i=>pen(`M60 36l${9+rand()*12} ${rand()*40-20}`,light,1.2)))+pen('M2 0V34L53 29M17 0V21L46 21M55 39Q14 36 5 102',accent,4)+pen('M48 29L65 18M50 34L77 34M58 41L66 61',light,2)+
   list(3,i=>{
    const x=31+i*28,index=j*3+i;
    pin(index,125+(j?1:-1)*x,71);if(order[index]===5)ring=[125+(j?1:-1)*x,93,14,16];
    return group(`translate(${x} 95)`,path('M0 -16Q-20 9 0 11Q20 9 0 -16Z',track[index]?light:ink,track[index]?light:dim,2));
   })));
  }
 }
 const guides=intakeHints44()&&t===1&&!ref&&read.grade>0;
 const grid=list(12,i=>pen(`M${i*22} 0v112M0 ${i*22}h250`,dim,.8,'opacity=".25"'));
 const annotation=guides?oval(...ring,'none',scan?'#ff8664':'#b62414',3):'';
 return `<svg viewBox="0 0 250 112" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><rect width="250" height="112" fill="${paper}"/>${grid}${art}${annotation}${pins}</svg>`;

}
function comparisonArt(type,row,grade,u,reference=false){
 if(type==='identity')return identityArt(row,grade,u,reference);
 const reading=clinicalReading(u,type,row,reference),hide=!reference&&countHidden(u,type,row);
 return `<span class="plate">${plotCapture(u,type,row,reference)}</span><b class="reading">${hide?'?'+reading.unit:reading.label}</b>`;
}

function visionReady(a,i){return !!a.signed||a.observed?.[i]===true}
function opticalRow(u,i,a,e,locked){
 const actions=[X('Shine light','Chiếu sáng'),X('Move target','Di chuyển đích'),X('Show symbols','Hiện ký hiệu'),X('Align gaze','Canh hướng mắt')];
 const ready=visionReady(a,i),levels=RULES.types.retina.criteria[i].levels.map(v=>P(v));
 const glyph=[
  '<circle cx="26" cy="26" r="10"/><path d="M26 3v8m0 30v8M3 26h8m30 0h8M9 9l6 6m22 22l6 6M9 43l6-6m22-22l6-6"/>',
  '<path d="M4 26h44M12 16L3 26l9 10m28-20l9 10-9 10"/><circle cx="26" cy="26" r="8" fill="#ffc764"/>',
  '<path d="M5 24L15 5l10 19ZM28 29h18v18H28z"/><circle cx="39" cy="15" r="8"/><path d="M14 28L24 38 14 48 4 38Z"/>',
  '<circle cx="26" cy="26" r="17"/><path d="M26 2v15m0 18v15M2 26h15m18 0h15"/><circle cx="26" cy="26" r="3"/>'
 ][i];
 const value=i===2&&countHidden(u,'retina',i)?X('Compare','Đối chiếu'):e.reading;
 return `<div class="markRow ${a.checked===i?'verifiedRow':''}"><span>${i+1} · ${e.label}</span>
 <button class="opticalStart" data-action="expandEvidence" data-index="${i}"><svg viewBox="0 0 52 52" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true">${glyph}</svg>${actions[i]}</button>
 <button class="opticalRead" data-action="expandEvidence" data-index="${i}">${ready?value:X('Not taken','Chưa đo')}</button>
 ${gradeButtons('humanMark',i,a.marks,e.label,locked||!ready,levels)}</div>`;
}
function opticalSession(u,row,e,a,locked,check){
 const c=RULES.types.retina.criteria[row],[xl,yl,xr,yr,,,patch]=portraitInfo(u).face;
 const y=(yl+yr)/2,mid=(xl+xr)/2;
 const instructions=[
  X('Tap either pupil to shine the lamp. Watch it contract.','Chạm vào một đồng tử để chiếu đèn. Quan sát độ co.'),
  X('Drag the light from left to right, or tap the three stops in order.','Kéo đèn từ trái sang phải hoặc chạm lần lượt ba mốc. Quan sát mắt nhìn theo.'),
  X('Show the sequence, then ask the resident to repeat it. Count correct positions.','Cho xem dãy hình rồi yêu cầu nhắc lại. Đếm các hình đúng vị trí.'),
  X('Light the left, right and centre lamps in order. Compare the pupils with the reticles.','Bật đèn trái, phải rồi giữa. So đồng tử với tâm ngắm khi mắt dừng.')
 ];
 const summary=[
  X('Pupil contraction · Higher is better.','Tỉ lệ co đồng tử · Càng cao càng tốt.'),
  X('Gaze delay · Shorter is better.','Độ trễ bám đích · Càng thấp càng tốt.'),
  X('Compare the two rows from left to right.','So từng cặp hình từ trái sang phải.'),
  X('Largest angular error · Lower is better.','Góc lệch lớn nhất · Càng thấp càng tốt.')
 ];
 const levels=RULES.marks.map((m,i)=>markupButton('zoomMark',`<b>${m}</b><span>${P(c.levels[i])}</span>`,'zoomGrade '+(a.marks[row]===m?'marked':''),`data-row="${row}" data-value="${m}" aria-pressed="${a.marks[row]===m}"`,true)).join('');
 const points=[[xl,yl],[xr,yr]].map(([x,y],i)=>patch===i?'':`<button type="button" class="lensPoint" data-eye="${i}" style="left:${x/2}%;top:${y/1.68}%" aria-label="${X('Illuminate pupil','Chiếu đồng tử')} ${i+1}"></button>`).join('');
 const rail=`<div class="opticRail">${[0,1,2].map(i=>`<button type="button" data-stop="${i}">${row===3?[1,3,2][i]:i+1}</button>`).join('')}<span></span></div>`;
 const controls=[`<div class="lightMeter"><i></i></div><small>${X('Pupil diameter','Đường kính đồng tử')}</small>`,rail,`<div class="signalLine"></div><div class="signalLine"></div><button type="button" id="showSignal"></button>`,rail];
 modal(e.label,`<section class="optics optical${row}">
 <div class="opticRig">
 <div class="opticCam"><div class="camStage">${portraitThumb(u)}${points}</div>
 <div class="fieldLight"></div><div class="camID">${E(u.name)} &nbsp; / &nbsp; ${u.id}</div></div>
 <div class="stimulator">
 <header>${X('EYE STATION','TRẠM ĐO MẮT')} &nbsp; / &nbsp; 0${row+1}<i></i></header>
 <div class="opticOutput" aria-live="polite"></div>
 <div class="opticControls">${controls[row]}</div>
 <p class="opticalHelp"></p>
 </div></div>
 <div class="opticStatus"><span></span><button type="button" class="resetOptics">↺ ${X('Repeat','Đo lại')}</button>${check}</div>
 <div class="zoomGrades">${levels}</div>
 </section>`,'','evidence',true);

 const root=$('.optics'),stage=$('.camStage'),cam=$('.opticCam'),hint=$('.opticalHelp'),output=$('.opticOutput'),status=$('.opticStatus span'),again=$('.resetOptics'),verify=root.querySelector('[data-action="verifyRow"]');
 const active=()=>root.isConnected&&!$('#modalLayer').hidden&&S?.phase==='screen'&&currentSubject()?.id===u.id;
 const moveEyes=portraitRig(stage.querySelector('canvas'),u),{value,label}=clinicalReading(u,'retina',row),direction=clinicalSeed(u,'retina',row)%2?1:-1;
 let busy=false,done=false,generation=0,drag=false,step=0;
 const later=(ms,fn)=>{const id=generation;setTimeout(()=>{if(active()&&generation===id)fn()},ms)};
 stage.style.aspectRatio=$('.camStage .portraitThumb').style.getPropertyValue('--portrait-ratio');
 stage.style.transformOrigin=`${mid/2}% ${y/1.68}%`;
 stage.style.transform=`translate(-${mid/2}%, -${y/1.68}%)`;
 const gaze=(x,err=0)=>{
  const affected=patch===1?0:patch===0?1:direction>0?0:1;
  const angle=i=>clamp(x+(i===affected?err*direction:0),-4.5,4.5);
  moveEyes(angle(0),angle(1));
 };
 const pupil=amount=>{
  moveEyes(null,null,amount);
  if(!row)$('.lightMeter i').style.width=(100-amount)+'%';
 };
 const choices=allow=>{
  $$('.optics .zoomGrade').forEach(b=>b.disabled=locked||!allow);
  if(verify)verify.hidden=!allow;
  again.hidden=!allow||locked;
 };
 const drawSequence=(line,seq=[])=>{
  const patterns=['M12 2L23 22H1Z','M3 3H21V21H3Z','M12 1L22 12L12 23L2 12Z','M9 2H15V9H22V15H15V22H9V15H2V9H9Z','M12 1L15 8L23 9L17 15L19 23L12 19L5 23L7 15L1 9L9 8Z','M2 12A10 10 0 1 0 22 12A10 10 0 1 0 2 12Z','M6 2H18L23 12L18 22H6L1 12Z','M2 2L22 22H2L22 2Z'];
  $$('.signalLine')[line].innerHTML=`<small>${line?E(u.name):X('Shown','Mẫu')}</small>`+[0,1,2,3].map(i=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${patterns[seq[i]]||'M10 11H14V13H10Z'}"/></svg>`).join('');
 };
 const finish=(restore=false)=>{
  done=true;busy=false;drag=false;generation++;
  const manual=row===2&&countHidden(u,'retina',row);
  if(!restore){
   a.observed??={};a.observed[row]=true;
   sound.play('v8-switch');save();render();
  }
  if(row===0)pupil(value);
  if(row===1){root.style.setProperty('--beamX','100%');gaze(4.5)}
  if(row===2){
   const cards=recallCards(u);drawSequence(0,cards.sequence);drawSequence(1,cards.response);
   $('#showSignal').hidden=true;gaze(0);
  }
  if(row===3){root.style.setProperty('--beamX','50%');gaze(0,value*.3)}
  if(row===1||row===3)$$('.opticRail button').forEach(b=>b.classList.add('lit'));
  cam.classList.toggle('reticles',row===3);
  root.classList.add('complete');cam.classList.remove('tracking');
  output.textContent=manual?X('Recall','Nhắc lại'):label;
  hint.textContent=summary[row];
  status.textContent=a.checked===row?e.text:X('Choose a score below.','Chọn một mức điểm bên dưới.');
  choices(true);
 };
 const reset=()=>{
  generation++;done=busy=drag=false;step=0;
  cam.classList.remove('reticles','beam','tracking');
  root.classList.remove('complete');
  gaze(0);pupil(0);choices(false);
  hint.textContent=instructions[row];
  output.textContent=['— %','— ms','— / 4','— °'][row];
  status.textContent=X('Complete the observation to score.','Hoàn thành phép đo để chấm điểm.');
  if(row===2){
   drawSequence(0);drawSequence(1);
   const show=$('#showSignal');show.hidden=false;show.disabled=false;show.textContent=X('Show sequence','Cho xem hình');
  }
  $$('.opticRail button').forEach((b,i)=>{b.classList.remove('lit');b.classList.toggle('next',i===0)});
  root.style.setProperty('--beamX','0%');
 };
 again.onclick=reset;
 $$('.camStage .lensPoint').forEach(b=>{
  b.disabled=!!row;
  b.onclick=()=>{
   if(busy||done||row)return;
   busy=true;sound.play('v8-switch');
   cam.style.setProperty('--spot',(50+((b.dataset.eye==='0'?xl:xr)-mid)*.595)+'%');cam.classList.add('beam');
   later(120,()=>pupil(value));later(880,()=>{cam.classList.remove('beam');finish()});
  };
 });
 if(row===2)$('#showSignal').onclick=()=>{
  if(busy||done)return;
  const cards=recallCards(u),show=$('#showSignal'),line=step++;
  sound.play('v8-switch');busy=true;show.disabled=true;
  for(let i=0;i<4;i++)later(i*210,()=>{
   drawSequence(line,(line?cards.response:cards.sequence).slice(0,i+1));gaze(-4+i*2.65);
  });
  later(860,()=>{
   if(line)return finish();
   gaze(0);busy=false;show.disabled=false;show.textContent=X('Ask to repeat','Yêu cầu nhắc lại');
  });
 };

 if(row===1||row===3){
  const stops=$$('.opticRail button'),bar=$('.opticRail'),order=row===1?[0,1,2]:[0,2,1];
  const follow=fraction=>{
   cam.classList.add('tracking');
   root.style.setProperty('--beamX',fraction*100+'%');
   later(row===1?value:80,()=>gaze(9*fraction-4.5,row===3&&fraction===.5?value*.3:0));
  };
  const activate=i=>{
   if(done||busy||order[step]!==i)return;
   sound.play('v8-switch');follow(i/2);
   stops[i].classList.remove('next');stops[i].classList.add('lit');step++;
   if(step<3){
    stops[order[step]].classList.add('next');
    if(row===3){
     busy=true;stops.forEach(b=>b.disabled=true);
     later(345,()=>{busy=false;stops.forEach(b=>b.disabled=false)});
    }
   }else{
    busy=true;
    later((row===1?value:100)+335,()=>finish());
   }
  };
  stops.forEach((b,i)=>b.onclick=()=>activate(i));
  if(row===1){
   const fraction=ev=>{
    const rect=bar.getBoundingClientRect(),w=stops[0].getBoundingClientRect().width;
    return clamp((ev.clientX-rect.left-w/2)/(rect.width-w),0,1);
   };
   bar.onpointerdown=ev=>{
    if(done||busy||fraction(ev)>.2)return;
    drag=true;bar.setPointerCapture(ev.pointerId);activate(0);
   };
   bar.onpointermove=ev=>{
    if(!drag||busy||done)return;
    const f=fraction(ev);follow(f);
    if(f>=.43&&step===1)activate(1);
    if(f>=.93&&step===2)activate(2);
   };
   bar.onlostpointercapture=()=>drag=false;
  }
 }
 reset();if(visionReady(a,row)||locked)finish(true);

}

// Evidence is reviewed only on commitment. A pin never supplies the verdict.
function supportsFinding(u,record){
 const pin=record.finding;
 if(!pin||record.assessments.identity.marks[pin.row]!==0||!u.review.tests.identity[pin.row])return false;
 const {x,y,row}=pin;
 if(row===1)return pin.digit===u.review.digitIndex;
 if(row===2)return Math.hypot(x-50,y-50)<51;
 if(row===3)return Math.hypot((x-50)/13,(y-50)/17)<1;
 const [,cx,cy,size,cx2,cy2]=u.review.archiveFeature;
 const near=(a,b)=>Math.hypot(x*2-a,y*1.68-b)<=Math.max(size*1.35,16);
 return near(cx,cy)||!!(cx2&&near(cx2,cy2));
}
function logFinding(u,r){
 if(!r.finding||!Number.isFinite(r.finding.x)||!r.decision.correct||r.decision.action!=='report'||r.decision.blocked)return '';
 const proven=supportsFinding(u,r);
 if(!proven)return X('Report sent · Pin unconfirmed','Đã gửi · Ghim chưa đúng vị trí');
 const key=day().day;
 S.archiveAid??={};
 const bonus=!S.archiveAid[key];
 if(bonus){S.archiveAid[key]=u.id;S.supplies++}
 r.decision.evidence=true;
 const name=RULES.types.identity.criteria[r.finding.row].name;
 addJournal(`${u.name} · ${u.id} · ${name.en}. A copy survived the transfer.${bonus?' +1 support.':''}`,`${u.name} · ${u.id} · ${name.vi}. Hà giữ lại một bản trước khi chuyển đi.${bonus?' +1 hỗ trợ.':''}`,'decision');
 return X('Evidence filed','Đã lưu chứng cứ')+(bonus?' · +1 '+X('support','hỗ trợ'):'');
}
function inspectIdentity(u,row,e,a,check){
 const rec=humanRecord(u),locked=!!rec.decision;
 const hints=[
  X('Check hair, eyes, nose, mouth, scars and clothing.','So tóc, mắt, mũi, miệng, sẹo và áo.'),
  X('Compare all ten digits. One wrong digit fails.','So cả mười chữ số. Sai một số là loại.'),
  X('Only a complete, sharp skull seal is valid.','Chỉ nhận dấu đầu lâu nguyên vẹn, rõ nét.'),
  X('Look for a break or an extra connecting ridge.','Tìm đường vân đứt hoặc nét nối thừa.')
 ];
 const lenses=row===0?[X('Full','Toàn ảnh'),X('Hair','Tóc'),X('Eyes','Mắt'),X('Nose','Mũi'),X('Mouth & beard','Miệng và râu'),X('Clothes','Áo')]:[];
 const card=ref=>{
  const grade=ref?0:e.grade;
  return `<figure><div class="inspectLens">${identityArt(row,grade,u,ref)}</div>${row===1?receipt(u,row,grade,ref):''}</figure>`;
 };
 const pinName=X('Pin evidence','Ghim chứng cứ'),pairName=X('Side by side','Đặt cạnh'),splitName=X('Overlay','Chồng ảnh');
 modal(e.label,`<div class="viewer34 plate${row}">
 <div class="instrumentBar">
 <strong>${X('ARCHIVE','MẪU LƯU')}</strong>
 <button id="pairMode" type="button" aria-pressed="true">${pairName}</button>
 <button id="splitMode" type="button" aria-pressed="false">${splitName}</button>
 <button id="flip44" type="button" aria-pressed="false">${X('Flip','Lật ảnh')}</button>
 <strong>${E(u.name)} · ${u.id}</strong></div>
 <div class="idCompare">${card(true)}${card(false)}<div class="sweep" hidden><i></i><input type="range" min="0" max="100" value="50" aria-label="${X('Slide between photographs','Kéo để đối chiếu')}"></div></div>
 <nav class="faceLenses">${lenses.map((name,i)=>`<button type="button" data-preset="${i}" aria-pressed="${!i}">${name}</button>`).join('')}
 ${row?`<button type="button" id="enlargePlate">+ ${X('Enlarge','Phóng to')}</button>`:''}
 <button type="button" id="pinMode" aria-pressed="false" ${locked?'disabled':''}>${pinName}</button>
 </nav>
 <div class="comparisonHint"><span role="status"></span>${check}</div>
 ${identityButtons(row,a.marks[row],e.label,locked,true)}</div>`,'','evidence',true);
 const viewer=$('.viewer34'),panels=$$('.idCompare .inspectLens'),board=$('.idCompare');
 const message=viewer.querySelector('.comparisonHint span'),pin=$('#pinMode'),split=$('#splitMode'),pair=$('#pairMode'),sweep=$('.sweep'),slider=sweep.querySelector('input');
 const preset=$$('.faceLenses [data-preset]');
 const flip=$('#flip44');
 let pinning=false,stack=false,flipping=false,showSource=true;
 const boxes=panels.map(el=>row===1?el.nextElementSibling:el.querySelector(row?'.idArt':'.portraitThumb'));
 if(!row)panels.forEach((el,i)=>portraitRig(el.querySelector('canvas'),u,i===0));
 const caption=()=>{
  const marked=rec.finding?.row===row&&Number.isFinite(rec.finding.x);
  pin.textContent=pinning?X('Cancel pin','Hủy ghim'):marked?X('Remove pin','Bỏ ghim'):pinName;
  pin.setAttribute('aria-pressed',String(pinning||marked));
  viewer.classList.toggle('pinning',pinning);
  message.textContent=pinning?(row===1?X('Tap the wrong digit.','Chạm vào chữ số sai.'):X('Tap the discrepancy in either image.','Chạm vào chỗ sai trên một trong hai ảnh.'))+(S.archiveAid?.[day().day]?'':X(' First correct pin earns +1 support.',' Ghim đúng lần đầu được +1 hỗ trợ.')):marked?X('Pinned. Mark mismatch to attach this evidence.','Đã ghim. Chọn Sai để đính kèm chứng cứ.'):flipping?X('Tap the image to switch between archive and resident.','Chạm ảnh để đổi giữa mẫu lưu và người đang xét.'):stack?X('Drag the divider to compare the archive on the left with the resident on the right.','Kéo vạch để so mẫu lưu bên trái với người đến bên phải.'):(a.checked===row?e.text+' · ':'')+hints[row];
 };
 const decorate=()=>{
  viewer.querySelectorAll('.proofPin').forEach(el=>el.remove());
  if(rec.finding?.row!==row)return;
  const {x,y}=rec.finding;
  if(!Number.isFinite(x)||!Number.isFinite(y))return;
  for(const box of boxes){
   const mark=document.createElement('i');mark.className='proofPin';mark.style.left=x+'%';mark.style.top=y+'%';box.appendChild(mark);
  }
 };
 const setLens=(x,y,scale,index)=>{
  preset.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  for(const el of panels){
   const image=el.firstElementChild;
   el.classList.toggle('magnifying',scale>1);
   image.style.transformOrigin='center';
   image.style.transform=`scale(${scale}) translate(${50-x}% ,${50-y}%)`;
  }
  if(row)$('#enlargePlate').textContent=scale>1?X('− Reset','− Thu nhỏ'):X('+ Enlarge','+ Phóng to');
 };
 if(!row){
  const [x1,y1,x2,y2,,mouth]=portraitInfo(u).face,mid=(x1+x2)/4,eyes=(y1+y2)/2;
  const positions=[[50,50,1],[mid,22,2.35],[mid,eyes/1.68,2.65],[mid,(eyes*.48+mouth*.52)/1.68,2.8],[mid,mouth/1.68,2.6],[50,72,1.75]];
  preset.forEach((b,i)=>b.onclick=()=>{sound.play('v8-switch');setLens(...positions[i],i)});
 }else $('#enlargePlate').onclick=()=>setLens(50,50,panels[0].classList.contains('magnifying')?1:2.2,-1);

 const modeSwitch=on=>{
  stack=on;flipping=false;board.classList.remove('flip44');delete board.dataset.source;
  flip.setAttribute('aria-pressed','false');board.style.setProperty('--cut',slider.value+'%');
  board.classList.toggle('stacked',on);sweep.hidden=!on;
  pair.setAttribute('aria-pressed',String(!on));split.setAttribute('aria-pressed',String(on));
  caption();sound.play('v8-switch');
 };
 pair.onclick=()=>modeSwitch(false);split.onclick=()=>modeSwitch(true);
 const swap44=()=>{
  showSource=flipping?!showSource:true;
  flipping=true;stack=false;board.classList.add('stacked','flip44');sweep.hidden=true;
  pair.setAttribute('aria-pressed','false');split.setAttribute('aria-pressed','false');flip.setAttribute('aria-pressed','true');
  board.style.setProperty('--cut',showSource?'100%':'0%');
  board.dataset.source=showSource?X('ARCHIVE','MẪU LƯU'):u.name;
  play38('pane-tick',.48,showSource?.87:1.12);caption();
 };
 flip.onclick=swap44;
 board.addEventListener('click',()=>{if(flipping&&!pinning)swap44()});
 slider.oninput=()=>board.style.setProperty('--cut',slider.value+'%');
 const slideAt=ev=>{
  const rect=board.getBoundingClientRect();
  slider.value=clamp(100*(ev.clientX-rect.left)/rect.width,0,100);slider.oninput();
 };
 sweep.onpointerdown=ev=>{
  if(pinning||ev.button!==0)return;
  ev.preventDefault();slider.focus({preventScroll:true});sweep.setPointerCapture(ev.pointerId);slideAt(ev);
 };
 sweep.onpointermove=ev=>{if(sweep.hasPointerCapture(ev.pointerId))slideAt(ev)};
 pin.onclick=()=>{
  if(locked)return;
  if(rec.finding?.row===row&&Number.isFinite(rec.finding.x)&&!pinning){delete rec.finding;save();decorate();render()}
  else pinning=!pinning;
  caption();sound.play('v8-switch');
 };
 boxes.forEach((box,i)=>box.addEventListener('click',ev=>{
  if(!pinning||locked)return;
  ev.stopPropagation();
  const rect=box.getBoundingClientRect();
  let x=clamp((ev.clientX-rect.left)/rect.width*100),y=clamp((ev.clientY-rect.top)/rect.height*100),digit=null;
  if(row===1){
   digit=Array.from(box.querySelectorAll('span')).indexOf(ev.target.closest('span'));
   if(digit<0)return;
   x=digit*10+5;y=50;
  }
  rec.finding={row,x,y,digit};pinning=false;save();decorate();caption();sound.play('v8-stamp');render();
 }));
 for(const panel of panels)panel.addEventListener('click',event=>{
  if(pinning||flipping)return;
  if(panel.classList.contains('magnifying'))return setLens(50,50,1,0);
  const box=panel.firstElementChild.getBoundingClientRect();
  setLens(clamp((event.clientX-box.left)/box.width*100,18,82),clamp((event.clientY-box.top)/box.height*100,18,82),row?2.25:2.9,-1);
 });
 decorate();caption();
}
function expandEvidence(row){
 const u=currentSubject(),r=humanRecord(u),k=r.activeTest,e=humanEvidence(u,k)[row],mark=r.assessments[k].marks[row];manualPause=true;
 const a=r.assessments[k],canAsk=!a.signed&&!r.decision&&!Number.isInteger(a.checked);
 const check=canAsk?btn('verifyRow',X('Cross-check · 1 per section','Xác minh · 1 lần mỗi phần'),'blue',`data-row="${row}"`):'';
 if(k==='identity')return inspectIdentity(u,row,e,a,check);
 if(k==='retina')return opticalSession(u,row,e,a,!!r.decision,check);
 const c=RULES.types[k].criteria[row],count=countHidden(u,k,row)?Number(c.unit.slice(1)):0;
 const panel=ref=>`<figure><figcaption>${ref?X('Reference','Mẫu chuẩn'):E(u.name)+' · '+u.id}<b>${!ref&&count?'?'+c.unit:clinicalReading(u,k,row,ref).label}</b></figcaption><div class="replayFrame">${plotCapture(u,k,row,ref,1,!ref&&!!count)}</div></figure>`;
 modal(e.label,`<section class="captureReview">
  <div class="filmPair">${panel(true)}${panel(false)}</div>
  <div class="transport"><button type="button" id="replayCapture">${X('▶ Replay','▶ Xem lại')}</button><input type="range" min="0" max="100" value="100" aria-label="${X('Compare frames','So từng khung hình')}"><small>${count?`<button type="button" id="probeCheck40">${X('Check trace','Dò tín hiệu')}</button>`:X('Final readings','Số đo cuối')}</small>
   ${count?`<div class="handCount">${Array.from({length:count},(_,i)=>`<button type="button" aria-pressed="false">${i+1}</button>`).join('')}</div>`:''}</div>
  <div class="readHint"><span>${count?X('Tap matches, check trace (−1 fatigue). ','Chọn điểm khớp, dò đúng giảm 1 mệt. '):''}${E(P(c.hint))}</span>${check}</div>
  <div class="zoomGrades">${RULES.marks.map((m,i)=>markupButton('zoomMark',`<b>${m}</b><span>${P(c.levels[i])}</span>`,'zoomGrade '+(m===mark?'marked':''),`data-row="${row}" data-value="${m}" aria-pressed="${mark===m}"`,!!r.decision)).join('')}</div>
 </section>`,'','evidence',true);
 const button=$('#replayCapture'),slider=$('.captureReview input'),frames=$$('.replayFrame');
 
 const tally=$$('.handCount button'),verify=$('#probeCheck40');
 function pins(){
  if(!verify)return;
  frames[1].querySelectorAll('[data-pin]').forEach((el,i)=>el.classList.toggle('pinned40',tally[i].getAttribute('aria-pressed')==='true'));
 }
 if(verify){
  const caption=$('.filmPair figure+figure b');
  const digits=()=>tally.map(b=>b.getAttribute('aria-pressed')==='true');
  const refresh=()=>{
   caption.textContent=digits().filter(Boolean).length+c.unit;
   verify.textContent=X('Check trace','Dò tín hiệu');
   pins();
  };
  tally.forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(!!a.trace40?.[row]?.[i]));
   b.onclick=()=>{play38('v8-relay',.26,1.1);b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));refresh()};
  });
  frames[1].onclick=e=>{
   const pin=e.target.closest('[data-pin]');
   if(pin)tally[Number(pin.dataset.pin)].click();
  };
  verify.onclick=()=>{
   pause();seek(100);
   const picked=digits(),truth=plotTrace40(u,k,row);
   if(picked.some((v,i)=>v!==truth[i])){
    verify.textContent=X('Retry','Thử lại');caption.textContent=X('Trace differs','Sai vị trí');
    play38('v8-relay',.56,.72);return;
   }
   (a.trace40??={})[row]=picked;
   save();play38('kit-radio',.52,.93);
   caption.textContent='✓ '+picked.filter(Boolean).length+c.unit;
   verify.textContent=X('Recorded','Đã ghi');
  };
  if(a.trace40?.[row]){refresh();caption.textContent='✓ '+caption.textContent;verify.textContent=X('Recorded','Đã ghi')}
 }

 let job=0,last=-1;
 const pause=()=>{cancelAnimationFrame(job);job=0;button.textContent=X('▶ Replay','▶ Xem lại')};
 const seek=percent=>{
  if(last===percent)return;
  last=percent;slider.value=String(percent);
  frames.forEach((frame,i)=>frame.innerHTML=plotCapture(u,k,row,i===0,percent/100,i===1&&!!count));pins();
 };
 slider.oninput=()=>{pause();seek(+slider.value)};
 button.onclick=()=>{
  if(job){pause();return}
  const start=performance.now()-(+slider.value===100?0:+slider.value)*30;
  button.textContent=X('Ⅱ Pause','Ⅱ Dừng');
  const tick=now=>{
   if(!button.isConnected||$('#modalLayer').hidden)return;
   const p=clamp(Math.floor((now-start)/30),0,100);
   seek(p);
   if(p===100)pause();else job=requestAnimationFrame(tick);
  };
  job=requestAnimationFrame(tick);
 };
}
function humanMotion(u,t){
 if(t!==undefined)return residentMotion(u,t);
 if(prefs.reduced||!deskReply||deskReply.id!==u.id)return residentMotion(u,time-arrivalStart,time);
 const dt=time-deskReply.start;
 const wary=actingTimes(u).tense,success=deskReply.success;
 const first=deskReply.property&&(success!==wary);
 const [duration,route]=first?routineBeats(u,wary):individualBeats(u);
 const span=duration*(success?1:.88),delay=.08+(u.stats.agency%13)*.019;
 if(dt>span+delay){deskReply=null;arrivalStart=time;return residentMotion(u,0,time);}
 const m=residentMotion(u,0,time),progress=clamp((dt-delay)/span,0,1);
 const frames=success?route:first?[0,5,6,7,6,5,0]:[0,14,15,16,15,14,0];
 const compact=first?[0,1,2,2,1,0]:[0,3,3,0];
 const parts=portraitInfo(u).compact?exposure(compact,progress,span):reelAt(frames,progress,span);
 return {...m,parts,alternate:first,weight:1,kind:first?u.routine.action:u.routine.other,frame:parts.at(-1)[0],
  drop:(success?.008:-.005)*Math.sin(progress*Math.PI),progress};
}
let stageCache='',stageView=null;
function sceneView(w,h,iw,ih){// Preserve the entire horizontal control surface. Trim only the wall and front lip.
 const height=clamp(w*ih/iw,h,h*1.07);
 return {x:0,y:(h-height)*.55,w,h:height};}
// Four corners in the original 1670 x 941 lab illustration. Both horizontal
// edges are level. CSS applies the same perspective to paint and hit testing.
function projectConsole(view){
 const sx=view.w/1670,sy=view.h/941;
 function panel(name,top,bottom,tl,tr,bl,br){
  const a=(tr-tl)*sx,b=(br-bl)*sx,ratio=a/b;
  const width=(a+b)/2,height=(bottom-top)*sy;
  const skew=(bl-tl)*sx*ratio/height;
  const props={x:tl*sx+'px',y:top*sy+'px',w:width+'px',h:height+'px',
   projection:`matrix3d(${a/width},0,0,0,${skew},${ratio},0,${(ratio-1)/height},0,0,1,0,0,0,0,1)`};
  for(const [k,v] of Object.entries(props))el.work.style.setProperty('--'+name+'-'+k,v);
 }
 panel('readout',651,785,441,628,426,619);
 panel('touch',651,786,664,939,655,952);
 panel('slip',685,818,1092,1223,1114,1259);
}
function positionStage(w,h,iw,ih){const view=sceneView(w,h,iw,ih),key=[w,h,iw,ih,S.phase].join(':');stageView=view;if(stageCache!==key){positionReadoutsV8(view);if(S.phase!=='screen')projectConsole(view);stageCache=key;for(const[k,v]of Object.entries(view))el.work.style.setProperty('--scene-'+k,v+'px');}return view;}
function tabletopButton(action,title,subtitle,prop,disabled=false,extra=''){
 if(['liftStandards','liftScoring'].includes(action))return '';
 if(S.phase==='screen'){
  if(action==='callMentor')return btn(action,'','radio50','aria-label="Inhalant"');
  return btn(action,title,'panel50 '+prop,'aria-label="'+E(title)+'"',disabled);
 }
 if(S?.phase==='screen'&&['markFit','reportReject'].includes(action))disabled=['fit','reported'].includes(humanRecord(currentSubject()).status);
 const full=S.phase!=='screen'&&prop==='dossier'?[.645,.648,.126,.258]:ART.deskHotspots[prop];
 if(action==='liftDossier'&&S.phase==='screen'){title=X('INTAKE','QUẦY DUYỆT');subtitle=X('Compare registry and pass','So sổ gốc với giấy nộp')}else if(action==='liftDossier'&&S.phase!=='trial'){title=X('WORKPAPERS','BỘ HỒ SƠ');subtitle=X('Open file, reference and assessment together','Mở cùng lúc hồ sơ, mẫu và phiếu chấm');}
 return `<button style="left:${full[0]*100}%;top:${full[1]*100}%;width:${full[2]*100}%;height:${full[3]*100}%;" data-action="${action}" class="deskObject ${prop}" aria-label="${E(title+' · '+subtitle)}" data-hint="${E(title+' · '+subtitle)}" ${disabled?'disabled':''} ${extra}></button>`;
}

function onDuty(g,c,index){
 const d=g.detail;
 return d?.officer===index&&c.id===d.id&&d.protocol===protocol().id;
}
function play38(clip,level=1,speed=1,bus='sfx'){
 if(!sound.unlocked||sound.suspended||hiddenPause||document.hidden)return;
 const a=sound.play(clip,bus);if(!a)return;
 a.dataset.level=String(level);a.dataset.closeMic='true';a.preservesPitch=false;
 a.playbackRate=speed;sound.update();return a;
}
function reply38(c,success){
 const g=S.current,v=c.variant??c.slot,who=subject(c.id),tone=(who.stats.memory%9-4)*.017;
 const key=success&&'AFHI'.includes(g.lineage)?'answer':'v7-'+g.lineage+(success?'-effort':'-idle');
 const voice=play38(key,.98,[.88,1.09,.96,1.18][v]+tone,'distress');
 if(voice){voice.dataset.candidate=c.id;voice.dataset.reply38='true'}
 nextVoiceV7=time+3.1;
}
// A live circuit belongs to one chamber and one protocol. Its state is serialised with the clock.

// Counter-archive. Each negative is bound to the resident, never to a reused bay.
const samples42=[
 ['Webbed palm','Bàn tay có màng','The pump has stopped. A hand still reaches up for the ladder.','Bơm đã ngừng. Một bàn tay vẫn với lên tìm thang.'],
 ['Vacuum pads','Giác bám','The pads spell a distress call on the inside of the airlock.','Những giác bám gõ lời cầu cứu từ trong khóa khí.'],
 ['Crusher','Hàm nghiền','The press spares one wedding ring.','Máy nghiền bỏ qua một chiếc nhẫn cưới.'],
 ['Tuning fork','Âm thoa','Mid-song, four fingers tap the name the choir erased.','Giữa bài hát, bốn ngón tay gõ cái tên dàn đồng ca đã xóa.'],
 ['Ore claws','Móng đào','The claws keep digging towards the voices, away from the ore.','Những móng vuốt bỏ vỉa quặng, đào về phía tiếng người.'],
 ['Air roots','Rễ khí','The vents close so a stranger can take one last breath.','Những lỗ thông khép lại để nhường hơi cuối cho người lạ.'],
 ['Load bearing','Khớp chịu lực','The support knocks three times. A building should be silent.','Cột chống gõ ba lần. Một tòa nhà lẽ ra phải im lặng.'],
 ['Wall hooks','Móc bám','The hooks scratch the floor plan of a flat demolished years ago.','Móc bám cào lại sơ đồ căn hộ bị phá từ nhiều năm trước.'],
 ['Cradle','Tay ru','The smaller hands are rocking an empty blanket.','Hai bàn tay nhỏ vẫn ru tấm chăn trống.'],
 ['Memory coil','Vòng ký ức','One private thought interrupts the public broadcast.','Một ý nghĩ riêng cắt ngang sóng phát thanh công cộng.'],
 ['Companion','Dấu chân','The pet answers to the name on an old work permit.','Thú nuôi đáp lại tên trên giấy phép lao động cũ.'],
 ['Watchful palm','Mắt canh','The eye looks away to let a stranger pass.','Con mắt nhìn đi chỗ khác để người lạ đi qua.']
];
const index42=g=>g.lineage.charCodeAt(0)-65;
function glyph42(i){
 return `<i class="glyph42" style="--x:${(i%4)*100/3}%;--y:${Math.floor(i/4)*50}%" role="img" aria-label="${E(X(...samples42[i]))}"></i>`;
}
function prepare42(){
 const g=S.current;
 if(mode!=='game'||S.phase!=='trial'||g.module.status!=='setup'||papersOpen||manualPause)return;
 channel=null;channelPanel();
 const n=index42(g),sample=samples42[n];
 const rows=g.candidates.map(c=>{
  const u=subject(c.id);
  return markupButton('pair42',portraitThumb(u)+'<span>⌕ '+E(u.name)+' · '+g.lineage+'-'+(c.slot+1)+'</span>'+propertyIcon(u)+'<strong>'+(c.disabled?'† ':S.records[c.id]?.itemAttempt==='returned'?'✓ ':'')+E(P(u.object))+'</strong>','mini42'+(c.disabled?' off':''),'data-index="'+c.slot+'" aria-pressed="false"');
 }).join('');
 modal(X('Contact print','Chụp dấu trên kính')+' · '+protocol().id,
 `<section class="film42"><div class="dark42">${glyph42(n)}<b>${E(X(...sample))}</b><small>${X('REFERENCE','DẤU MẪU')} / ${g.lineage}</small></div><article>
 <strong>${X('One exposure · 5 seconds','Một lần chụp · 5 giây')}</strong>
 <p>${X('Watch the glass. Tap the bay with this exact print. The other prints are old.','Quan sát kính. Chạm ô có dấu giống hệt mẫu. Những dấu khác là vết cũ.')}</p>
 <p>${X('Tap a portrait to compare. Match their item after the test to save 1 trust.','Chạm ảnh để đối chiếu. Ghép đúng tư trang sau bài thử để bớt 1 tín nhiệm khi kiến nghị.')}</p></article>
 <article class="pair42" hidden></article><div class="lineup42">${rows}</div></section>`,
 btn('closeModal',X('Back to desk','Về bàn'))+btn('shoot42',X('Start with camera','Bắt đầu chụp'),'primary'),'film42',true);
}
function pair42(i){
 if(modalType!=='film42'||S.phase!=='trial')return;
 const g=S.current,c=g.candidates[i],a=$('.film42 .pair42');
 if(!c||!a)return;
 const open=a.hidden||a.dataset.id!==c.id,u=subject(c.id);
 a.hidden=!open;
 a.previousElementSibling.hidden=open;
 a.dataset.id=c.id;
 $$('.lineup42 button').forEach((b,j)=>b.setAttribute('aria-pressed',String(open&&j===i)));
 if(open){
  const label=X(...recognition39[g.lineage][c.variant??c.slot].split('|'));
  a.innerHTML='<div>'+still39(witness39(u))+still39(form39(g,c))+'</div><strong>'+E(u.name)+' · '+E(P(u.job))+'</strong><p>“'+E(P(u.wish))+'”</p><p>'+E(label)+'</p>';
 }
 play38('v8-relay',.42,open?1.16:.87);
}
function start42(){
 if(modalType!=='film42'||S.phase!=='trial'||S.current.module.status!=='setup')return;
 const g=S.current,m=g.module,n=index42(g);
 const live=shuffled(g.candidates.filter(c=>!c.disabled));
 if(live.length<2)return;
 const c=live.find(c=>!c.contact42&&c.id!==g.last42)||live.find(c=>c.id!==g.last42)||live[0];
 const others=shuffled(samples42.map((_,i)=>i).filter(i=>i!==n));
 const order=shuffled(live.map(v=>v.slot));
 const faces=g.candidates.map(v=>v.disabled?null:{
  type:v===c?n:others.pop(),start:.64+order.indexOf(v.slot)*.31,
  side:(v.variant+g.protocolIndex)%2?1:-1
 });
 const original=subject(c.id);
 const pool=shuffled(DATA.subjects.filter(u=>u.object.en!==original.object.en));
 const alt=pool.pop(),third=pool.find(u=>u.object.en!==alt.object.en);
 m.circuit={mode:'lens',id:c.id,slot:c.slot,faces,done:false,success:false,choices:shuffled([alt.id,third.id,c.id])};
 g.last42=c.id;
 dismiss();manualPause=false;setPapers(false);startProtocol();
}
// The same clock drives sound, contact animation, visibility and hit validation.
function show42(m,i){
 const s=m.circuit,f=s?.faces?.[i];
 return !!f&&m.elapsed>=f.start&&(!s.done||s.pick===i);
}
function develop42(g,m){
 const s=m.circuit;
 if(s?.mode!=='lens')return;
 const windows=$$('#specimenButtons .trace42');
 windows.forEach((el,i)=>{
  const f=s.faces[i],show=show42(m,i);
  if(el.hidden===show)el.hidden=!show;
  if(!show)return;
  const t=clamp(m.elapsed-f.start,0,3.7);
  el.style.setProperty('--press',prefs.reduced?1:Math.min(1,.72+t*2));
  el.style.setProperty('--slip',prefs.reduced?'0%':(t*t*.75)+'%');
  el.classList.toggle('caught42',s.done&&s.success);
  el.classList.toggle('miss42',s.done&&!s.success);
 });
}
function take42(i){
 const g=S.current,m=g.module,s=m.circuit;
 if(s.done||m.status!=='running'||manualPause||hiddenPause||papersOpen||!$('#modalLayer').hidden||!show42(m,i)||g.candidates[i].disabled)return;
 s.pick=i;g.selected=i;attention.set(g.candidates[i],time);
 resolve40(g,m,s,s.slot===i);
 if(s.success)reply38(g.candidates[i],true);
 save();render();
}
function filmRead42(m){
 const s=m.circuit;
 if(!s.done)return X('Tap the matching print on the glass','Chạm ô kính có dấu giống mẫu');
 if(!s.success)return s.pick==null?X('Film blank','Phim trống'):X('Old print · no evidence','Dấu cũ · không có bằng chứng');
 if(s.verdict==='filed')return X('Evidence filed','Đã lưu bằng chứng');
 if(s.verdict==='wrong')return X('Wrong item','Sai tư trang');
 return s.saved?X('Life saved · print captured','Đã cứu · đã chụp'):X('Print captured','Đã chụp dấu');
}
function finder42(g){
 const s=g.module.circuit;
 return `<div class="touchFace finder42">${glyph42(index42(g))}<div><b>${s.done?E(filmRead42(g.module)):E(X(...samples42[index42(g)]))}</b><span>${s.done?(s.success?E(subject(s.id).name):'—'):X('MATCH ON GLASS','CHẠM DẤU TRÊN KÍNH')}</span></div></div>`;
}
function photo42(){
 if(S.phase!=='trial'||!papersOpen)return;
 const g=S.current,m=g.module,s=m.circuit;
 if(m.status!=='review'||s?.mode!=='lens')return;
 const u=subject(s.id),n=index42(g),sample=samples42[n],ask=s.success&&!s.verdict;
 const retry=S.records[s.id]?.itemAttempt==='returned';
 const q=ask?(s.retry42?X('Check the receipt. One try left.','Xem lại biên nhận. Còn một lượt.'):retry?X('Which item did you return? Two tries.','Bạn đã trả món gì? Có hai lượt chọn.'):X('Which item did they carry? One choice.','Họ từng mang vật nào? Chỉ chọn một lần.')):filmRead42(m);
 const rows=ask?s.choices.map(id=>{const v=subject(id);return markupButton('identify42',`${propertyIcon(v)}<span>${E(P(v.object))}</span>`,'pick42',`data-id="${v.id}"`,s.retry42===id)}).join(''):'';
 const line=ask?X('A verified photo reduces the cost of keeping this subject.','Ảnh được xác minh giúp giảm chi phí giữ lại cá thể này.'):s.success?(s.verdict==='filed'?X('Petition costs 1 less trust.','Kiến nghị giảm 1 tín nhiệm.'):X('Correct item','Vật đúng')+' · '+P(u.object)):X('Look for the shape printed on the console.','Tìm dấu có đúng hình trên máy.');
 modal(X('Darkroom','Phòng tối')+' · '+protocol().id,`<section class="film42">
 <div class="dark42">${glyph42(n)}<b>${E(u.name)} · ${g.lineage}-${s.slot+1}</b><small>${s.at.toFixed(2)} s / ${E(X(...sample))}</small></div>
 <article><strong>${E(q)}</strong><p>${E(X(sample[2],sample[3]))}</p><p>${E(line)}</p></article>
 ${ask?`<nav>${rows}</nav>`:''}</section>`,btn('closeModal',X('Back to scoring','Về phiếu chấm'),'primary'),'dark42',true);
}
function identify42(id){
 if(modalType!=='dark42'||S.phase!=='trial')return;
 const g=S.current,m=g.module,s=m.circuit;
 if(m.status!=='review'||s?.mode!=='lens'||!s.success||s.verdict||!s.choices.includes(id))return;
 const c=g.candidates[s.slot],u=subject(s.id),ok=s.id===id;
 if(s.retry42===id)return;
 if(!ok&&!s.retry42&&S.records[c.id]?.itemAttempt==='returned'){
  s.retry42=id;play38('v8-relay',.64);save();photo42();return;
 }
 s.verdict=ok?'filed':'wrong';
 if(ok)c.contact42=protocol().id;
 addJournal(u.name+' / '+protocol().id+(ok?' · Photo verified':' · Item mismatch'),u.name+' / '+protocol().id+(ok?' · Ảnh đã xác minh':' · Sai tư trang'),'decision');
 play38(ok?'v8-stamp':'v8-relay',.75);save();render();photo42();
}

// Control cues are sampled from the same simulation clock as the decision.
// Old saves with a running numeric circuit finish under their original rules.
const controls43={
 echo:['Watch two flashes. Repeat in order.','Nhớ hai đèn rồi bấm cùng thứ tự.'],
 reverse:['Enter the two symbols backwards.','Bấm hai hình theo thứ tự ngược.'],
 bridge:['Connect the two identical terminals.','Nối hai đầu có cùng hình.'],
 fault:['Pick the one different trace.','Chọn vệt duy nhất khác mẫu.'],
 cut:['Disconnect the flashing line.','Ngắt đường đang sáng.'],
 beat:['Tap twice in green on separate passes.','Chạm vạch xanh hai lần, khác lượt.']
};
const signs43=['○','△','□','◇'];
function circuit40(g,p){
 const m=g.module;
 if(m.circuit)return m.circuit;
 const mode=p.panel.mode,id=g.candidates[g.selected].id;
 const deck=shuffled([0,1,2,3]),[a,b,c]=shuffled([0,1,2,3]);
 const show=[a,b],code=deck.slice();
 if(mode==='fault'){code.fill(deck[b]);code[a]=deck[a]}
 if(mode==='bridge')code[b]=deck[a];
 return m.circuit={version:43,id,mode,deck,code,show,step:0,done:false,success:false,
  want:mode==='reverse'?[b,a]:['echo','bridge'].includes(mode)?show.slice():mode==='beat'?[0,0]:[a],
  phase:c,rate:.65+(p.id.charCodeAt(0)%4)*.08};
}
function brief40(p){
 return X('Select a subject · ','Chọn cá thể · ')+X(...controls43[p.panel.mode])+X('  +6 HP / −8 fatigue','  +6 sức / −8 mệt');
}
function cue43(m){
 const s=m.circuit,t=m.elapsed;
 if(s.mode==='echo')return t<.12?-1:t<.62?s.show[0]:t<.77?-1:t<1.27?s.show[1]:-1;
 if(s.mode==='cut')return (s.phase+Math.floor(t/s.rate))%4;
 return -1;
}
function hint43(m){
 const s=m.circuit;
 if(s.done)return s.success?X('Signal held','Đã giữ tín hiệu'):X('Signal lost','Mất tín hiệu');
 switch(s.mode){
 case 'echo':return m.elapsed<1.33?X('Watch','Ghi nhớ')+'  ·  '+(m.elapsed<.72?'1':'2')+'/2':X('Repeat','Nhắc lại')+'  '+s.step+'/2';
 case 'reverse':return X('Reverse','Đảo')+'   '+s.show.map(i=>signs43[s.code[i]]).join('  ')+'   '+s.step+'/2';
 case 'bridge':return X('Link pair','Nối cặp')+'  '+s.step+'/2';
 case 'fault':return X('Find anomaly','Tìm vệt lạ');
 case 'beat':return X('Green','Vạch xanh')+'  '+s.step+'/2';
 case 'cut':return X('Cut lit line','Cắt đường sáng');
 }
}
function instrument43(g,p,s){
 const status=hint43(g.module);
 const keys=s.mode==='beat'?'<button class="meter40" data-action="circuit40" data-index="0" aria-label="'+E(status)+'" '+(s.done?'disabled':'')+'><i></i><span></span></button>':
 s.code.map((k,i)=>{
  const glyph=s.mode==='fault'?'<svg width="90%" height="100%" viewBox="0 0 44 24"><path fill="none" stroke="currentColor" stroke-width="2.5" d="M1 13H9 L14 '+[1,6,21,2][k]+' L20 '+[21,3,3,5][k]+' L28 '+[11,20,16,2][k]+' L33 13H43"/></svg>':s.mode==='cut'?'0'+(i+1):signs43[k];
  return '<button data-action="circuit40" data-index="'+i+'" aria-label="'+E(status)+' '+(i+1)+'" '+(s.done?'disabled':'')+' class="'+(s.step&&i===s.want[0]?'hit40':'')+'">'+glyph+'</button>';
 }).join('');
 return '<div class="touchFace circuit40 instrument43 '+(s.done?s.success?'won':'missed':'')+'"><header><b>'+E(status)+'</b></header><nav>'+keys+'</nav></div>';
}
function meter43(m){
 const s=m.circuit,board=$('.instrument43');if(!board||s.done)return;
 const i=cue43(m);
 if(s.mode==='beat'){
  const marker=board.querySelector('.meter40 span');
  if(marker)marker.style.left=100*circuitPhase40(m)+'%';
 }
 if(s.mode==='echo'||s.mode==='cut'){
  const header=board.querySelector('header b'),hint=hint43(m);
  if(header.textContent!==hint)header.textContent=hint;
  s.cue=i;
  board.querySelectorAll('nav button').forEach((b,j)=>b.classList.toggle('lit43',i===j));
 }
}
function press43(g,m,s,i){
 if(s.mode==='echo'&&m.elapsed<1.33)return;
 if(s.mode==='beat'&&i!==0)return;
 if(s.mode==='bridge'&&s.step===1&&i===s.want[0])return;
 let ok=i===s.want[s.step];
 if(s.mode==='beat'){
  const pass=Math.floor(m.elapsed/1.21);
  if(pass===s.pass)return;
  ok=Math.abs(circuitPhase40(m)-.5)<=.23;s.pass=pass;
 }else if(s.mode==='cut')ok=i===cue43(m);
 else if(s.mode==='bridge'&&s.step===0&&i===s.want[1]){s.want.reverse();ok=true}
 if(ok)s.step++;
 if(!ok||s.step===s.want.length){
  resolve40(g,m,s,ok);
  play38(ok?'kit-radio':'v8-relay',.79,ok?1.07:.62);
  if(ok)reply38(g.candidates.find(c=>c.id===s.id),true);
 }
 save();
 const board=$('#tabletop .instrument43');
 if(board){board.outerHTML=console40(g,protocol());meter43(m)}
}
function task40(p,s){
 if(s.version===43)return P(p.panel.tag)+' · '+hint43(S.current.module);
 const first=s.values[s.deck.indexOf(s.want[0])],second=s.values[s.deck.indexOf(s.want[1])];
 const tag=P(p.panel.tag);
 const hint={
  match:X('Find '+first,'Tìm '+first),
  order:(s.step?'✓ ':'')+first+' → '+second,
  odd:X('Pick the odd one','Chọn số khác'),
  max:X('Pick highest','Số lớn nhất'),
  min:X('Pick lowest','Số nhỏ nhất'),
  pulse:X('Tap on the stripe','Bấm trong vạch')
 }[s.mode];
 return tag+' · '+hint;
}
function console40(g,p){
 const s=circuit40(g,p);
 if(s.mode==='lens')return finder42(g);
 if(s.version===43)return instrument43(g,p,s);
 const status=s.done?s.success?X('Signal kept','Giữ được tín hiệu'):X('Signal lost','Mất tín hiệu'):task40(p,s);
 const keys=s.mode==='pulse'?`<button data-action="circuit40" data-index="0" class="meter40" aria-label="${E(status)}" ${s.done?'disabled':''}><i></i><span></span></button>`:
 s.values.map((n,i)=>`<button data-action="circuit40" data-index="${i}" ${s.done?'disabled':''} class="${s.step&&s.deck[i]===s.want[0]?'hit40':''}">${n}</button>`).join('');
 return `<div class="touchFace circuit40 ${s.done?s.success?'won':'missed':''}"><header><b>${E(status)}</b></header><nav>${keys}</nav></div>`;
}
function circuitPhase40(m){return .5-.5*Math.cos(2*Math.PI*m.elapsed/2.42)}
function pulse40(m){
 if(m.circuit?.version===43)return meter43(m);
 if(m.circuit?.mode!=='pulse'||m.circuit.done)return;
 const cursor=$('.meter40 span');
 if(cursor)cursor.style.left=(100*circuitPhase40(m))+'%';
}
function resolve40(g,m,s,ok){
 if(s.done)return;
 const c=g.candidates.find(v=>v.id===s.id),u=subject(s.id),p=protocol();
 ok=!!(ok&&c&&!c.disabled);
 s.done=true;s.success=ok;s.at=m.elapsed;
 if(ok){
  c.health=clamp(c.health+6);c.fatigue=clamp(c.fatigue-8);
  s.saved=m.atRisk===c.slot;
  if(s.saved)delete m.atRisk;
 }
 const held=s.mode==='lens'?(s.saved?['Rescued on film','Đã cứu khi chụp']:ok?['Print captured','Đã chụp dấu']:['Exposure missed','Lỡ lần chụp']):s.saved?['Intercepted a fatal fault','Chặn lỗi chí mạng']:ok?['Signal restored','Đã khôi phục tín hiệu']:['Signal lost','Mất tín hiệu'];
 addJournal(p.id+' / '+p.title.en+' · '+u.name+' · '+held[0],p.id+' / '+p.title.vi+' · '+u.name+' · '+held[1],'decision');
}
function act40(i){
 const g=S.current,m=g?.module,s=m?.circuit;
 if(S.phase!=='trial'||!s||s.done||m.status!=='running'||manualPause||hiddenPause||papersOpen||!$('#modalLayer').hidden||!(i>=0&&i<4))return;
 if(s.mode==='lens')return;
 if(s.version===43)return press43(g,m,s,i);
 const ok=s.mode==='pulse'?Math.abs(circuitPhase40(m)-.5)<=.23:s.deck[i]===s.want[s.step];
 if(!ok||++s.step===s.want.length){
  resolve40(g,m,s,ok);
  play38(s.success?'kit-radio':'v8-relay',.84,s.success?1.08:.68);
 }
 save();const panel=$('#tabletop .testBank .circuit40');if(panel){panel.outerHTML=console40(g,protocol());pulse40(m)}
}
function eventLabel40(m){
 const s=m.circuit;
 if(!s?.done)return '';
 return subject(s.id).name+' / '+(s.saved?X('Fatal fault averted','Chặn lỗi chí mạng'):s.success?X('+6 health · −8 fatigue','+6 sức khỏe · −8 mệt'):X('Signal lost','Mất tín hiệu'));
}

function trialDesk(g,m){
 const tests=trialIds(g),index=g.protocolIndex,review=m.status==='review',running=m.status==='running';
 const active=g.candidates.filter(c=>!c.disabled),count=Object.keys(m.records).length;
 const ready=review&&active.every(c=>m.records[c.id]);
 const file=review?X('Score sheet','Phiếu chấm'):X('Test file','Hồ sơ kiểm định');
 const title=P(protocol().title);
 const keys=tests.map((id,i)=>{
  const past=i<index,current=i===index;
  const test=DATA.protocols.find(p=>p.id===id);
  const caption=(current&&m.status==='setup'?X('Start test','Chạy bài'):X('Test','Bài'))+' '+(i+1)+' · '+P(test.title)+' · '+test.duration+X('s real time',' giây thực');
  return `<button type="button" data-action="runTest" data-index="${i}" class="${past?'filed':current?m.status:'locked'}" title="${E(caption)}" aria-label="${E(caption)}" ${current?'aria-current="step"':''} ${current&&m.status==='setup'?'':'disabled'}><i></i>${i+1}${past?'<small>✓</small>':''}</button>`;
 }).join('');
 let buttons=
 `<div class="testBank" role="group" aria-label="${X('Chamber controls','Điều khiển buồng')}">
  ${running?console40(g,protocol()):`<div class="touchFace">
   <header><span>${running?X('LIVE','CHẠY'):review?X('GRADE','CHẤM'):X('TEST','BÀI')} ${index+1}</span><b>${E(title)}</b></header>
   <nav>${keys}</nav>
  </div>`}</div>
  <button data-action="liftDossier" class="paperTab" aria-label="${file} ${protocol().id}"><b>${file}</b><span>${protocol().id} · ${review?count+' / '+active.length:formatTrialTime(protocol().worldSeconds)}</span></button>`;
 if(running){
  buttons+=tabletopButton('pauseTrial',manualPause?T('resume'):T('pause'),title,'callBell');
  if(protocol().critical&&!m.released)buttons+=tabletopButton('requestEmergency',X('EMERGENCY RELEASE','MỞ CỨU KHẨN'),X('Unauthorized: one incident','Trái lệnh: một vi phạm'),'rejectStamp');
 }
 if(m.status==='setup'){
  buttons+=markupButton('prepare42',glyph42(index42(g))+'<b>'+X('Contact print','Chụp dấu')+'</b>','arm42');
  const c=g.candidates[g.selected],sent=g.mail41,kept=S.records[c.id]?.seal41;
  buttons+=btn('route41',sent?(sent.kind==='lost'?X('Lost','Đã hủy'):X('✓ Sent','✓ Đã gửi')):(kept?'✓ ':'')+X('Chute 09','Ống thư 09'),'chute41','',!!sent||c.disabled);
 }
 if(review)buttons+=tabletopButton('signProtocol',X('SIGN PROTOCOL','KÝ BÀI'),count+' / '+active.length,'admitStamp',!ready);
 return buttons;
}
function formatTrialTime(sec){
 return [Math.floor(sec/60),Math.floor(sec%60)].map(v=>String(v).padStart(2,'0')).join(':');
}
function syncTrialClock(){
 const clock=$('#trialClock');
 clock.hidden=S.phase!=='trial';
 if(clock.hidden)return;
 const m=S.current.module,p=protocol(),ratio=m.status==='review'?1:clamp(m.elapsed/p.duration,0,1);
 const state=manualPause&&m.status==='running'?X('PAUSE','DỪNG'):m.status==='review'?X('END','XONG'):m.status==='running'?X('LIVE','CHẠY'):X('READY','CHỜ');
 const key=[p.id,state,Math.floor(ratio*p.worldSeconds)].join('-');
 if(clock.dataset.key!==key){
  clock.dataset.key=key;
  clock.children[0].textContent=p.id+' · '+state;
  clock.children[1].textContent=formatTrialTime(ratio*p.worldSeconds);
  clock.children[2].textContent='/ '+formatTrialTime(p.worldSeconds);
  clock.style.setProperty('--progress',ratio*100+'%');
 }
}
function syncDiegeticHUD(){
 if(!S||!['game','assets'].includes(mode))return;
 channelPanel();syncTrialClock();const d=day(),g=S.current,phase=S.phase,n=$('#ledShift');if(!n)return;
 const observe=$('#observeResident');
 observe.hidden=phase!=='screen'||!!S.clearance||papersOpen||prefs.reduced||!!portraitDeparture||!delivery50?.record.delivered50;
 const label=X('Observe','Quan sát');
 if(observe.firstElementChild.textContent!==label)observe.firstElementChild.textContent=label;
 const inConsole=n.closest('.testBank');
 n.textContent=inConsole?'GOLIATHUS':`GOLIATHUS · ${X('SHIFT','CA')} ${String(d.day).padStart(2,'0')}/29`;
 if(inConsole)n.dataset.day=X('DAY ','CA ')+String(d.day).padStart(2,'0')+'/29';else delete n.dataset.day;
 $('#ledPhase').textContent=manualPause?X('PAUSED','TẠM DỪNG'):phase==='screen'?T('screen'):(g?lineage(g.lineage).name+(phase==='trial'?' · '+protocol().id:''):T(phase));
 const accepted=phase==='screen'?DATA.subjects.filter(u=>u.batch===d.batch&&humanRecord(u).status==='fit').length:null;
 $('#ledQuota').textContent=(accepted!==null?`${X('IN','NHẬN')} ${accepted}/${batch().quota} · `:'')+`${X('TRUST','TIN')} ${S.trust} · ${X('SUPPORT','HỖ TRỢ')} ${S.supplies}`;
 $('#ledDiscipline').textContent=`${X('INCIDENTS','VI PHẠM')} ${S.violations.length}/3`;
 $('#ledTerminal').dataset.alarm=S.violations.length?'true':'false';

 $('#mentorName').textContent=X('INHALANT · PREVIOUS SHIFT','INHALANT · NHÂN VIÊN CA TRƯỚC');
 el.work.dataset.phase=phase;
 if(phase!=='screen'&&!papersOpen)$('#mentor').hidden=true;
}
function syncImmersive(){if(!S||!['game','assets'].includes(mode))return;syncImmersiveV6();checkpoint45();auditDesk46();$('#tabletop').inert=papersOpen&&(!live45()||desk45?.compare51);syncDiegeticHUD();if(S.current){imageByKey('line'+S.current.lineage);imageByKey(responseSheet(S.current.lineage));imageByKey(flowSheet(S.current.lineage));imageByKey('echo'+S.current.lineage);imageByKey('instinct'+S.current.lineage);imageByKey('remains');}sound.update();}



let desk45=null;


// Assign recalled lots using the actual queue, retaining its original quota.
// A counterfeit substitutes for an invalid file, never for a valid resident or a mimic.

// Each docket covers three adjacent appointments. Wrong answers and ticket swaps
// replace existing bad files, leaving the number of viable admissions unchanged.
const words53=[['Ash','Tro'],['Salt','Muối'],['Iron','Sắt'],['Coal','Than'],['Bone','Xương'],['Glass','Kính'],['Wax','Sáp'],['Lead','Chì'],['Dust','Bụi'],['Rust','Gỉ'],['Blood','Máu'],['Silk','Tơ']];
function summons53(people,shift,seed,invalid,clear){
 const amount=shift.day<6?2:shift.day<16?3:5;
 const pivot=seed%(invalid.length||1);
 const suspects=invalid.slice(pivot).concat(invalid.slice(0,pivot)).slice(0,Math.ceil(invalid.length/3));
 const ordinary=people.filter(sourceQualified);
 const invited=new Set([ordinary[0],...ordinary.filter((_,i)=>i%2===seed%2),...ordinary].slice(0,amount));
 const order=people.slice().sort((a,b)=>a.id.localeCompare(b.id));
 const page=order.map((u,i)=>({
  id:u.id,name:u.name,ref:u.reference.slice(-4),
  no:String((seed*11+i*37)%900+100),
  word:(seed+i*5)%words53.length,digit:(i*3+seed)%10
 }));
 return people.map(u=>{
  const bad=suspects.indexOf(u);
  if(bad<0&&!invited.has(u))return u;
  const index=order.indexOf(u),start=Math.min(Math.floor(index/3)*3,order.length-3);
  const entries=page.slice(start,start+3),own=page[index],other=entries[(index-start+1)%3];
  const swap=bad>=0&&(seed+bad)%3===1;
  const code=swap?other.no:own.no;
  const word=bad>=0&&!swap&&shift.day<6?other.word:own.word;
  const digit=bad>=0&&!swap&&shift.day>=6?(own.digit+1)%10:own.digit;
  const docket53={day:shift.day,entries,code,word,digit};
  return bad<0?{...u,docket53}:clear(u,{docket53});
 });
}
function ticketFault53(u){
 const a=u.docket53;
 if(!a)return '';
 const row=a.entries.find(v=>v.id===u.id);
 if(a.code!==row.no)return 'ticket';
 return a.word===row.word&&a.digit===row.digit?'':'word';
}
function password53(v){return X(...words53[v.word])+' '+v.digit}
function papers53(u,r,d){
 const a=u.docket53;
 if(!a)return '';
 const name=X('Call sheet','Sổ hẹn'),asked=r.interview53;
 return `<section class="roll53">
 <header><strong>${name}　/　${String(a.day).padStart(2,'0')}</strong><span>NEXUS</span></header>
 <div class="labels53"><span>${X('Name · ID','Tên · ID')}</span><span>№</span><span>${X('Password','Mật khẩu')}</span></div>
 ${a.entries.map((x,i)=>markupButton('row53',`<span>${E(x.name)} <small>${E(x.ref)}</small></span><b>${x.no}</b><span>${password53(x)}</span>`,'',`data-index="${i}" aria-pressed="${d.bookmark53===i}"`)).join('')}
 <small>${X('Mark a row · Check number and reply','Ghim dòng · So số phiếu và lời khai')}</small></section>
 <aside class="ticket53">
 <header><span>${X('Summons','Giấy hẹn')}　/　${String(a.day).padStart(2,'0')}</span><b>№ ${a.code}</b></header>
 <div><b>${E(u.name)}</b><span>ID　····${E(u.reference.slice(-4))}</span></div>
 <section aria-live="polite">${asked?`<span>${X('Reply','Lời khai')}</span><strong>“${password53(a)}”</strong>`:X('Ask for the password.','Hỏi khách mật khẩu.')}</section>
 ${btn('ask53',asked?X('Ask again','Hỏi lại'):X('Question visitor','Hỏi khách'))}</aside>`;
}
function interview53(u,r,d){
 const a=u.docket53;
 if(!a)return;
 const replay=r.interview53;
 r.interview53=true;
 d.pin="summons";d.uv=false;d.light=false;
 const reply=[
  X('They made me repeat it all night.','Họ bắt tôi đọc cả đêm.'),
  X('I was told to burn the note.','Họ dặn tôi đốt mảnh giấy.'),
  X('That’s what the guard whispered.','Lính gác thì thầm như thế.'),
  X('I wrote it on my palm.','Tôi ghi lên lòng bàn tay.'),
  X('Do they ask everyone twice?','Ai cũng bị hỏi hai lần sao?'),
  X('My brother used the same door.','Anh tôi cũng qua cửa này.')
 ];
 d.notice=u.name+' · '+password53(a)+'. '+reply[(permit(u).n+(replay?2:0))%reply.length];
 deskReply={id:u.id,start:time,success:true,property:!!replay};
 play38('answer',.65,.85+u.stats.memory%13*.021);
 if(!replay)save();
}

function issueOrders52(ids,b){
 const split=S.queueSplit[b]??Math.ceil(ids.length/2),days=DATA.schedule.filter(d=>d.kind==='screen'&&d.batch===b);
 const queue=[];
 for(const shift of days){
  const group=days.length===1?ids:shift.part?ids.slice(split):ids.slice(0,split);
  const people=group.map(id=>{
   const u=subject(id),mask46=S.masks46[b][id];
   return mask46?clearedPaper(u,{mask46}):u;
  });
  const stock=people.filter(u=>!u.mask46&&!sourceQualified(u));
  // Rotate the affected file, but make it reproducible when the queue is restored.
  const seed=group.reduce((v,id)=>(v*31+permit(subject(id)).n)%10007,shift.day);
  const validTones=people.filter(sourceQualified).map(u=>permit(u).tone);
  const mixed=stock.filter(u=>validTones.includes(permit(u).tone));
  const pool=mixed.length?mixed:stock;
  const target=pool[seed%(pool.length||1)]||people[0];
  if(!target)continue;
  const tones=[...new Set([target,...people.filter(sourceQualified),...people].map(u=>permit(u).tone))].slice(0,shift.day<6?1:shift.day<16?2:3);
  const order=shift.day;
  const affected=stock.filter(u=>tones.includes(permit(u).tone));
  const first=affected.indexOf(target);
  const selected=affected.slice(first).concat(affected.slice(0,first)).slice(0,Math.ceil(stock.length/3));
  const visitors=summons53(people,shift,seed,stock.filter(u=>!selected.includes(u)),clearedPaper);
  const plain=visitors.filter(u=>sourceQualified(u)&&!u.docket53&&!tones.includes(permit(u).tone));
  const pool54=plain.length?plain:visitors.filter(u=>sourceQualified(u)&&!u.docket53);
  const typo=pool54.length?pool54[seed%pool54.length]:null;
  for(let u of visitors){
   if(u===typo)u={...u,misprint54:true};
   if(!tones.includes(permit(u).tone)){queue.push(u);continue}
   if(selected.includes(u)){
    queue.push(clearedPaper(u,{orderUV52:order,revoked52:true}));
   }else queue.push({...u,orderUV52:order});
  }
 }
 return queue;
 function clearedPaper(u,extra){
  return {...u,...extra,review:{...u.review,archiveFeature:null,tests:{...u.review.tests,identity:[0,0,0,0]}}};
 }
}
function uvPattern52(u,submitted){
 const n=u.orderUV52,seed=permit(u).tone+n*7;
 const code=String(1000+((seed*337+199)%9000)).split('');
 const shapes=[seed%6,(seed*3+2)%6,(seed+Math.floor(n/3)+1)%6,(seed*5+4)%6];
 if(submitted&&u.revoked52){
  const j=(permit(u).n+n)%4;
  if(n>=6&&j%2)code[j]=String((+code[j]+1)%10);
  else shapes[j]=(shapes[j]+1+n%4)%6;
 }
 return {code:code.join(''),shapes};
}
function uvPlate52(u,submitted){
 const {shapes,code}=uvPattern52(u,submitted);
 const marks=[
  'M3 12 Q12 0 21 12 Q12 24 3 12Z M10 12a2 2 0 1 1 4 0a2 2 0 1 1 -4 0',
  'M12 3L21 20H3Z M12 9v6',
  'M12 2L21 12L12 22L3 12Z M8 12h8',
  'M17 4a9 9 0 1 0 0 16Q6 12 17 4Z',
  'M3 7L12 15L21 7 M3 13L12 21L21 13',
  'M12 2v20M3 7l18 10M3 17L21 7'
 ];
 const caption=submitted?X('Ink on pass','Mực trên giấy'):X('Shift order','Lệnh ca');
 return `<section class="uvPlate52" aria-label="${caption}"><small>${caption}　/　${E(permit(u).label)}</small><div>${shapes.map(i=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${marks[i]}"/></svg>`).join('')}</div><b>UV　·　${code}</b></section>`;
}
function lightDesk52(u,d){
 const active=!!d.uv;
 const tip=active?X('Security ink · Lamp on','Mực chìm · Đèn đang bật'):X('Order','Lệnh ca')+' '+u.orderUV52+'　·　'+(humanRecord(u).readUV52?X('UV viewed','Đã soi UV'):X('UV required','Phải soi UV'));
 return `<div class="order52"><span>${tip}</span>${btn('uv52',active?X('Lamp off','Tắt đèn'):X('UV lamp','Soi UV'),'',`aria-pressed="${active}"`)}</div>`;
}
function fault46(u){
 const fault=ticketFault53(u);
 if(fault)return fault==='ticket'?X('Wrong ticket number','Sai số phiếu hẹn'):X('Wrong password','Sai mật khẩu');
 if(u.revoked52)return X('Counterfeit UV mark','Dấu UV giả');
 if(u.mask46)return X('Impostor','Kẻ giả dạng')+' · '+X(...marks47[u.mask46].slice(1));
 const i=u.review.tests.identity.findIndex(Boolean);
 return [X('Appearance','Nhân dạng'),alias46(u)?X('Name','Tên'):'ID',X('Seal','Con dấu'),X('Print','Vân tay')][i];
}
function sourceQualified(u){return !ticketFault53(u)&&!u.mask46&&!u.revoked52&&!u.review.tests.identity.some(Boolean)}
const alias46=u=>u.review.tests.identity[1]&&u.batch>0&&permit(u).n%3===0;
function live45(){
 return mode==='game'&&S?.phase==='screen'&&!S.clearance&&!intakeCue()&&!humanRecord(currentSubject()).decision;
}

// Read the actual glyph bounds. A single continuous string can contain narrow and wide letters.
function alignID47(root){
 const strips=[...root.querySelectorAll('.number46 span')];
 const range=document.createRange();
 const bounds=(el,i)=>{
  range.setStart(el.firstChild,i);range.setEnd(el.firstChild,i+1);
  return range.getBoundingClientRect();
 };
 function select(index){
  for(const el of strips){
   const box=el.getBoundingClientRect(),char=bounds(el,index);
   el.style.setProperty('--left47',100*(char.left-box.left)/box.width+'%');
   el.style.setProperty('--width47',100*char.width/box.width+'%');
  }
 }
 for(const el of strips){
  let active=-1;
  function point(e){
   let i=0;
   while(i<19&&bounds(el,i).right<e.clientX)i++;
   if(i!==active){select(i);active=i}
  }
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);point(e)};
  el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId)||e.pointerType==='mouse')point(e)};
  el.onpointerleave=()=>{active=-1};
  el.onpointerup=()=>{active=-1};
 }
}

// The original registry never changes. An amendment can itself be a forgery.
function mismatch54(u){
 return u.misprint54||(!alias46(u)&&u.review.tests.identity[1]);
}
function passID54(u,r){
 if(!mismatch54(u))return u.reference;
 if(!r.amended54)return wristCode(u,true);
 if(u.misprint54)return u.reference;
 const index=((u.review.digitIndex??0)+7+permit(u).n%9)%20;
 return u.reference.slice(0,index)+(u.reference[index]==='4'?'A':'4')+u.reference.slice(index+1);
}
function askID54(u,d){
 const r=humanRecord(u);
 if(!mismatch54(u))return false;
 if(!r.amended54){r.amended54=true;save();play38('handoff45',.69,1.12)}
 const replies=[
  X('They reprinted it downstairs. Please read the new line.','Họ in lại ở tầng dưới. Anh xem dòng mới đi.'),
  X('The clerk told me to show this strip if you asked.','Họ dặn khi nào anh hỏi mới đưa mảnh này.'),
  X('They crossed one number out. Is this copy enough?','Họ gạch một số. Bản này đã đủ chưa?')
 ];
 d.pin=3;d.light=false;d.uv=false;
 d.notice=u.name+' · '+replies[permit(u).n%replies.length];
 deskReply={id:u.id,start:time,success:true,property:true};
 return true;
}
function stampControl54(root){
 const pass=root.querySelector('.pass45'),tip=root.querySelector('.hint54');
 for(const die of root.querySelectorAll('.dies45 button')){
  let state;
  die.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   die.setPointerCapture(e.pointerId);
   state={id:e.pointerId,x:e.clientX,y:e.clientY};
  };
  const inside=e=>{
   const b=pass.getBoundingClientRect();
   return e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom;
  };
  die.onpointermove=e=>{
   if(state?.id!==e.pointerId)return;
   if(!state.ghost){
    if(Math.hypot(e.clientX-state.x,e.clientY-state.y)<6)return;
    const ghost=state.ghost=document.createElement('b');
    ghost.className='ink54 '+die.className;ghost.textContent=die.textContent;
    root.append(ghost);
    tip.textContent=X('Release on visitor pass · elsewhere cancels','Thả lên giấy khách · Thả ngoài để hủy');
   }
   const b=root.getBoundingClientRect();
   state.ghost.style.left=(e.clientX-b.left)*100/b.width+'%';
   state.ghost.style.top=(e.clientY-b.top)*100/b.height+'%';
   state.ghost.classList.toggle('active54',inside(e));
   pass.classList.toggle('target54',inside(e));
  };
  function stop(e){
   if(state?.id!==e.pointerId)return;
   const dragged=!!state.ghost;
   state.ghost?.remove();state=null;
   pass.classList.remove('target54');
   if(!dragged)return;
   tip.textContent=X('Tap a stamp or drag it onto the pass','Bấm dấu hoặc kéo lên giấy khách');
   // Pointer capture keeps the synthetic click on the die even after an aborted drop.
   const block=ev=>{
    if(ev.detail&&ev.target===die){ev.stopImmediatePropagation();ev.preventDefault()}
   };
   document.addEventListener('click',block,true);
   setTimeout(()=>document.removeEventListener('click',block,true),400);
   if(e.type==='pointerup'&&inside(e)&&die.isConnected)die.click();
  }
  die.onpointercancel=die.onpointerup=die.onlostpointercapture=stop;
 }
}

function checkpoint45(){
 const root=$('#checkpoint45'),on=papersOpen&&live45();
 root.hidden=!on;el.work.classList.toggle('front45',on);
 if(!on){el.work.classList.remove('reading51');if(root.firstChild)root.replaceChildren();desk45=null;return}
 const u=currentSubject(),r=humanRecord(u),t=transfer40(u);
 if(desk45?.id!==u.id)desk45={id:u.id,light:false,notice:''};
 const d=desk45,call=r.phone45||r.assessments.identity.registry;
 root.classList.toggle('quiet45',!!prefs.reduced);
 root.classList.toggle('lit46',d.light);
 root.classList.toggle('inspectUV52',!!d.uv);
 root.classList.toggle('underOrder52',!!(u.orderUV52&&d.compare51));
 el.work.classList.toggle('reading51',!d.compare51);
 const paper=side=>{
  const stamp=(permit(u).n+day().day*3+u.district.charCodeAt(0)+(side&&t.forged?1:0))%8;
  const art=i=>identityArt(i,side?u.review.tests.identity[i]:0,u,!side);
  const name=side&&alias46(u)?u.name.slice(0,-1)+(u.name.endsWith('e')?'a':'e'):u.name;
  const code=side?passID54(u,r):u.reference;
  const [x,y,x2,y2,,lip]=portraitInfo(u).face;
  return `<article class="slip45 ${side?'pass45 tone'+permit(u).tone:'ledger45'}">
   <header><b>${d.light?E(name):side?E(permit(u).label):X('NEXUS · REGISTRY','NEXUS · SỔ GỐC')}</b><span>${side?(d.light?X('● SCAN','● BẢN SOI'):X('Visitor','Khách')):X('Archive','Lưu trữ')}</span></header>
   <div class="bio45">${d.uv?uvPlate52(u,side):''}<button data-action="light46" aria-label="${X('Inspect face','Soi mặt')}" class="slot45 photo45" style="--px:${(x+x2)/4}%;--zoom47:${Math.min(1.78,165/(lip+18))}">${art(0)}</button>
   <div class="list45"><div><b>${E(name)}</b></div><div>${u.age} · ${T(u.sex==='F'?'female':'male')}</div>
   <div>${X('District','Khu')}　<b>${side?t.dest:u.district}</b></div></div></div>
   <div class="number46 ${side&&r.amended54?'amended54':''}"><b>${d.compare51?'ID ?':'ID'}</b><span>${code}</span></div>
   <div class="seals45"><div class="slot45"><i class="issuer45" style="background-position:${stamp%4*100/3}% ${stamp<4?0:100}%"></i><small>${X('Issuer','Cơ quan')}</small></div>
   ${[2,3].map(i=>`<div class="slot45">${art(i)}<small>${i===2?X('Seal','Con dấu'):X('Print','Vân tay')}</small></div>`).join('')}</div></article>`;
 };
 const lead=!d.uv&&u.docket53&&!r.interview53?X('Check ticket and password against the call sheet. Any mismatch means refusal.','Dò số phiếu và mật khẩu theo tên trong sổ hẹn. Sai thì loại.'):d.uv?X('Compare the four marks and lot number. Refuse any difference.','So bốn hình và mã lô. Lệch một chi tiết thì báo loại.'):u.orderUV52?X('Check UV. Tap a field to ask. Call for transfers.','Soi UV. Chạm để hỏi. Đổi khu thì gọi xác minh.'):X('Tap a detail to ask. ID differs? Tap ID ? and recheck. New district? Call the old one.','Chạm mục để hỏi. ID khác thì bấm ID ? rồi so lại. Đổi khu phải gọi khu cũ.');
 const lens=X('Check both faces before and after knocking. A startle alone proves nothing.','So hai mặt trước và sau khi gõ kính. Giật mình chưa đủ để kết luận.');
 if(!d.compare51){
  root.innerHTML=`<header><strong>${X('Submitted papers','Giấy đã nộp')}</strong><span>${S.cursor+1} / ${daySubjects().length}</span>${btn('lowerPapers',X('↓ Desk','↓ Hạ giấy'))}</header>
   ${paper(1)}<div class="readNote51">${X('Open the registry on the right','Chọn Sổ gốc bên phải để đối chiếu')}　→</div>`;
  const canvas=root.querySelector('.eyeInk');
  if(canvas)d.live=portraitRig(canvas,u,false);
  return;
 }
 root.innerHTML=`<header><strong>${X('INTAKE','TIẾP NHẬN')}　${S.cursor+1} / ${daySubjects().length}</strong><span>${X('Admitted','Đã nhận')} ${admitted().length} / ${batch().quota}　·　${X('Incidents','Vi phạm')} ${S.violations.length}/3</span>
 <small class="hint54">${X('Tap a stamp or drag it onto the pass','Bấm dấu hoặc kéo lên giấy khách')}</small>${btn('how45',X('Rules','Quy định'))+btn('lowerPapers',X('↓ Desk','↓ Hạ giấy'))}</header>
 <div class="spread45">${paper(0)}${paper(1)}
 <section class="panel45">${u.orderUV52?lightDesk52(u,d):''}<div class="voice45"><b>${d.pin!=null?X('INTERCOM · STATEMENT','LIÊN LẠC · LỜI KHAI'):'INHALANT　/　'+X('INTAKE','TIẾP NHẬN')}</b><span aria-live="polite">${E(d.notice||(d.light?lens:lead))}</span></div>
 <nav>${btn('light46',d.light?X('Papers','Hồ sơ'):X('Inspect','Soi mặt'))+btn('knock47',X('Knock','Gõ kính'))+btn('dial45',X('Call','Gọi khu'))}</nav>
 <div class="proof45">${X('Alert','Cảnh báo')} · ${X('Mimics','Giả dạng')} × ${maskCount46(day())}<span>${call?(t.forged?X('Denied','Khu bác bỏ'):X('Confirmed','Đã xác minh')):E(u.district)}</span></div>
 <div class="dies45">${btn('accept45',X('Admit','Nhận'),'green45')+btn('deny45',X('Refuse','Báo loại'),'red45')}</div></section></div>${papers53(u,r,d)}`;
 linkFields51(root,d);stampControl54(root);
 d.key=root.querySelector('[data-action=knock47]');
 if(r.knocks&&d.light&&!d.notice){
  const voice=root.querySelector('.voice45');
  voice.innerHTML=`<b>${X('Knocks saved · Less interference','Đã ghi nhịp · Giảm nhiễu bản ghi')}</b>${trace52(knockCode(u).slice(0,6).join(''))}<span>${X('Watch the face as it settles.','Đợi nét mặt trở lại rồi so ảnh.')}</span>`;
  d.led52=voice.querySelector('.trace52');
 }else d.led52=null;
 alignID47(root);
 root.querySelectorAll('.eyeInk').forEach((c,i)=>{
  const paint=portraitRig(c,u,i===0);if(i===1)d.live=paint;
 });
}
function rules46(){
 modal(X('Intake orders','Lệnh tiếp nhận'),`<div class="rules45"><p>${X('ID differs? Tap ID ? and recheck all 20 characters on the new strip. Refuse any remaining mismatch in ID, name, age, sex, issuer, seal, print or UV marks and lot. Call the old district for transfers.','ID lệch thì bấm ID ? rồi dò lại 20 ký tự trên dải mới. Loại nếu còn sai ID, tên, tuổi, giới tính, phù hiệu, dấu, vân tay, hình UV hoặc mã lô. Đổi khu phải gọi khu gốc.')}</p>
 <p>${X('Compare both faces at rest. Check the hairline, ears, eyelids, nose, lips and skin. Knock to record their reply and filter noise in the lab. A startle alone proves nothing.','So hai mặt lúc đứng yên. Nhìn chân tóc, tai, mí mắt, mũi, môi và da. Gõ kính để ghi nhịp đáp và lọc nhiễu ở phòng thí nghiệm. Giật mình chưa đủ để kết luận.')}</p>
 <p>${X('Summons? Find the name and last four ID characters. Check the ticket number and ask for the password. Refuse any mismatch. Three incidents end your post.','Có giấy hẹn thì dò tên và bốn ký tự cuối ID trong sổ. So số phiếu và hỏi mật khẩu. Sai thì loại. Ba lần sai sẽ mất chức.')}</p></div>`,btn('closeModal',T('close'),'primary'),'rules45');
}
// Physical buttons bring the appropriate stamp to the papers first.
document.addEventListener('click',event=>{
 const key=event.target.closest('#tabletop [data-action]')?.dataset.action;
 if(!['markFit','reportReject'].includes(key)||papersOpen||!live45())return;
 event.preventDefault();event.stopImmediatePropagation();sound.unlock();setPapers(true);

},true);

// A statement is a clue, never an automated verdict. Mark the same physical
// fields on both sheets, including on an otherwise clean file.
function question51(u,d,index){
 if(index===3&&askID54(u,d))return;
 const t=transfer40(u),code=wristCode(u,false);
 const lines=[
  [X(`My name is ${u.name}. That's how I signed.`,`Tôi là ${u.name}. Tôi đã ký tên đó.`),X(`${u.name}. They misspelled it once before.`,`${u.name}. Họ từng viết sai tên tôi rồi.`)],
  [X(`I'm ${u.age}. Why ask twice?`,`Tôi ${u.age} tuổi. Sao anh hỏi hai lần?`),X(`${u.age} years. Check the year of birth.`,`${u.age} tuổi. Anh cứ xem năm sinh.`)],
  [X(`They moved me from ${u.district}. Ask the old office.`,`Họ chuyển tôi từ ${u.district}. Cứ hỏi khu cũ.`),X(`I'm still registered in ${u.district}.`,`Hộ khẩu tôi vẫn ở ${u.district}.`)],
  [X(`The last five? ${code.slice(-5)}. I had to learn them.`,`Năm ký tự cuối à? ${code.slice(-5)}. Tôi phải học thuộc.`),X(`It starts with ${code.slice(0,5)}. Look again.`,`Mã bắt đầu bằng ${code.slice(0,5)}. Anh xem lại đi.`)],
  [X('They changed offices. I used the same counter.','Họ đổi văn phòng. Tôi vẫn nộp ở quầy cũ.'),X('The issuing clerk never looked up.','Người cấp giấy chẳng buồn ngẩng mặt.')],
  [X('The ink was wet when they folded it.','Mực còn ướt khi họ gấp tờ giấy.'),X('They used the stamp from the locked drawer.','Họ lấy con dấu trong ngăn kéo có khóa.')],
  [X('They took my thumbprint twice.','Họ lăn ngón cái của tôi hai lần.'),X('They pressed my finger down themselves.','Chính họ ấn ngón tay tôi xuống.')]
 ];
 d.pin=d.pin===index?null:index;
 d.notice=d.pin==null?'':`${u.name}　/　${lines[index][index===2?Number(!t.move):permit(u).n%2]}`;
 if(d.pin!=null){
  play38('answer',.45,.85+u.stats.memory%15*.02);
  deskReply={id:u.id,start:time,success:true,property:index%2===1};
 }
}
function linkFields51(root,d){
 for(const doc of root.querySelectorAll('.slip45')){
  const fields=doc.querySelectorAll('.list45>div,.number46>b,.seals45>.slot45');
  fields.forEach((node,i)=>{
   node.dataset.action='question51';node.dataset.index=i;
   node.setAttribute('role','button');node.tabIndex=0;
   node.setAttribute('aria-pressed',String(d.pin===i));
   node.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();node.click()}};
  });
 }
}
function openRegistry51(){
 if(!live45())return;
 const r=humanRecord(currentSubject());
 if(!r.read51||!r.delivered50)return;
 if(!papersOpen)setPapers(true);
 else play38('paper41',.75,.95);
 if(!desk45)return;
 desk45.compare51=true;desk45.light=false;desk45.notice='';
 syncImmersive();
 $('#checkpoint45 .ledger45 .photo45')?.focus({preventScroll:true});
}
function gateAction45(action,target){
 if(!live45()||!papersOpen||!desk45)return;
 const u=currentSubject(),r=humanRecord(u),d=desk45,t=transfer40(u);
 if(!d.compare51&&action!=='light46')return;
 if(action==='row53'&&u.docket53){
  const index=Number(target.dataset.index);
  d.bookmark53=d.bookmark53===index?null:index;
  play38('paper41',.4,1.22);return;
 }
 if(action==='ask53'){interview53(u,r,d);return}
 if(action==='uv52'&&u.orderUV52){
  d.uv=!d.uv;d.light=false;d.pin=null;d.notice='';
  if(d.uv){
   r.readUV52=true;save();play38('scan',.35,1.2);
  }else play38('v8-relay',.54,.87);
  return;
 }
 if(action==='question51'){question51(u,d,+target.dataset.index);return}
 if(action==='how45')return rules46();
 if(action==='knock47'){d.uv=false;knock47(u);return;}
 if(action==='light46'){d.uv=false;d.light=!d.light;d.notice='';d.pin=null;play38('kit-radio',.25,1.2);return;}
  if(action==='dial45'){d.pin=null;d.uv=false;
  
  const rank=(permit(u).n+S.dayIndex+u.stats.precision)%3;
  const nums=[0,1,2].map(i=>String(+t.ext+(i-rank)*10));
  const others=nums.filter(v=>v!==t.ext);
  const other=t.move?t.dest:u.district[0]+'-00';
  const directory=[[u.district,t.ext],[other,others[0]],['N-99',others[1]]].sort((a,b)=>a[0].localeCompare(b[0]));
  modal(X('District switchboard','Tổng đài khu')+' · '+u.district,`<section class="dial45"><span>${E(u.name)} · ${E(u.reference)}　 /　${X('Call the district on the original register.','Gọi khu ghi trong sổ gốc.')}</span><div class="directory45">${directory.map(([district,ext])=>'<div><small>'+district+'</small><b>'+ext+'</b></div>').join('')}</div><nav>${nums.map(v=>btn('connect45',v,'','data-line="'+v+'"')).join('')}</nav></section>`,btn('closeModal',T('cancel')),'dial45');return;
 }else if(action==='connect45'&&modalType==='dial45'){
  dismiss();manualPause=false;
  if(target.dataset.line!==t.ext)d.notice=X('Wrong line. Check the extension.','Nhầm máy. Kiểm tra số máy lẻ.');
  else{
   r.phone45=true;r.assessments.identity.registry=true;
   d.notice=t.forged?X('Transfer denied. The seal is counterfeit.','Không có lệnh chuyển. Dấu xác thực giả.'):t.move?X(`Transfer confirmed · ${u.district} → ${t.dest}.`,`Chuyển khu hợp lệ · ${u.district} → ${t.dest}.`):X('Address unchanged.','Địa chỉ không thay đổi.');
   if(!r.logged45){addJournal(u.id+' · District '+u.district+(t.forged?' refused the seal.':' confirmed the address.'),u.id+' · Khu '+u.district+(t.forged?' bác bỏ dấu.':' xác nhận địa chỉ.'));r.logged45=true}
   save();play38('kit-radio',.6,.98);
  }
 }else if(action==='accept45'||action==='deny45'){
  const admit=action==='accept45';
  if(mismatch54(u)&&!r.amended54){
   d.pin=null;d.uv=false;d.light=false;
   d.notice=X('ID discrepancy. Tap ID ? and compare the replacement before stamping.','ID không khớp. Chạm ID ? để lấy bản đính chính rồi dò lại trước khi đóng dấu.');
   play38('v8-relay',.42,.87);return;
  }
  if(admit&&u.docket53&&!r.interview53){
   d.pin=null;d.notice=X('Use the ticket above. Check their password before admission.','Bấm Hỏi khách trên giấy hẹn để kiểm tra mật khẩu trước khi nhận.');return;
  }
  if(admit&&u.orderUV52&&!r.readUV52){
   d.pin=null;d.notice=X('Use the UV lamp before admitting this pass.','Lệnh ca yêu cầu soi UV trước khi nhận.');return;
  }
  if(admit&&t.move&&!r.phone45&&!r.assessments.identity.registry){
   d.pin=null;d.notice=X('Address changed. Confirm with the original district first.','Địa chỉ đã đổi. Gọi khu cũ xác minh trước.');checkpoint45();return;
  }
  play38('v8-stamp',.92,admit?.94:1.06);
  r.desk45={called:!!r.phone45,word:r.interview53&&u.docket53?[u.docket53.word,u.docket53.digit]:null};
  commitHumanDecision(admit?'admit':'report');
  if(S.ending)return;
  if(r.decision){
   if(!r.decision.correct){
    const explain=fault46(u)??X('Valid documents.','Hồ sơ hợp lệ.');
    toast(X('Incident ','Vi phạm ')+S.violations.length+'/3 · '+explain);
   }
   const move=r.decision.action==='admit'?'markFit':'confirmReject';
   portraitDeparture={id:u.id,at:time+(move==='markFit'&&!prefs.reduced?1:0),end:time+(prefs.reduced?0:move==='markFit'?1.65:.65),done:!!prefs.reduced};
   mentorAction(move,target);setPapers(false);
  }
  return;
 }
 checkpoint45();
}

function commitHumanDecision(action){
 if(!live45()||quotaMet())return;
 const u=currentSubject(),r=humanRecord(u);
 const blocked=action==='admit'&&!sourceQualified(u);
 const valid=action==='admit'?sourceQualified(u):!sourceQualified(u);
 S.auditSerial=(S.auditSerial??0)+1;r.decision={action:blocked?'report':action,blocked,correct:valid,day:day().day,serial:S.auditSerial};
 r.status=r.decision.action==='admit'?'fit':'reported';if(r.status==='reported')r.reportedDay=day().day;
 const findingNotice=u.mask46&&!blocked?X('Intercepted','Đã chặn')+' · '+fault46(u):'';
 if(u.mask46){
  const [_,en,vi]=marks47[u.mask46];
  addJournal(u.name+' · Mimic / '+en,u.name+' · Giả dạng / '+vi,'decision');
 }
 if(blocked)addJournal(u.id+' · Admission blocked by identity control.',u.id+' · Sai nhận dạng, hệ thống đã loại.','decision');
 else addJournal(`${u.id}: ${action}; ${valid?'verified':'audit incident'}.`,`${u.id}: ${action==='admit'?'nhận':'báo loại'}; ${valid?'đủ căn cứ':'ghi vi phạm'}.`,'decision');
 save();
 if(!valid){addViolation('decision-'+r.decision.serial,`Incorrect or unsupported ${action} decision for ${u.id}.`,`Quyết định ${action==='admit'?'nhận':'báo loại'} sai hoặc thiếu bằng chứng: ${u.id}.`);sound.play('v7-violation','sfx');if(S.ending)return;toast(blocked?X(`Identity mismatch. Rejected · Incident ${S.violations.length}/3.`,`Sai nhận dạng. Đã loại · Vi phạm ${S.violations.length}/3.`):X(`Decision stands. Audit incident ${S.violations.length}/3.`,`Quyết định đã ghi. Vi phạm ${S.violations.length}/3.`));}
 else toast(findingNotice||(action==='admit'?X('Admission recorded.','Đã ghi nhận hồ sơ.'):X('Transfer report sent.','Đã gửi báo cáo chuyển đi.')));
 render();
}
function markFit(){if(live45())setPapers(true);}
function askReject(){if(live45())setPapers(true);}

function trialResponse(c,index){
 const g=S.current,u=subject(c.id),person=u.review??{},seed=Array.from(c.id).reduce((a,b)=>a+b.charCodeAt(0),0),phase=time*(person.tempo??1)+(person.offset??index),clip=tape47?.id===c.id?tape47:null,p=clip?.p??(S.phase==='trial'?protocol():null),m=clip||g?.module;
 const base={bank:'actions',frame:0,state:'rest',travel:0,depth:0,angle:0,flip:false,breath:prefs.reduced?0:Math.sin(phase*1.3)*.0015};
 if(specimenDead(c))return{...base,state:'dead',breath:0};
 if(c.disabled)return{...base,bank:'modes',frame:3,state:'incapacitated'};
 const replay=visualReplays.get(c.id),playing=replay!==undefined&&time-replay<replaySeconds();
 let ratio=0,active=false,family=g.demoFamily||p?.family||'route';
 if(mode==='assets'){family=g.demoFamily||['route','resource','signal','social','memory','judgment','endurance','recovery'][Math.floor(time/12)%8];ratio=((time+seed%6)%12)/12;active=true;}
 else if(clip){ratio=clip.elapsed/p.duration;active=true;}
 else if(playing){ratio=(time-replay)/replaySeconds();active=true;}
 else if(S.phase==='trial'&&m.status==='running'){ratio=clamp((m.elapsed-(seed%6)*.13)/Math.max(1,p.duration-(seed%6)*.13),0,1);active=true;}
 else if(S.phase==='trial'&&m.status==='review'&&time-(m.visualReviewAt??-100)<3){return{...base,bank:'modes',frame:c.health<30?3:7,state:'recovery',angle:prefs.reduced?0:Math.sin(phase)*.004};}
 if(!active)return base;
 const r=m?.results?.[index],q=r?.quality??75,answer=r?.correct??0,low=q<55,cycle=prefs.reduced?.8:(phase*(.48+seed%4*.07))%1,move=!prefs.reduced;
 if(family==='route'){
  if(g.lineage==='J')return{...base,bank:'modes',frame:low?3:1,state:'anchored response'};
  const progress=Math.sin(ratio*Math.PI),direction=(answer===2?-1:1)*(seed%2?1:-1);return{...base,frame:move?[0,1,2,1][Math.floor(phase*(low?5:8))%4]:0,state:low?'hesitant locomotion':'locomotion',travel:move?progress*.17*direction:0,depth:move?progress*.1:0,flip:move&&ratio>.55,angle:move&&g.lineage==='B'?Math.sin(phase)*.015:0};
 }
 if(family==='sequence')return{...base,bank:cycle<.26?'modes':'actions',frame:cycle<.26?(low?2:1):cycle<.57?3:4,state:low&&cycle>.76?'missed contact':'contact sequence',angle:move?Math.sin(phase*2)*.004:0};
 if(family==='resource')return{...base,bank:'modes',frame:low&&cycle>.75?2:cycle<.52?0:1,state:low?'strained processing':'resource processing',breath:move?Math.sin(phase*(g.lineage==='C'?5:2.3))*.004:0};
 if(family==='signal')return{...base,bank:'modes',frame:low&&cycle>.65?2:1,state:low?'broken signal':'signalling',breath:move?Math.sin(phase*(g.lineage==='D'?6:3))*.0045:0};
 if(family==='social')return{...base,bank:'modes',frame:answer===0?4:answer===1?1:3,state:answer===0?'offering support':answer===1?'own task':'waiting',travel:move&&answer===0?(index<2?.045:-.045):0,flip:answer===0&&index>=2,angle:move&&answer===0?Math.sin(phase)*.006:0};
 if(family==='memory')return{...base,bank:'modes',frame:answer===0?6:answer===1?5:3,state:answer===0?'protecting keepsake':answer===1?'withdrawing from control':'no recognition'};
 if(family==='judgment')return{...base,bank:'modes',frame:answer===0?5:answer===1?6:1,state:answer===0?'refusal':answer===1?'seeking confirmation':'following instruction',angle:move&&answer===0?-.012:0};
 if(family==='endurance')return{...base,bank:'modes',frame:ratio>.48&&low?(cycle<.6?2:3):q<72&&ratio>.65?2:1,state:ratio>.48&&low?'distress':'sustaining function',breath:move?Math.sin(phase*(low?4.5:1.6))*(low?.007:.002):0};
 if(family==='recovery')return{...base,bank:'modes',frame:low?3:g.prepared||ratio<.6?7:1,state:low?'exhausted recovery':g.prepared?'supported recovery':'independent recovery',breath:move?Math.sin(phase*1.3)*(.005-ratio*.003):0};
 return base;
}
// Keys 1..4 are the basic actions, 5..8 an individual's take, 9..13 the
// drawings around that take. Negative keys are half poses of basic actions.
function pickupKey(key){return key<=4?-key:key===8?13:key+4;}
function pathThrough(a,b){
 if(a===b)return [a];
 if(a===21||b===21){
  if(a===19||b===19)return a===19?[19,22,20,3,21]:[21,3,20,22,19];
  const from=a===21?b:a,steps=from===3||from===4?[from,21]:[from,3,21];
  return a===21?steps.reverse():steps;
 }
 if(a===19||b===19){
  const from=a===19?b:a;
  const steps=[from,20,22,19];
  return a===19?steps.reverse():steps;
 }
 if(a>=14||b>=14){
  if(a>=14&&b>=14)return [a,b];
  const end=a>=14?a:b;
  const leg=end===14||end===18?[end]:end===15?[14,15]:end===17?[18,17]:[14,15,16];
  const via=a>=14?b:a,link=via?[pickupKey(via),via]:[0];
  return a>=14?[...leg.reverse(),...link]:[...link.reverse(),...leg];
 }
 if(!a||!b)return [a,pickupKey(a||b),b];
 if(a>=5&&b>=5){
  if(Math.abs(a-b)===1)return [a,Math.min(a,b)+5,b];
  return [a,a<b?a+5:a+4,b];
 }
 return [a,pickupKey(a),pickupKey(b),b];
}
// Schedule two neighbouring drawings at a time. A short exposure at each seam
// preserves a readable hold even on slow reading and listening movements.
function exposure(keys,at,span){
 if(keys.length===1||at<=0)return [[keys[0],1]];
 if(at>=1)return [[keys.at(-1),1]];
 const n=keys.length-1,pos=at*n,i=Math.floor(pos);
 const band=clamp(.052*n/span,.08,.82);
 const f=easeMotion((pos-i-.5)/band+.5);
 return f<=.001?[[keys[i],1]]:f>=.999?[[keys[i+1],1]]:[[keys[i],1-f],[keys[i+1],f]];
}
function leadSheet(reel){
 return reel.key.startsWith('intake')?reel.key.replace('intake','lead'):reel.key.replace('routine','arc');
}
const motionLayers=new Map();
function exposePose(parts,paint,bounds){
 if(parts.length===1){paint(ctx,parts[0][0]);return;}
 // Moving limbs and the corners of gas masks separate by many pixels between
 // drawings. Hold one ink outline through each contact, even on a paused frame.
 if(bounds.slot==='guards'&&parts.some(([key])=>typeof key!=='number')){
  paint(ctx,parts[0][1]>=.5?parts[0][0]:parts[1][0]);return;
 }
 // Isolate only the actor. Add premultiplied ink on clear backing to avoid
 // dimming the face, flashing the wall, or fading the resident twice on exit.
 const {x,y,w,h,slot}=bounds;
 const dpr=canvasDensity();
 let layer=motionLayers.get(slot);
 if(!layer){
  layer=document.createElement('canvas').getContext('2d',{alpha:true});
  motionLayers.set(slot,layer);
 }
 const W=Math.ceil(w*dpr),H=Math.ceil(h*dpr);
 if(layer.canvas.width!==W||layer.canvas.height!==H){layer.canvas.width=W;layer.canvas.height=H;}
 layer.setTransform(1,0,0,1,0,0);
 layer.clearRect(0,0,W,H);
 layer.setTransform(dpr,0,0,dpr,-x*dpr,-y*dpr);
 layer.globalCompositeOperation='lighter';
 for(const [key,weight] of parts){
  layer.globalAlpha=weight;
  paint(layer,key);
 }
 ctx.drawImage(layer.canvas,x,y,W/dpr,H/dpr);
}
const flowSheet=id=>id==='A'?'tideBeats':'flow'+id;
const specimenTracks=new WeakMap();
function paintLivingSpecimen(c,i,win,space,floor){
 const g=S.current,m=specimenMotion(c,i),sheet='line'+g.lineage,v=c.variant??c.slot??i;
 const tempo=chamberProfile(c).tempo,base=ART.clips[sheet];
 if(!base||!imageByKey(sheet))return;
 let track=specimenTracks.get(c);
 // A change of lineage, cold start or reduced motion starts directly in the desired pose.
 if(!track||track.sheet!==sheet||track.row!==v||prefs.reduced){
  track={sheet,row:v,pose:m.pose,keys:[m.pose],start:time-1,duration:.2,updated:time,travel:m.travel,depth:m.depth,angle:m.angle,breath:m.breath};
  specimenTracks.set(c,track);
 }
 const dt=Math.max(0,time-track.updated),follow=1-Math.exp(-dt*(7+tempo*4));
 track.updated=time;
 for(const prop of ['travel','depth','angle','breath'])track[prop]+=(m[prop]-track[prop])*follow;
 // Finish contact before taking the next cue. Do not queue stale telemetry behind a fast replay.
 if(track.pose!==m.pose&&time-track.start>=track.duration){
  track.keys=pathThrough(track.pose,m.pose);
  const personal=m.pose>=5||track.pose>=5;
  track.duration=track.keys.includes(20)?.34:clamp(((personal?.204:.275)+(track.keys.length===4?.051:0)+v*.009)/tempo,.165,.39);
  if(g.module?.status==='running')track.duration=Math.min(track.keys.includes(22)?.25:.19,track.duration);
  track.pose=m.pose;track.start=time;
 }
 const progress=clamp((time-track.start)/track.duration,0,1);
 const beat=Math.sin(Math.PI*progress)**2;
 const dir=i<2?1:-1,effort=track.pose===3?1.5:1;
 const brace=[-.016,.012,-.01,.015][v]*beat*effort;
 const x=win.x+space*(i+.5+clamp(track.travel+dir*brace,-.08,.08)),y=floor+win.h*(track.breath-track.depth);
 const linked=channel?.c===c||replyMotion?.c===c&&time-replyMotion.start<2.5;
  const focus=linked&&['setup','audit'].includes(g.module?.status)?1:0;
  track.focus=prefs.reduced?0:(track.focus||0)+(focus-(track.focus||0))*follow;
  const close=1+.106*track.focus;
  ctx.save();ctx.translate(x,y);ctx.scale(i>=2?-close:close,close);ctx.rotate(track.angle+brace);
 const width=space*.9,height=win.h*.77;
 const cells=base.isolatedFrames.slice(v*5,v*5+5);
 const fit=Math.min(...cells.map(({source:[,,w,h]})=>Math.min(width/w,height/h)));
 const idleHeight=cells[0].source[3]*fit;
 const [recallKey,recallFrame]=form39(g,c);
 const reaction=imageByKey(recallKey),inbetween=recallKey.replace('recognise','orient');
 imageByKey(inbetween);
 const braceKey=recallKey.replace('recognise','brace43_');imageByKey(braceKey);
 const alarm=recallKey.replace('recognise','alarm40L');
 if(S.phase==='trial'||tape47)imageByKey(alarm);
 if(g.selected===i&&S.phase==='trial'&&g.module.status==='setup'&&!c.disabled){
  const seen=!!reaction&&track.pose===19&&progress>.54;
  const node=$('#subjectCaption').firstElementChild;
  if(node&&(seen||node.dataset.recognised)&&!!node.dataset.recognised!==seen){
   describe39(g,c,seen);
   if(seen)$('#subjectCaption').firstElementChild.dataset.recognised='1';
  }
 }
 const paint=(pen,pose)=>{
  if(pose===22){
   if(imageByKey(braceKey)){paintCell(braceKey,Math.floor(recallFrame/4),v,0,0,width,Math.min(height,idleHeight*1.03),pen);return}
   pose=20;
  }
  if(pose===21){
   if(imageByKey(alarm)){paintCell(alarm,Math.floor(recallFrame/4),v,0,0,width,idleHeight,pen);return}
   pose=3;
  }
  if(pose===19||pose===20){
   if(reaction){paintCell(pose===20&&images.has(inbetween)?inbetween:recallKey,Math.floor(recallFrame/4),v,0,0,width,Math.min(height,idleHeight*1.03),pen);return;}
   pose=0;
  }
  let key=sheet,col=pose,cell=cells[pose],maxW=width,maxH=idleHeight;
  if(pose<0){
   key=flowSheet(g.lineage);col=-pose-1;
   maxH=(idleHeight+cells[col+1].source[3]*fit)/2;
  }else if(pose>=5){
   const middle=pose>=9;
   key=pose>=14?'instinct'+g.lineage:middle?'echo'+g.lineage:responseSheet(g.lineage);
   col=pose-(pose>=14?14:middle?9:5);
   const clip=ART.clips[key];
   if(clip){
    const frames=clip.isolatedFrames.slice(clip.columns*v,clip.columns*(v+1));
    // One scale per take keeps extended arms and tails from resizing the head.
    const scale=Math.min(idleHeight/frames[0].source[3],...frames.map(({source:[,,a,b]})=>Math.min(width/a,height/b)));
    maxH=frames[col].source[3]*scale;
   }
  }else maxH=cell.source[3]*fit;
  if(!ART.clips[key]||!imageByKey(key)){key=sheet;col=0;maxH=idleHeight;}
  paintCell(key,v,col,0,0,maxW,Math.min(height,maxH),pen);
 };
 exposePose(exposure(track.keys,progress,track.duration),paint,{slot:'lab',x:-space/2,y:-height-2,w:space,h:height+4});
 ctx.restore();
}
const specimenDead=c=>c.dead===true||c.health<=0;
const contours=new WeakMap();
function paintCell(sheet,row,col,cx,floor,maxW,maxH,pen=ctx){
 const im=imageByKey(sheet),clip=ART.clips[sheet];if(!im||!clip)return;
 const f=clip.isolatedFrames[row*clip.columns+col];if(!f)return;
 const [x,y,w,h]=f.source,s=Math.min(maxW/w,maxH/h);
 pen.save();pen.translate(cx-w*s/2,floor-h*s);pen.scale(s,s);
 if(f.outline){
  if(!contours.has(f)){
   const poly=new Path2D();for(const [a,b] of f.outline)poly.lineTo(a,b);poly.closePath();contours.set(f,poly);
  }
  pen.clip(contours.get(f));
 }
 if(sheet==='remains')pen.drawImage(im,x,y,w,h,0,0,w,h);
 else pen.drawImage(inkPrint(im,f,S.current.lineage),0,0);
 pen.restore();
}
let lastGestureKey='';
function gestureSound(u,motion){
 if(motion.frame&&motion.weight<.56)return;
 if((motion.kind==='smoke'||motion.kind==='watch')&&motion.progress<.32)return;
 const key=u.id+':'+motion.kind;
 if(key===lastGestureKey)return;
 lastGestureKey=key;
 if(manualPause||hiddenPause||!$('#modalLayer').hidden||papersOpen)return;
 const personal=motion.kind===u.routine.action||motion.kind===u.routine.other;
 const file=personal?(/paper|map|photo|note|letter|envelope|sleeve|cloth|fold|collar|scarf|book|flag|roll|ribbon|shawl|coat/.test(motion.kind)?'rustle':null):
  {cough:'cough',sneeze:'sneeze',read:'rustle',guard:'rustle',scratch:'rustle',stretch:'rustle',smoke:'v8-switch'}[motion.kind];
 if(!file)return;
 const take=sound.play(file,'sfx');if(!take)return;
 take.preservesPitch=false;take.playbackRate=(u.sex==='F'?1.04:.91)+permit(u).n%13*.009;
 take.dataset.level=file.startsWith('v8-')?'.22':file==='rustle'?'.48':'.47';sound.update();
}
// The back door, floor and sill share one projection. A worker and the
// resident being carried use a single world position from grip to door.
function drawBoothView(bg,geo,win){
 // Raise the view inside the frame, keeping the desk and hit zones fixed.
 const {x,y,w,h}=win,sx=bg.width*geo.x,sy=bg.height*geo.y,sw=bg.width*geo.w,sh=bg.height*geo.h;
 const seam=Math.round(y+h*backFloor);
 ctx.drawImage(bg,sx,sy+sh*.046,sw,sh*(.73-.046),x,y,w,seam-y+.5);
 ctx.drawImage(bg,sx,sy+sh*.73,sw,sh*.27,x,seam,w,y+h-seam);
}

const watch37=[
 {call:'TIDE',hue:'#6ed8c9',coat:[.52,.95,1.17],lens:[51,232,210]},
 {call:'FLINT',hue:'#ffc063',coat:[1.18,.95,.71],lens:[255,174,39]},
 {call:'RUST',hue:'#ff937d',coat:[1.12,.63,.69],lens:[255,76,42]}
];
// Reuse the animated silhouettes and their hand registration. Only cache the 24
// frames of the active patrol sheets. Never recolour the person being carried.
const wardrobe=new WeakMap();
function officerInk(sheet,im,lane){
 let takes=wardrobe.get(im);
 if(!takes){takes=[];wardrobe.set(im,takes)}
 if(takes[lane])return takes[lane];
 const {coat,lens}=watch37[lane];
 const ink=document.createElement('canvas');ink.width=im.width;ink.height=im.height;
 const brush=ink.getContext('2d');brush.drawImage(im,0,0);
 const cells=ART.clips[sheet].isolatedFrames;
 const {width,height}=ink,frame=brush.getImageData(0,0,width,height),a=frame.data;
 for(let k=0;k<cells.length;k++){
  const [x,y,w,h]=cells[k].source;
  const patrol=sheet==='wardenWalk',away=sheet==='wardenReturn'||sheet==='wardenStep43';
  const mid=patrol?[212,586,964,1342,210,580,964,1342][k]:[193,576,962,1347,192,576,961,1346][k];
  const eye=patrol?y+49:[64,130,190,264,632,639,632,643][k];
  for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){
   const n=(j*width+i)*4;if(a[n+3]<6)continue;
   const light=a[n],green=a[n+1],blue=a[n+2];
   if(!away&&Math.abs(j-eye)<10&&Math.abs(i-mid)<22&&green>142&&blue>110){
    for(let b=0;b<3;b++)a[n+b]=lens[b]*green/220;
    continue;
   }
   const dy=j-y;
   const stripe=(i-mid+(dy-12)*.13)/9+lane/2;
   const mark=!away&&dy>5&&dy<(k>=4&&!patrol?39:29)&&stripe>-.32&&stripe<lane+.32&&Math.abs(stripe-Math.round(stripe))<.32;
   const cloth=clamp((green-blue)/26,0,1)*clamp((green-28)/53,0,1);
   for(let b=0;b<3;b++)a[n+b]=mark?(.28*a[n+b]+lens[b]*.59):a[n+b]*(1+cloth*(coat[b]-1));
  }
 }
 brush.putImageData(frame,0,0);takes[lane]=ink;return ink;
}
function patrolDisplay(q){
 const box=$('#unit37'),active=q&&['cleanup','entry'].includes(q.stage);
 if(!active){if(!box.hidden){box.hidden=true;box.dataset.tick='';}return;}
 const T=clearanceTimings,plan=corridorPlan(q),inbound=q.stage==='entry';
 const trip=inbound?0:Math.floor(q.elapsed/T.round);
 const orders=watch37.map((officer,i)=>{
  const actor=plan.lanes[i][trip],t=q.elapsed%T.round-i*.09;
  const status=inbound?0:!actor||t>=T.exit?4:t<T.walk?1:t<T.lift?2:3;
  return {officer,actor,status};
 });
 const tick=[prefs.locale,q.ids.join(','),trip,...orders.map(o=>o.status)].join(':');
 if(tick===box.dataset.tick)return;
 box.dataset.tick=tick;box.hidden=false;
 const labels=[X('Entering','Vào vị trí'),X('Approach','Tiếp cận'),X('Lifting','Nâng lên'),X('Returning','Rút về'),X('Clear','Đã rời đi')];
 box.innerHTML=`<header>${X('Recovery detail','Đội thu hồi')}<span>${X('Pass','Lượt')} ${trip+1} / ${plan.trips}</span></header><section>${orders.map(({officer,actor,status},i)=>`<article class="${status===4?'off':''}" style="--snap:${i*50}%;--unit:${officer.hue}"><i></i><div><b>0${i+1} / ${officer.call}</b><span>${actor?E(subject(actor.id).name):'—'}</span><small>${labels[status]}</small></div></article>`).join('')}</section>`;
}

function drawClearance(win,q){
 if(q.stage==='done')return;
 const {x,y,w,h}=win,plan=corridorPlan(q),still=prefs.reduced,T=clearanceTimings;
 const arriving=q.stage==='arriving',armed=q.stage==='aim',entering=q.stage==='entry',clean=q.stage==='cleanup',t=q.elapsed;
 const trip=Math.floor(t/T.round),beat=t%T.round,lerp=(a,b,s)=>a+(b-a)*s;
 const ease=(value,span)=>still?Number(value>=span*.5):easeMotion(value/span);
 const scene=[],go=(z,fn)=>scene.push({z,fn});
 const strip=(keys,p,d)=>still?[[keys[Math.round(clamp(p/d,0,1)*(keys.length-1))],1]]:exposure(keys,clamp(p/d,0,1),d);
 const pose=(k)=>[[k,1]];
 // Standing foreground extends below the visible sill.
 const doorFloor=backFloor+.055,lineFloor=.827;
 const lineSize=.52,doorSize=.214;
 const doorX=i=>.5+(i-1)*.044;
 const homeX=i=>.5+(i-1)*Math.min(.134,floorSpan(lineFloor)-.25*lineSize*h/w);
 const onFloor=(cx,floor,height,radius=.24)=>{
  const side=Math.max(0,floorSpan(floor)-radius*height/w);
  if(floor>1)return clamp(cx,.5-Math.min(.47,side+(floor-1)*.94),.5+Math.min(.47,side+(floor-1)*.94));
  return clamp(cx,.5-side,.5+side);
 };
 const pace=arrivalDuration(q)-1.35;
 const targets=[];
 aimView=armed?{...win,q,targets}:null;
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.translate(x,y);
 for(const [mx,my] of q.misses||[]){
  ctx.beginPath();ctx.arc(mx*w,my*h,h*.008,0,Math.PI*2);
  ctx.fillStyle='#150e0a';ctx.fill();ctx.strokeStyle='#ac8559';ctx.stroke();
 }
 function art(pen,key,row,col,dx,dy,scale,mark,seed,lane){
  const clip=ART.clips[key],raw=imageByKey(key);
  const im=raw&&lane!=null?officerInk(key,raw,lane):raw;
  if(!clip||!im)return;
  const f=clip.isolatedFrames[row*clip.columns+col], [sx,sy,sw,sh]=f.source;
  const left=dx-f.anchorX*scale,top=dy-sh*scale;
  if(f.outline)pen.save();
  if(f.outline){
   if(!contours.has(f)){
    const shape=new Path2D();
    for(const [px,py] of f.outline)shape.lineTo(px,py);
    shape.closePath();contours.set(f,shape);
   }
   pen.translate(left,top);pen.scale(scale,scale);pen.clip(contours.get(f));
   pen.drawImage(im,sx,sy,sw,sh,0,0,sw,sh);pen.restore();
  }else pen.drawImage(im,sx,sy,sw,sh,left,top,sw*scale,sh*scale);
  if(mark){
   const decal=ART.clips.impactInk.isolatedFrames[seed%4].source;
   const size=Math.max(4,sh*scale*.073),width=size*decal[2]/decal[3];
   let px=mark.u*sw,py=mark.v*sh;
   if(mark.moving){
    // Retarget to the same side and height of the new pose. Keep head
    // contact attached to its frame landmark, and other marks on opaque ink.
    if(f.head&&mark.v<.375){
     px=f.head[0]+(mark.u-.5)*sh*.27;py=f.head[1]+(mark.v-.21)*sh*.48;
    }
    if(!f.contactCache)f.contactCache=new WeakMap();
    if(!f.contactCache.has(mark.hit)){
     const ox=px,oy=py;
     outer:for(let d=0;d<Math.max(sw,sh);d+=3)for(let i=0;i<16;i++){
      const a=ox+d*Math.cos(i*Math.PI/8),b=oy+d*Math.sin(i*Math.PI/8);
      if(a>=0&&b>=0&&a<sw&&b<sh&&hasInk(im,sx+a,sy+b)){px=a;py=b;break outer;}
     }
     f.contactCache.set(mark.hit,[px,py]);
    }
    [px,py]=f.contactCache.get(mark.hit);
   }
   pen.drawImage(imageByKey('impactInk'),...decal,left+px*scale-width*.5,top+py*scale-size*.5,width,size);
  }
 }
 function shadow(px,py,r,opacity){
  ctx.save();ctx.globalAlpha*=opacity;ctx.fillStyle='#100b09';
  ctx.beginPath();ctx.ellipse(px,py,r,r*.115,0,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 function guard(i,cx,floor,height,parts,alpha=1,bob=0){
  ctx.save();ctx.globalAlpha*=alpha;ctx.translate(w*onFloor(cx,floor,height),h*floor);
  // Maintain the hand anchors while varying stride weight and cast shadows.
  const falloff=clamp((floor-doorFloor)*1.6,0,1);
  ctx.save();ctx.transform(1,0,(i-1)*.27,.27,0,0);
  shadow(0,-height*.085,height*(.27+falloff*.1),.45);ctx.restore();
  shadow(0,0,height*.225,.56);
  exposePose(parts,(pen,k)=>{
   const key=k>=40&&imageByKey('wardenStep43')?'wardenStep43':k>=32?'wardenReturn':k>=24?'wardenHaul':'wardenWalk';
   const col=k%8;
   art(pen,key,k>=32?Math.floor(col/4):0,k>=32?col%4:col,0,bob*height,height/(k>=32?512:k<24?484:474),0,0,i);
  },{slot:'guards',x:-h*.5,y:-h*1.46,w:h,h:h*1.53});
  ctx.restore();
 }
 function stride(i,clock){
  if(still)return pose(24);
  const f=(clock*(1.32+i*.047)+i*.375+10)%1;
  return strip([16,17,18,19,20,21,22,23,16],f,.99999);
 }
 function route(i,person){
  const home=homeX(i),door=doorX(i),clock=beat-i*.09;
  // Lane-specific acceleration shares the same arrival and grip times.
  // Bodies and glove anchors must both sample this curve.
  const gait=[1.12,.89,1.025][i];
  const walk=ease(clock,T.walk)**gait,lift=ease(clock-T.bend,T.lift-T.bend);
  const pull=ease(clock-T.lift,T.exit-T.lift)**(2-gait);
  const lane=.5+(i-1)*.283;
  const target=clamp(person.standX,lane-.034,lane+.034),loose=trip>0?door:home;
  const pickupSize=1.38,gap=pickupSize*.04;
  const approach=lerp(trip>0?doorFloor:lineFloor,1.465,walk);
  const size=lerp(trip>0?doorSize:lineSize,pickupSize,walk);
  const height=h*lerp(size,doorSize,pull);
  const floor=lerp(approach,doorFloor,pull);
  // On the way back allow for the full span of the passenger, not just the boots.
  const cx=onFloor(lerp(lerp(loose,target,walk),door,pull),floor,height,.24+.12*lift);
  const alpha=(trip>0?ease(clock,.32):1)*(1-ease(clock-T.exit+.39,.39));
  let parts,bob=0;
  if(clock<0)parts=pose(24);
  else if(clock<T.walk){
   parts=stride(i,clock);
   bob=still?0:.006*Math.sin(clock*17+i);
  }else if(clock<T.bend)parts=strip([24,25,26,27],clock-T.walk,T.bend-T.walk);
  else if(clock<T.lift)parts=strip([27,26,25,28],clock-T.bend,T.lift-T.bend);
  else{
   const f=(clock-T.lift)*[1.23,1.4,1.52][i];
   parts=strip([28,29,30,31,28],f%1,1);
   bob=still?0:.005*Math.sin(f*Math.PI*4);
  }
  return {cx,floor,height,alpha,lift,pull,parts,bob,gap,pickupSize};
 }
 // Draw the near half of each glove over the collar, from the same walk cycle.
 const hands=[[141,250,803],[525,629,803],[911,1013,801],[1293,1391,799]];
 function hold(r,currentFloor){
  const scale=r.height/474;
  for(const [k,weight] of r.parts){
   if(k<28)continue;
   const f=ART.clips.wardenHaul.isolatedFrames[k-24], [sx,sy,sw,sh]=f.source;
   const [left,right,gy]=hands[k-28];
   ctx.save();ctx.globalAlpha*=weight;
   ctx.translate(-f.anchorX*scale,r.floor*h-currentFloor+r.bob*r.height-sh*scale);
   ctx.scale(scale,scale);ctx.translate(-sx,-sy);
   ctx.beginPath();
   for(const gx of [left,right]){
    ctx.moveTo(gx+18,gy);
    ctx.ellipse(gx,gy,18,27,0,0,Math.PI*2);
   }
   ctx.clip();ctx.drawImage(imageByKey('wardenHaul'),sx,sy,sw,sh,sx,sy,sw,sh);ctx.restore();
  }
 }
 // Only the assigned officer takes a resident.
 if(entering||clean)for(let i=0;i<3;i++){
  const home=homeX(i);
  if(clean){
   const target=plan.lanes[i][trip];
   if(target){
    const r=route(i,target);
    go(r.floor,()=>guard(i,r.cx,r.floor,r.height,r.parts,r.alpha,r.bob));
   }else if(trip===0){
    const clock=beat-[0,.13,.06][i],back=ease(clock-.47,[1.22,1.32,1.13][i]);
    const floor=lerp(lineFloor,doorFloor,back);
    const parts=clock<.47?strip([24,32,40,33,41,34,42,35,43],Math.max(0,clock),.47):
     strip([36,44,37,45,38,46,39,47,36],((clock-.47)*[2.04,1.91,2.21][i])%1,1);
    go(floor,()=>guard(i,lerp(home,doorX(i),back),floor,h*lerp(lineSize,doorSize,back),parts,1-ease(clock-1.45,.34)));
   }
   continue;
  }
  const local=t-[.09,0,.18][i],entry=ease(local,1.17)**[1.12,.9,1.02][i];
  const cx=lerp(doorX(i),home,entry),floor=lerp(doorFloor,lineFloor,entry);
  go(floor,()=>guard(i,cx,floor,h*lerp(doorSize,lineSize,entry),local>1.1?pose(24):stride(i,Math.max(0,local)),ease(local,.32)));
 }
 const advance=armed&&!still?queueAdvance(plan,q):null;
 const rankOpacity=Array(plan.ranks).fill(0);
 for(const a of plan.cast){
  const {portrait:p,seed}=a;
  if(clean&&a.trip<trip)continue;
  const dt=t-pace*a.index/Math.max(1,q.ids.length-1);
  const arrival=arriving?ease(dt,1.23):1;
  if(!arrival)continue;
  const r=clean&&a.trip===trip?route(a.lane,a):null;
  const grabbed=r&&r.lift>0;
  const hit=q.hits?.[a.id],age=clean||entering?10:hit?t-hit.at:-1;
  const fall=age<0?0:ease(age-.13,.69+seed%4*.045);
  if(fall>=1&&!grabbed)continue;
  // Darken the background once per occupied row. Track the whole row
  // through arrivals and falls so one departing face cannot flash the room.
  if(!grabbed&&a.row>0){
   if(!rankOpacity[a.row])go(1.5+a.index,()=>{
    ctx.fillStyle='rgba(23,12,18,'+(.115*rankOpacity[a.row])+')';
    ctx.fillRect(0,0,w,h);
   });
   rankOpacity[a.row]=Math.max(rankOpacity[a.row],arrival*(1-fall));
  }
  const steps=advance?advance(hit?.at??t):0;
  const depth=Math.max(0,a.depth-steps);
  const height=steps?portraitHeight(depth):a.standH;
  const top=steps?portraitTop(height,false):a.standY;
  const standHeight=h*height*(.80+.20*arrival);
  const standTop=h*(top+(1-arrival)*.78);
  const cx=grabbed?r.cx:a.standX;
  const currentFloor=grabbed?(r.floor+r.gap*(1-r.pull))*h:0;
  const reaction=t-a.start;
  const waiting=armed&&reaction>=0?(reaction<a.look?1:2):0;
  let parts=pose(hit?.k??waiting);
  if(grabbed)parts=strip([6,7],r.lift,.23);
  else if(fall>=1)parts=pose(6);
  else if(fall>0)parts=strip([hit?.k??2,3,3],fall,1);
  const breath=still||age>=0?0:Math.sin(time*(1.55+(seed%9)*.13)+seed)*h*.004;
  const base=grabbed?currentFloor:standTop+standHeight+breath+fall*h*1.03;
  go(grabbed?r.floor+.004:2+a.index,()=>{
   ctx.save();ctx.translate(cx*w,base);
   ctx.globalAlpha=arrival*(grabbed?r.alpha:1);
   if(grabbed)shadow(0,-r.height*.023,r.height*.26,.65*r.lift);
   exposePose(parts,(pen,k)=>{
    const key=k===0?p.sheet:k<=5?a.alarm:a.fallen;
    const col=p.compact?(k===0?0:k<=5?4:5):k===0?0:k<=5?k-1:(a.sheet%2)*2+k-6;
    const frame=ART.clips[key].isolatedFrames[a.slot*ART.clips[key].columns+col];
    const [, ,sw,sh]=frame.source;
    const lift=grabbed?r.lift:0;
    const reach=grabbed?r.height*(.415-r.bob)+currentFloor-r.floor*h:0;
    // Full portrait size on the fall. At collection only the return walk
    // changes scale. Lifting changes the vertical contact, never the zoom.
    const scale=grabbed?r.height*.69/sh:standHeight/sh;
    const hoist=grabbed?lerp(currentFloor-h-sh*scale,reach-sh*scale*.745,lift):0;
    if(armed&&!hit)targets.push({id:a.id,k,frame,im:imageByKey(key),x:cx*w-frame.anchorX*scale,y:base-sh*scale,w:sw*scale,h:sh*scale});
    art(pen,key,a.slot,col,0,-hoist,scale,hit&&{hit,u:hit.u,v:hit.v,moving:k!==hit.k},seed);
   },{slot:'resident',x:-h*.8,y:-h*1.15,w:h*1.6,h:h*1.2});
   if(grabbed)hold(r,currentFloor);
   ctx.restore();
  });
 }
 scene.sort((a,b)=>a.z-b.z);
 for(const job of scene)job.fn();
 ctx.restore();
 if(armed){
  const gun=imageByKey('operatorInk');
  if(!gun)return;
  const u=aimPoint?aimPoint.x/w:.5,v=aimPoint?aimPoint.y/h:.5;
  const kick=still?0:Math.max(0,1-(t-(q.lastShot??-1))/.17)**2;
  const box={width:el.canvas.clientWidth,height:el.canvas.clientHeight};
  drawPlayerWeapon(gun,box,u,v,t,kick,still,ease(t,.24));
  if(targets.length){
   ctx.save();ctx.translate(x+u*w,y+v*h);
   const radius=clamp(h*.032,9,18);
   ctx.beginPath();
   for(let i=0;i<4;i++){ctx.moveTo(4,0);ctx.lineTo(radius,0);ctx.rotate(Math.PI/2);}
   ctx.lineWidth=4;ctx.strokeStyle='#0e0907';ctx.stroke();
   ctx.lineWidth=2;ctx.strokeStyle='#fff5c6';ctx.stroke();
   ctx.fillStyle='#ff503b';ctx.fillRect(-1.5,-1.5,3,3);
   ctx.restore();
  }
 }
}

// The chamber shares// The chamber shares the protocol clock, including pause, intervention and reload.
function waterLevel(p,m){
 const t=m.elapsed/p.duration;
 const rise=easeMotion(clamp(t*4,0,1));
 const height=[.6,.73,.65,.91,.78][Number(p.id.slice(1))-1];
 const drain=p.id==='A5'?1-easeMotion(clamp((t-.09)/.76,0,1)):1-easeMotion(clamp((t-.87)/.13,0,1));
 return height*(p.id==='A5'?1:rise)*drain*(m.released?1-easeMotion(clamp((m.elapsed-(m.releaseAt??0))/1.3,0,1)):1);
}
function waterGlass(w,h,p,m,t){
 const level=waterLevel(p,m);
 if(level<.001)return;
 const surface=h*(1-level),dir=p.id==='A3'?-1:1;
 const wave=x=>surface+h*(.007*Math.sin(29*x/w-t*2.7*dir)+.004*Math.sin(65*x/w+t*3.3));
 const line=()=>{ctx.beginPath();for(let x=0;x<=w+6;x+=6)ctx.lineTo(x,wave(x))};
 // Twin inlets arc down to the moving waterline, then taper off.
 const pressure=Math.sin(Math.PI*clamp(m.elapsed/(p.duration*.25),0,1))**.45;
 if(!prefs.reduced&&p.id!=='A5'&&!m.released&&pressure>.01&&surface>h*.18){
  ctx.save();ctx.globalAlpha=pressure;
  for(const side of [-1,1]){
   const edge=side<0?0:w;
   const reach=Math.sqrt((surface/h-.18))*.12*w*pressure;
   const contact=edge-side*reach;
   for(let i=0;i<10;i++){
    ctx.beginPath();ctx.moveTo(edge,h*(.165+.002*i));
    ctx.quadraticCurveTo(edge-side*reach*.63,h*.185,contact+h*.02*Math.sin(t*12+i),wave(contact)+4);
    ctx.lineWidth=h*(i? .002:.028);
    ctx.strokeStyle=i?'#c5f4e678':'#639e9ca6';ctx.stroke();
    const v=(t*2.3+i*.377)%1;
    ctx.beginPath();ctx.arc(contact-side*h*.065*v*Math.sin(i),wave(contact)-h*.05*Math.sin(v*Math.PI),1.6*(1-v),0,Math.PI*2);
    ctx.fillStyle='#def8dd';ctx.fill();
   }
  }
  ctx.restore();
 }
 const tint=ctx.createLinearGradient(0,surface,0,h);
 tint.addColorStop(0,'#8ddbc94d');tint.addColorStop(.13,'#1c858755');tint.addColorStop(1,'#02263899');
 line();ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fillStyle=tint;ctx.fill();
 ctx.save();ctx.clip();
 // Warm shafts from each overhead lamp, suspended sediment and trapped air.
 for(let i=0;i<4;i++){
  const x=w*(i+.5)/4;
  const glow=ctx.createLinearGradient(x-w*.085,0,x+w*.085,0);
  glow.addColorStop(0,'#fff1b000');glow.addColorStop(.5,'#fff1b02a');glow.addColorStop(1,'#fff1b000');
  ctx.fillStyle=glow;ctx.fillRect(x-w*.085,0,w*.17,h);
 }
 for(let i=0;i<104;i++){
  const age=(i*.618+t*(.11+.03*(i%6)))%1;
  const x=w*((i*.377+dir*age*.073+.006*Math.sin(t*3+i)+1)%1),y=h*(1-age);
  if(y<surface-4)continue;
  const radius=h*(.002+(i%6)*.00135);
  if(i%3){
   ctx.fillStyle='#e9ffdf6b';ctx.fillRect(x,y,radius*1.7,1);continue;
  }
  ctx.strokeStyle='#bef9ee8c';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='#e0fff7cd';ctx.fillRect(x-radius*.55,y-radius*.65,radius*.72,1);
 }
 ctx.restore();
 line();ctx.strokeStyle='#07292e';ctx.lineWidth=4;ctx.stroke();
 line();ctx.strokeStyle='#bbf6da';ctx.lineWidth=1.6;ctx.stroke();
 ctx.strokeStyle='#e1ffdfaa';ctx.lineWidth=1;
 for(let i=0;i<36;i++){
  const x=((i*.658+dir*t*.052+4)%1)*w,y=wave(x)+3+(i%4)*1.6;
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+w*(.005+i%4*.004),y+Math.sin(i+t)*2);ctx.stroke();
 }
}

// Project the original resident onto the selected chamber, not onto the report.

// The shutters follow the written order, including a revision, never the hidden answer.
const shutters54=new WeakMap();
function shutter54(g,box,space){
 for(let i=0;i<4;i++){
  const c=g.candidates[i],order=g.files50?.[i]?.decision||0;
  let state=shutters54.get(c);
  if(!state){state={order,from:order<0?1:0,at:time-1};shutters54.set(c,state)}
  const travel=()=>state.from+((state.order<0?1:0)-state.from)*easeMotion(clamp((time-state.at)/.66,0,1));
  if(order!==state.order){state.from=travel();state.at=time;state.order=order}
  const amount=prefs.reduced?Number(order<0):travel();
  if(!amount)continue;
  const left=box.x+i*space,top=box.y,h=box.h;
  ctx.save();ctx.beginPath();ctx.rect(left,top,space,h);ctx.clip();
  if(amount){
   const y=top+h*.94*amount;
   ctx.fillStyle='rgba(55,4,2,.27)';ctx.fillRect(left,top,space,y-top);
   for(let j=0;j<7;j++){
    const bar=left+(j+.5)*space/7;
    ctx.fillStyle='#0d0807a6';ctx.fillRect(bar-2,top,5,y-top);
    ctx.fillStyle='#b5764b91';ctx.fillRect(bar-1,top,1,y-top);
   }
   ctx.fillStyle='#1e130d';ctx.fillRect(left,y-7,space,8);
   ctx.fillStyle='#8e5d39';ctx.fillRect(left,y-6,space,1.6);
   ctx.fillStyle='#cf4e2b';ctx.fillRect(left+space*.18,y-4,space*.64,1.5);
  }
  ctx.restore();
 }
}

function filmLight53(win,g,space,floor){
 const slot=g.selected,file=g.files50?.[slot],film=file?.film53;
 if(!film||file.feed!==1||prefs.reduced)return;
 const c=g.candidates[slot];
 const elapsed=replyMotion?.film53&&replyMotion.c===c?time-replyMotion.start:10;
 if(film.read&&elapsed>=2.4)return;
 const left=win.x+space*slot,blend=film.read?Math.sin(Math.PI*elapsed/2.4):0;
 const scan=film.read?elapsed/2.4:.5-.43*Math.cos(time*2.1+slot);
 ctx.save();
 ctx.fillStyle=`rgba(6,9,13,${.39+blend*.19})`;
 ctx.fillRect(win.x,win.y,left-win.x,win.h);
 ctx.fillRect(left+space,win.y,space*(3-slot),win.h);
 ctx.beginPath();ctx.rect(left,win.y,space,win.h);ctx.clip();
 ctx.fillStyle=`rgba(4,22,20,${.29+.58*blend})`;ctx.fillRect(left,win.y,space,win.h);
 if(blend>0){
  const p=portraitInfo(subject(c.id));
  ctx.save();ctx.globalAlpha=blend*.95;ctx.globalCompositeOperation='screen';
  paintCell(p.sheet,p.row,0,left+space*.5,floor,space*.96,win.h*.86);ctx.restore();
 }
 const y=win.y+scan*win.h;
 const glow=ctx.createLinearGradient(0,y-win.h*.16,0,y+win.h*.035);
 glow.addColorStop(0,'#88ffdd00');glow.addColorStop(.8,'#88ffdd47');glow.addColorStop(1,'#88ffdd00');
 ctx.fillStyle=glow;ctx.fillRect(left,y-win.h*.16,space,win.h*.2);
 ctx.fillStyle='#9eefd7ce';ctx.fillRect(left,y,space,1.4);
 ctx.fillStyle='#030e0d36';
 for(let y=win.y;y<win.y+win.h;y+=4)ctx.fillRect(left,y,space,1);
 ctx.strokeStyle='#b8f6ca8f';ctx.lineWidth=1.6;ctx.strokeRect(left+1,win.y+1,space-2,win.h-2);
 ctx.restore();
}

function chamberEffects(win,g){
 const m=g.module,p=m.p??protocol(),{x,y,w,h}=win;
 const t=prefs.reduced?0:m.elapsed,q=m.elapsed/p.duration;
 ctx.save();ctx.translate(x,y);
 if(g.lineage==='A')waterGlass(w,h,p,m,t);
 else{
  const tone={B:'#ade5ff',C:'#c4cf77',D:'#ffcd77',E:'#ffaf60',F:'#99e7b9',G:'#ffbb6c',H:'#93eade',I:'#ffc085',J:'#a7d4ff',K:'#ffe294',L:'#ff795b'}[g.lineage];
  ctx.globalAlpha=Math.min(1,q*10,(1-q)*10);
  ctx.lineWidth=Math.max(1,h*.004);
  if(g.lineage==='B'){
   const space=ctx.createLinearGradient(0,0,0,h);
   space.addColorStop(0,'#081140bf');space.addColorStop(1,'#16256335');
   ctx.fillStyle=space;ctx.fillRect(0,0,w,h);
  }
  if('BCEF'.includes(g.lineage)){
   const falling='CE'.includes(g.lineage);
   for(let i=0;i<84;i++){
    const v=(i*.618+t*(.08+.018*(i%4)))%1;
    const px=w*((i*.341+v*.09+Math.sin(t+i)*.02+1)%1),py=h*(falling?v:1-v);
    ctx.fillStyle=tone+'88';ctx.fillRect(px,py,1+i%3,g.lineage==='B'?1:2+i%5);
   }
  }
  if(g.lineage==='C'||g.lineage==='F'){
   for(let i=0;i<9;i++){
    const cx=((i*.31+t*.035)%1)*w,cy=h*(.75+.13*Math.sin(i+t*.65));
    const fog=ctx.createRadialGradient(cx,cy,0,cx,cy,h*.4);
    fog.addColorStop(0,tone+'38');fog.addColorStop(1,tone+'00');
    ctx.fillStyle=fog;ctx.fillRect(cx-h*.4,cy-h*.4,h*.8,h*.8);
   }
  }
  if(g.lineage==='H'||g.lineage==='L'){
   const x=w*(.5+.43*Math.sin(t*.9));
   ctx.fillStyle=tone+'30';ctx.beginPath();ctx.moveTo(w*.5,0);
   ctx.lineTo(x-w*.09,h);ctx.lineTo(x+w*.09,h);ctx.fill();
  }
  const stage=Math.min(3,Math.floor(q*4));
  const focus=[0,2,1,3].map(v=>(v+g.protocolIndex)%4);
  // Cues are drawn in the light from each lamp. Lost candidates never emit a signal.
  for(let i=0;i<4;i++){
   const c=g.candidates[i];if(c.disabled)continue;
   const result=m.results[i],x=w*(i+.5)/4;
   const radius=Math.min(w/12,h*.2);
   const active=i===focus[stage];
   ctx.save();ctx.translate(x,h*.35);
   ctx.shadowColor='#120902';ctx.shadowBlur=3;ctx.lineCap='round';
   ctx.strokeStyle=tone+'ce';ctx.fillStyle=tone;
   const segment=(x1,y1,x2,y2)=>{ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()};
   const ring=(cx,cy,r,fill=false)=>{
    ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);if(fill)ctx.fill();else ctx.stroke();
   };
   const pulse=prefs.reduced?.4:(t*(.54+.08*g.protocolIndex)+i*.28)%1;
   if(g.lineage==='D'||p.family==='signal'){
    let level=.3+.65*Math.abs(Math.sin(t*2+i));
    if(p.id==='D2')level=active?1:.07;
    if(p.id==='D3')level*=stage%2?1.1:.35;
    if(p.id==='D4'&&result.correct===0&&stage>1)level=.03;
    if(p.id==='D5')level*=.5+.5*Math.sin(t+i);
    if(p.id==='L2'&&stage===2)ctx.strokeStyle='#ff735e';
    ctx.beginPath();
    for(let a=-40;a<=40;a++){
     const amp=Math.cos(a*Math.PI/80)**2*level;
     ctx.lineTo(a*radius/40,h*.075*amp*Math.sin(a*(.55+.09*g.protocolIndex)+t*8+i)*Math.cos(a*.21+i));
    }
    ctx.stroke();
   }else if(p.family==='route'){
    const gate=result.correct-1;
    const moved=['H3','E3','G2'].includes(p.id)&&stage<2;
    const target=moved?(gate===1?-1:gate+1):gate;
    for(let j=-1;j<=1;j++)ring(j*radius*.65,0,h*.011,j===target);
    segment(0,h*.068,target*radius*.65*pulse,h*.068*(1-pulse));
   }else if(p.family==='sequence'){
    for(let k=0;k<4;k++){
     const filled=k<=stage&&!(result.correct===2&&k===3);
     const px=(k-1.5)*radius*.4,dy=(p.id==='F2'?Math.sin(t*2+k)*h*.02:0);
     ring(px,dy,h*(stage===k?.018:.012),filled);
    }
   }else if(p.family==='resource'||p.family==='endurance'){
    const value=p.id==='C2'?q:p.id==='C3'?Math.abs(.5-q)*2:1-q;
    for(let k=0;k<15;k++){
     ctx.strokeStyle=k/15<value?tone+'d9':'#29170d7a';
     const xx=(k-7)*radius*.1;
     segment(xx,-h*.014,xx,h*.014);
    }
   }else if(p.family==='social'){
    ctx.globalAlpha*=active?1:.45;
    ring(0,0,h*.012,true);ring(0,0,h*(.022+.05*pulse));
    if(result.correct===0&&stage>0)segment(radius*.16*(i%2?-1:1),0,radius*.66*(i%2?-1:1),0);
   }else if(p.family==='judgment'){
    // Two incompatible requests. Waiting for confirmation holds the centre light.
    const side=stage<2?(stage?1:-1):result.correct-1;
    for(let k=-1;k<=1;k++){
     ctx.fillStyle=k<0?'#ff8560':tone;
     ring(k*radius*.52,0,h*(side===k?.018:.012),side===k);
    }
   }else if(p.family==='memory'){
    const saved=(i+g.protocolIndex)%3;
    for(let j=0;j<3;j++){
     const cx=(j-1)*radius*.46,lit=j===(stage<2||result.correct===0?saved:(saved+1)%3);
     if(stage!==1)ring(cx,0,h*.016,lit);
    }
   }else if(p.family==='recovery'){
    ctx.globalAlpha*=1-q*.65;
    ring(0,0,h*(.036+.016*Math.sin(t*(1.6+i*.19))*(1-q)));
    ring(0,0,h*.009,true);
   }
   ctx.restore();
  }
 }
 ctx.restore();
}
function drawInstruments(win,g,review){
 const m=g.module,p=protocol(),live=m.status==='running',space=win.w/4;
 if(!live&&!review&&m.status!=='setup')return;
 ctx.save();
 const fs=Math.max(12,Math.min(19,space*.062));
 ctx.font='500 '+fs+'px "Be Vietnam Pro"';ctx.textAlign='center';ctx.textBaseline='middle';
 const y=review?Math.max(7,win.y+6):win.y+Math.max(fs*2.66,win.h*(live?.14:.18));
 const box=(x,top,w,str,lit)=>{
  const height=fs*1.93;
  ctx.save();ctx.translate(x-w/2,top);
  const metal=ctx.createLinearGradient(0,0,0,height);
  metal.addColorStop(0,'#c59153');metal.addColorStop(.14,'#4c3323');metal.addColorStop(.94,'#261813');metal.addColorStop(1,'#966541');
  ctx.fillStyle=metal;ctx.fillRect(0,0,w,height);
  ctx.fillStyle='#071710';ctx.fillRect(3,3,w-6,height-6);
  ctx.fillStyle=lit?'#dca451':'#93af86';
  for(const edge of [fs*.6,w-fs*.6]){ctx.beginPath();ctx.arc(edge,height/2,fs*.12,0,Math.PI*2);ctx.fill()}
  ctx.fillStyle=lit?'#ffe2a2':'#c3e6bb';ctx.fillText(str,w/2,height/2,w-fs*2.1);
  ctx.restore();
 };
 if(!review){
  const hint=live&&m.circuit?.mode==='lens'?filmRead42(m):live&&m.circuit?eventLabel40(m)||subject(m.circuit.id).name+' · '+task40(p,m.circuit)+X(' → desk',' → bàn điều khiển'):m.status==='setup'?(channel?.c?X('A short tap is a dot. A long tap is a bar.','Chấm là nhịp ngắn. Gạch là nhịp dài.'):m.link?X('Press the lit number to start','Bấm số sáng để bắt đầu'):brief40(p)):m.comforted?X('Intercom','Liên lạc')+' · '+subject(m.comforted).name+X(' · −6 fatigue',' · Giảm 6 mệt'):X('Tap one subject to reassure them · −6 fatigue','Chạm một cá thể để trấn an · Giảm 6 mệt');
  box(win.x+win.w*.5,y-fs*2.35,Math.min(win.w*.86,ctx.measureText(hint).width+40),hint,true);
 }
 const stage=Math.min(3,Math.floor(m.elapsed/p.duration*4));
 if(!live&&!channel)box(win.x+win.w*.5,y+fs*2.65,Math.min(win.w*.92,ctx.measureText(P(p.objective)).width+fs*4),P(p.objective),false);
 if(live)box(win.x+win.w*.5,y,space*1.5,(stage+1)+'/4 · '+instrument(p).labels[stage],false);
 g.candidates.forEach((c,i)=>{
  const x=win.x+space*(i+.5),r=m.results[i],id=g.lineage+'-'+(i+1),name=subject(c.id).name;
  const replay=review&&reviewTrack?.id===c.id&&reviewTrack.module===m;
  const state=c.disabled?'†':m.status==='setup'&&m.link?.id===c.id&&m.link.gain?X('Agency +','Tự chủ +')+m.link.gain:replay?'▶ '+measurements(r,p)[Math.min(3,Math.floor(reviewTrack.elapsed*4/m.duration))]:live?measurements(r,p)[stage]:review?(m.records[c.id]?'✓':X('Review','Chấm')):X('Fatigue ','Mệt ')+Math.round(c.fatigue);
  // Each bay has its own lit nameplate and synchronized transport strip.
  const top=live?y+fs*2.25:y,bw=space*.87,left=x-bw/2,active=live?m.comforted===c.id:g.selected===i;
  const color=c.disabled?'#e68968':active?'#ffcb6b':m.records[c.id]?'#acf2a8':'#9cc8b7';
  const casing=ctx.createLinearGradient(0,top,0,top+fs*2.25);
  casing.addColorStop(0,'#5a4029');casing.addColorStop(.12,'#251c14');casing.addColorStop(.88,'#140f0b');casing.addColorStop(1,'#755337');
  ctx.fillStyle=casing;ctx.fillRect(left,top,bw,fs*2.25);
  ctx.fillStyle='#071611';ctx.fillRect(left+2,top+2,bw-4,fs*2.25-4);
  ctx.strokeStyle=active?color:'#71583f';ctx.lineWidth=1;ctx.strokeRect(left,top,bw,fs*2.25);
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(left+fs*.7,top+fs*1.1,fs*.19,0,Math.PI*2);
  ctx.shadowColor=color;ctx.shadowBlur=active?7:2;ctx.fill();ctx.shadowBlur=0;
  ctx.textAlign='left';ctx.fillStyle=active?'#ffdfaa':'#e0d5b7';
  ctx.fillText(id+' · '+name,left+fs*1.17,top+fs*1.12,bw*.56-fs);
  ctx.textAlign='right';ctx.fillStyle=color;
  ctx.fillText(state,left+bw-fs*.48,top+fs*1.12,bw*.38);
  ctx.textAlign='center';
  if((live||replay)&&!c.disabled){
   ctx.fillRect(left+2,top+fs*2.25-3,(bw-4)*clamp((live?m.elapsed:reviewTrack.elapsed)/m.duration,0,1),2);
  }
 });
 ctx.restore();
}
let paperFocus=0,lastFocusTime=0;

// Keep the light behind the subject so their diagnostic colours stay true.
function roomLight(win,bays){
 const {x,y,w,h}=win,t=prefs.reduced?0:time,span=w/bays;
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.translate(x,y);
 const edge=ctx.createLinearGradient(0,0,w,0);
 edge.addColorStop(0,'#0e0706aa');edge.addColorStop(.2,'#0e070600');edge.addColorStop(.8,'#0e070600');edge.addColorStop(1,'#0e0706aa');
 ctx.fillStyle=edge;ctx.fillRect(0,0,w,h);
 for(let lane=0;lane<bays;lane++){
  const cx=span*(lane+.5),lamp=h*(bays===1?.14:.2),radius=Math.min(span*.49,h*.64);
  const halo=ctx.createRadialGradient(cx,lamp,0,cx,lamp,radius);
  halo.addColorStop(0,'#ffdc85a5');halo.addColorStop(.32,'#ffbc4b33');halo.addColorStop(1,'#ffb45000');
  ctx.fillStyle=halo;ctx.fillRect(cx-radius,lamp-radius,2*radius,2*radius);
  ctx.fillStyle='#ffe9af';
  for(let i=0;i<(bays===1?38:13);i++){
   const k=lane*17+i;
   const v=(k*.613+t*(.024+(i%5)*.006))%1;
   const dx=Math.sin(k*5.6)*.72+Math.sin(t*.8+k)*.095;
   ctx.globalAlpha=.56*Math.sin(v*Math.PI)**2*(.76+.24*Math.cos(t*1.3+k));
   ctx.beginPath();ctx.arc(cx+dx*radius*(.33+v),lamp+v*h*.8,Math.max(.45,h*(.0013+.00042*(i%4))),0,2*Math.PI);ctx.fill();
  }
  ctx.globalAlpha=1;
 }
 ctx.restore();
}
function specimenShadow(cx,floor,span,lift){
 ctx.save();ctx.translate(cx,floor);ctx.scale(span*.46,span*(.058+lift*.05));
 const shade=ctx.createRadialGradient(0,0,0,0,0,1);
 shade.addColorStop(0,'#160a05e6');shade.addColorStop(.54,'#170a07ab');shade.addColorStop(1,'#13090600');
 ctx.globalAlpha=1-lift*.58;ctx.fillStyle=shade;ctx.fillRect(-1,-1,2,2);ctx.restore();
}
function draw(){
 if(!S||!['game','assets'].includes(mode))return;
 const canvas=el.canvas,w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;const dpr=canvasDensity();if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
 const human=S.phase==='screen',key=human?'booth':'lab',bg=imageByKey(key);if(!bg)return;
 const stamp=performance.now(),dt=Math.min(100,stamp-lastFocusTime);lastFocusTime=stamp;
 const targetFocus=S.phase==='audit'?0.72:papersOpen&&((human&&!S.clearance&&desk45?.compare51)||(S.phase==='trial'&&S.current?.module?.status==='review'))?1:0;
 paperFocus=prefs.reduced?targetFocus:paperFocus+(targetFocus-paperFocus)*(1-Math.exp(-dt/75));
 if(Math.abs(paperFocus-targetFocus)<.003)paperFocus=targetFocus;
 const baseView=positionStage(w,h,bg.width,bg.height),review=papersOpen&&S.phase==='trial'&&S.current?.module?.status==='review';
 // Tilt the camera toward the floor during review. Desk and glass share one projection.
 const view=!human&&paperFocus?{...baseView,y:baseView.y-h*.205*paperFocus}:baseView,geo=ART.scenes[key],cut=geo.sourceCut??.655,win={x:view.x+geo.x*view.w,y:view.y+geo.y*cut*view.h,w:geo.w*view.w,h:geo.h*cut*view.h};
 positionSpecimenHits(win);ctx.fillStyle='#12140f';ctx.fillRect(0,0,w,h);ctx.drawImage(bg,view.x,view.y,view.w,view.h);
 if(human){drawBoothView(bg,geo,win);deliveryTick50();}
 if(human||S.current)roomLight(win,human?1:4);
 if(!human||S.clearance?.stage!=='aim')aimView=aimPoint=gunPose=null;
 patrolDisplay(human&&S.clearance);
 if(human&&S.clearance){
  drawClearance(win,S.clearance);
 }else if(human){
  const u=currentSubject(),record=humanRecord(u),leaving=portraitDeparture?.id===u.id?portraitDeparture:null;
  if(!['fit','reported'].includes(record.status)||(leaving&&!leaving.done)){
   escort50(win);
   const p=portraitInfo(u),im=imageByKey(p.sheet),clip=ART.clips[p.sheet];
   if(im&&clip&&(!delivery50||delivery50.step>=5)){
    if(channel?.u===u)boothBeacon(win,.5,'#ffbb5a');
    if(!papersOpen){const sheet=witness39(u)[0];imageByKey(sheet);imageByKey(sheet.replace('witness','anticipate'));imageByKey(sheet.replace('witness','reply43_'));}
    const motion=deskMotion47(u)||witnessMotion39(u)||humanMotion(u),enter=prefs.reduced?1:clamp((time-enteredBooth)/handover50.enter,0,1),exit=leaving?clamp((time-leaving.at)/.65,0,1):0;
    if(desk45?.id===u.id&&desk45.live){
     desk45.live(0,0);
     if(desk45.knock!=null&&desk45.key){
      const left=(prefs.reduced?1:5.2)-(time-desk45.knock);
      if(left>0){
       desk45.key.disabled=true;
       desk45.key.style.setProperty('--response48',Math.round(100*left/(prefs.reduced?1:5.2))+'%');
      }else if(desk45.key.disabled){
       desk45.key.disabled=false;
       desk45.key.style.removeProperty('--response48');
      }
     }
    }
    gestureSound(u,motion);
    const reel=motion.alternate?u.routine:actorReel(u);
    const lead=leadSheet(reel);
    const top=win.y+win.h*((.088-.05*paperFocus)+exit*.04+motion.breath+motion.drop+.21*(1-easeMotion(enter)));
    ctx.save();ctx.beginPath();ctx.rect(win.x,win.y,win.w,win.h+2);ctx.clip();
    ctx.globalAlpha=easeMotion(enter)*(1-easeMotion(exit));
    ctx.translate(win.x+win.w/2,top);
    const height=win.h*((.961-.171*paperFocus)+motion.chestScale);
    const pose=(pen,k)=>{
     if(k===39||k===40||k===41){
      const [file,index]=witness39(u),key=k===41?file.replace('witness','reply43_'):k===40?file.replace('witness','anticipate'):file,f=ART.clips[key].isolatedFrames[index];
      const [,,w,h]=f.source,scale=height/h;
      pen.drawImage(inkPrint(images.get(key),f),-w*scale/2,0,w*scale,height);
      return;
     }
     const featured=k>=19,custom=k>=5&&k<14,bridge=custom&&k>=9,individual=k>=14&&!featured;
     const sheet=featured?motion.feature:individual?habitSheet(u):bridge?lead:custom?reel.key:p.sheet,bank=ART.clips[sheet];
     const col=featured?k-19:individual?k-14:bridge?k-9:custom?k-5:k;
     const f=bank.isolatedFrames[(featured?motion.featureRow:custom?reel.row:p.row)*bank.columns+col];
     const n=permit(u).n;
     const ratio=featured?(motion.feature==='henry'?1.085:1.02):custom&&!motion.alternate&&n<=6?[1.13,1.105,1.105,1.16,1.13,1.065][n-1]:1;
     const [x,y,w,h]=f.source,s=height*ratio/h;
     const print=k===0?boothFace(u,f,im):inkPrint(images.get(sheet),f);
     pen.drawImage(print,-f.anchorX*s,0,w*s,height*ratio);
    };
    let requested=motion.parts||[[0,1]];
    // Keep the linework crisp when the mouth and eyes change on a reply.
    if(deskReply?.id===u.id&&requested.length===2){
     const a=requested[0],b=requested[1],weight=easeMotion(b[1]);
     requested=weight<.04?[[a[0],1]]:weight>.96?[[b[0],1]]:[[a[0],1-weight],[b[0],weight]];
    }
    
    const ready=requested.every(([k])=>k===41?imageByKey(witness39(u)[0].replace('witness','reply43_')):k===40?imageByKey(witness39(u)[0].replace('witness','anticipate')):k===39?imageByKey(witness39(u)[0]):k>=19?imageByKey(motion.feature):k>=14?imageByKey(habitSheet(u)):k>=9?imageByKey(lead):k>=5?imageByKey(reel.key):true);
    exposePose(ready?requested:[[0,1]],pose,{slot:'booth',x:-win.w/2,y:0,w:win.w,h:Math.ceil(win.h*1.02)});
    ctx.restore();
   }
  }
  const sy=(geo.y+geo.h-.003)*cut,sh=.08;ctx.drawImage(bg,0,sy*bg.height,bg.width,sh*bg.height,view.x,view.y+sy*view.h,view.w,sh*view.h);
 }else if(S.phase==='config'||S.phase==='processing'){const shutter=imageByKey('shutter');if(shutter)ctx.drawImage(shutter,win.x,win.y,win.w,win.h);}
 else if(S.current){
  const g=S.current,li=DATA.lineages.findIndex(l=>l.id===g.lineage),space=win.w/4,floor=win.y+win.h*.95;
  ctx.save();ctx.beginPath();ctx.rect(win.x,win.y,win.w,win.h);ctx.clip();
  if(reviewTrack)reviewPlayback(g);
  const playback=tape47||(review&&reviewTrack?{...g.module,elapsed:reviewTrack.elapsed}:null);
  if(channel?.c&&S.phase==='trial')boothBeacon(win,(g.selected+.5)/4,reef37[li]);
  if(review||S.phase==='audit'){
   const cx=win.x+space*(g.selected+.5),light=ctx.createRadialGradient(cx,floor,0,cx,floor,space*.68);
   light.addColorStop(0,'#ffc45954');light.addColorStop(1,'#ffc45900');
   ctx.fillStyle=light;ctx.fillRect(cx-space*.68,floor-space*.68,space*1.36,space*.8);
  }
  g.candidates.forEach((c,i)=>{
   const dead=specimenDead(c);if(S.phase==='report'&&g.winner&&c.id!==g.winner&&!dead)return;
   if(dead){const cx=win.x+space*(i+.5),size=.88+(i%3)*.055;specimenShadow(cx,floor,space,0);ctx.save();ctx.translate(cx,floor);ctx.scale(i%2?-1:1,1);paintCell('remains',Math.floor(li/4),li%4,0,0,space*.91*size,win.h*.24*size);ctx.restore();}
   else{
    const clock=playback&&g.selected===i?playback:g.module;
    const swimming=g.lineage==='A'&&(clock===playback||clock.status==='running')&&!prefs.reduced;
    const depth=swimming?waterLevel(clock.p??protocol(),clock):0;
    const lift=depth*win.h*(.09+.026*Math.sin(clock.elapsed*(1.6+i*.17)+i*2.4));
    specimenShadow(win.x+space*(i+.5),floor,space,depth);
    paintLivingSpecimen(c,i,win,space,floor-lift);
   }
  });
  if(S.phase==='audit'&&!playback){shutter54(g,win,space);filmLight53(win,g,space,floor)}
  if(S.phase==='trial'&&g.module.status==='running')chamberEffects(win,g);
  if(playback){
   const left=win.x+space*g.selected;
   ctx.save();
   ctx.fillStyle='#090e1396';ctx.fillRect(win.x,win.y,left-win.x,win.h);ctx.fillRect(left+space,win.y,win.w-space*(g.selected+1),win.h);
   ctx.beginPath();ctx.rect(left,win.y,space,win.h);ctx.clip();
   if(!prefs.reduced)chamberEffects(win,{...g,module:playback,protocolIndex:playback.row??g.protocolIndex});
   ctx.strokeStyle='#f2cc76cf';ctx.lineWidth=2;ctx.strokeRect(left+1,win.y,space-2,win.h-2);
   ctx.restore();
  }
  if(S.phase==='trial')drawInstruments(win,g,review);
  g.candidates.forEach((c,i)=>{
   const dead=specimenDead(c);if(S.phase==='report'&&g.winner&&c.id!==g.winner&&!dead)return;
   ctx.shadowColor='#140a04';ctx.shadowBlur=4;
   const order=S.phase==='audit'?g.files50?.[i]?.decision:0;
   ctx.fillStyle=order===-1?'#ff9865':order===1?'#b7ffa0':dead?'#c39279':i===g.selected?'#f1d4a0':'#c1b18c';ctx.font='500 13px "Be Vietnam Pro"';ctx.textAlign='center';ctx.fillText(`${order===-1?'× ':order===1?'✓ ':''}${g.lineage}-${i+1}${dead?' †':''}`,win.x+space*(i+.5),Math.min(win.y+win.h-3,floor+13));
  });ctx.restore();
 }
 if(!prefs.reduced){ctx.fillStyle=`rgba(139,20,13,${.018+.01*Math.sin(time*.83)})`;ctx.fillRect(0,0,w,h);}
}

prefs.music??=.42;
let nextVoiceV7=0,nextLedV7=0;
function updateSoundV7(){
 updateCorridorAudio();
 const now=performance.now();
 if(sound.unlocked&&!hiddenPause&&now>=sound.checkAt){
  sound.checkAt=now+900;
  if(sound.suspended&&!manualPause)sound.resume();
  sound.ensureBeds();sound.update();
 }
 if(!sound.suspended&&sound.unlocked&&now>=(sound.nextMix43||0)){sound.nextMix43=now+72;sound.update()}
 if(now>=nextLedV7){if(S&&mode==='game')syncDiegeticHUD();nextLedV7=now+250;}
 if(!S||mode!=='game'||hiddenPause||sound.suspended)return;
 for(const a of sound.nodes)if(a.dataset.candidate&&!S.current?.candidates.some(c=>c.id===a.dataset.candidate&&!specimenDead(c))){a.pause();sound.nodes.delete(a);}
 for(const a of sound.nodes)if(a.dataset.cry){
  const m=S.current?.module,age=(m?.elapsed??0)-Number(a.dataset.start);
  if(S.phase!=='trial'||m?.status!=='running'||m.released||age<0||age>=2.55){
   a.pause();sound.nodes.delete(a);continue;
  }
  const gain='GHI'.includes(S.current.lineage)?.68:.39;
  const level=gain*Math.min(1,age/.23,(2.55-age)/.72);
  a.dataset.level=String(level);a.volume=clamp(prefs.master*(prefs.distress??prefs.sfx)*level,0,1);
 }
 if(manualPause||!$('#modalLayer').hidden||time<nextVoiceV7||!sound.unlocked)return;
 const trialLive=S.phase==='trial'&&S.current?.module?.status==='running';
 nextVoiceV7=time+(trialLive?2.5+Math.random()*1.3:5.8+Math.random()*2.5);
 const g=S.current;if(!g||!['trial','selection','audit'].includes(S.phase))return;
 if([...sound.nodes].filter(a=>a.dataset.candidate&&!a.paused).length>=2)return;
 const living=g.candidates.filter(c=>!specimenDead(c));if(!living.length)return;
 const selected=g.candidates[g.selected],others=living.filter(v=>v.id!==lastCaller);
 const c=(voiceIndex%3===0&&others.includes(selected)?selected:others[voiceIndex%others.length])||living[0];voiceIndex++;
 lastCaller=c.id;
 const motion=specimenMotion(c,g.candidates.indexOf(c));
 const strain=trialLive&&!g.module.released&&(g.module.elapsed<protocol().duration*.4||voiceIndex%2===0||protocol().critical||motion.pose===3);
 const state=strain||c.health<35||motion.state==='distress'?'pain':motion.pose===0||motion.pose===4?'idle':'effort';
 const voice=g.lineage;
 const a=sound.play('v7-'+voice+'-'+state,'distress');
 if(a){
  a.dataset.candidate=c.id;a.dataset.level=state==='pain'?'1.35':state==='idle'?'.75':'.88';
  if(trialLive){
   a.dataset.trial='true';
   if(state==='pain'){
    const echo=sound.play('distress-v5-'+((voiceIndex+c.slot)%2?'a':'b'),'distress');
    if(echo){
     const offset=(voiceIndex*3+c.variant*4+g.protocolIndex)%15;
     echo.currentTime=offset;echo.preservesPitch=false;echo.playbackRate=.78+.06*c.variant;
     Object.assign(echo.dataset,{trial:'true',cry:c.id,start:g.module.elapsed,level:0});
    }
   }
  }
  a.preservesPitch=false;a.playbackRate=[1.08,.9,.95,1.02][c.variant??c.slot??0]+(subject(c.id).stats.agency%9-4)*.012;sound.update();
 }
}
let lastCaller=null,voiceIndex=0;
const updateRackV7=AudioRack.prototype.update;
AudioRack.prototype.update=function(){updateRackV7.call(this);const foreground=[...this.nodes].some(a=>!a.paused&&(a.dataset.candidate||a.dataset.closeMic||a.dataset.processing==='true'||a.dataset.corridor==='true'));for(const a of this.nodes)if(a.dataset.environment==='true'){const crowd=a.dataset.bus==='ambience';const voices=a.src.includes('v7-walla');
  const live=S?.phase==='trial'&&S.current?.module?.status==='running';
  const context=modalType==='night41'?(voices?.025:crowd?.33:.18):voices?(mode!=='game'?.32:S?.phase==='screen'&&!S.clearance?1:live?.06:.24):crowd?(live?.75:1):live?1.18:.96;
  const under=mode==='game'&&(live||S?.clearance||['processing','selection'].includes(S?.phase));
  const hall=a.src.includes('hall43');
  const level=hall?(mode==='game'&&S?.phase==='screen'&&!S.clearance?(papersOpen?.46:1):.025):a.src.includes('vault43')?(under?1:.14):a.src.includes('v7-score')?(under?.13:1):voices?.72:1;
  const goal=a.volume*level*(hall?1:context)*(foreground?(crowd?.41:.62):1);
  const now=performance.now(),elapsed=Math.min(2,(now-(a.mixAt43??now-1500))*.001);
  a.mixAt43=now;
  const prev=a.mix43??goal;
  a.mix43=goal<=0?0:prev+(goal-prev)*(1-Math.exp(-elapsed*(goal<prev?12:3.7)));
  a.volume=clamp(a.mix43,0,1);
 }};



function positionSpecimenHits(win){const box=$('#specimenButtons');if(!box)return;box.querySelectorAll('button').forEach((b,i)=>{b.style.left=(win.x+win.w*i/4)+'px';b.style.top=win.y+'px';b.style.width=win.w/4+'px';b.style.height=win.h+'px';});}
function positionReadoutsV8(view){
 const geo=ART.scenes[S.phase==='screen'?'booth':'lab'];
 const frame={left:geo.x,top:geo.y,right:geo.x+geo.w,bottom:geo.y+geo.h};
 for(const [side,value] of Object.entries(frame)){
  const horizontal=side==='left'||side==='right';
  el.work.style.setProperty('--glass-'+side,((horizontal?view.x:view.y)+value*(horizontal?view.w:view.h))+'px');
 }
}
function installMentorLEDV8(){const box=$('#mentor');box.classList.add('intercomLED');const screen=document.createElement('div');screen.className='mentorDisplay';for(const id of ['mentorFace','mentorName','mentorMessage','mentorHint'])screen.appendChild($('#'+id));box.insertBefore(screen,$('#mentorActions'));}
installMentorLEDV8();
const actionAudioV8=[];
function playActionCueV8(action,target){
 if(target?.disabled||['voice54','tube54','archive51','row53','ask53','question51','uv52','jog53','tune52','repeat52','pin50','feed50','sign50','replay47','light46','knock47','file46'].includes(action)||['liftDossier','deny45','accept45'].includes(action)&&live45()||['echo37','recall39','hint39','pick39','openMail41','seal41','route41','note41','proof41','prepare42','identify42'].includes(action))return;
 const papers=['liftDossier','liftStandards','liftScoring','lowerPapers','expandEvidence','journal','openRoster','rosterPrev','rosterNext','rosterSelect','inspect','nextHumanTest','journalPrev','journalNext','openReport','finishScreen','lowerByKey'];
 const stamps=['bindItem','markFit','confirmReject','signHumanTest','signProtocol','commitSpecReview','confirmWinner','saveNow'];
 const file=['callMentor','question','registry40','dial40','phone43','dial45','connect45'].includes(action)?'v8-phone':['nextSubject','callRemainder'].includes(action)?'call-bell':stamps.includes(action)?'v8-stamp':papers.includes(action)?'folio':['requestEmergency','confirmEmergency','startProcessing','startProtocol','runTest','calibrate'].includes(action)?'v8-relay':'v8-switch';
 const a=sound.play(file,'sfx');if(a){a.dataset.ui='true';a.dataset.action=action;a.dataset.level=file==='call-bell'?'.42':file==='v8-phone'?'.72':'.64';sound.update();actionAudioV8.push({action,file,at:performance.now()});if(actionAudioV8.length>100)actionAudioV8.shift();}
}
let switchTake43=0;
const rackPlayV8=AudioRack.prototype.play,recentCuesV8=new Map();
AudioRack.prototype.play=function(name,bus='sfx'){const normalized=name,now=performance.now(),last=recentCuesV8.get(normalized)??-9999;if(['v8-switch','v8-stamp'].includes(name)&&now-last<100)return null;recentCuesV8.set(normalized,now);const a=rackPlayV8.call(this,name==='v8-switch'&&++switchTake43%3?'key43':name,bus);queueMicrotask(()=>this.update());if(a){
  if(name==='scan'||name==='small-door')a.dataset.level='1.22';
  if(name==='v8-switch'||name==='v8-relay'){
   a.dataset.level='.68';a.preservesPitch=false;a.playbackRate=.92+Math.random()*.13;
  }
  if(name==='folio'){a.playbackRate=.92+Math.random()*.18;}
  a.addEventListener('ended',()=>this.update(),{once:true});
 }return a;};


document.addEventListener('change',e=>{if(e.target.matches('[data-pref],#localeSelect')){sound.unlock();playActionCueV8('adjustControl',e.target);}});
const foleyPreloadV8=['key43','report43','panic43','kit-radio','pane-tick','pane-thud','filter-breath','answer','akReport','crowdFear','cryF1','cryF2','cryM1','cryM2','call-bell','folio','v8-phone','v8-stamp','v8-switch','v8-relay'].map(k=>{const a=new Audio(audioPath(k));a.preload='auto';a.load();return a;});
document.addEventListener('keydown',e=>{if(!e.repeat&&sound.unlocked&&['Escape','j','J'].includes(e.key)&&!e.target.matches('input,select,textarea'))playActionCueV8(e.key==='Escape'&&papersOpen&&$('#modalLayer').hidden?'lowerByKey':'keyboardControl');},true);
const installedDisplay=matchMedia('(display-mode: standalone), (display-mode: fullscreen)');
const activeDisplay=()=>document.fullscreenElement||document.webkitFullscreenElement;
const launchedFull=()=>!!navigator.standalone||installedDisplay.matches;
function displayLabel(){
 return activeDisplay()?X('Exit full screen','Thoát toàn màn hình'):X('Full screen','Toàn màn hình');
}
function syncDisplayButton(){
 for(const button of $$('[data-action="fullscreen"]')){
  button.hidden=!activeDisplay()&&launchedFull();
  button.textContent=displayLabel();
  button.setAttribute('aria-pressed',String(!!activeDisplay()));
 }
}
function displayHelp(){
 const embedded=window.self!==window.top;
 const apple=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 $('#displayTitle').textContent=X('Full screen','Toàn màn hình');
 $('#displayReason').textContent=embedded?
  X('Full screen is unavailable inside this frame. Launch the game from itch.io or try a separate tab.','Khung nhúng chưa cho phép toàn màn hình. Hãy mở game bằng nút Launch game trên itch.io hoặc thử mở ở thẻ riêng.'):
  X('This browser could not enter full screen.','Trình duyệt chưa mở được chế độ toàn màn hình.');
 $('#displayTip').textContent=apple?
  X('In Safari, open the game directly, choose Share → Add to Home Screen and turn on Open as Web App. Launch it from the new icon.','Trong Safari, mở trang game trực tiếp, chọn Chia sẻ → Thêm vào Màn hình chính và bật Mở dưới dạng ứng dụng web. Chạy game từ biểu tượng mới.'):
  X('Try a browser tab outside the in-app browser. On Android, use Install app if offered. Keep the phone sideways.','Hãy mở bằng trình duyệt ngoài ứng dụng. Trên Android, chọn Cài đặt ứng dụng nếu có. Giữ điện thoại nằm ngang.');
 const link=$('#openGameTab');
 link.hidden=!embedded;
 link.href=location.href;
 link.textContent=X('Open in new tab','Mở thẻ mới');
 $('#displayHelp button').textContent=T('close');
 $('#displayHelp').showModal();
}
async function toggleDisplay(){
 const root=document.documentElement;
 try{
  if(activeDisplay()){
   await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
  }else{
   // The request must be made synchronously inside the user's click.
   if(root.requestFullscreen)await root.requestFullscreen({navigationUI:'hide'});
   else if(root.webkitRequestFullscreen)root.webkitRequestFullscreen();
   else return displayHelp();
  }
 }catch{displayHelp();}
}
function refreshDisplay(){
 fitDesktop();
 syncDisplayButton();
 paperDrag=null;
 const pane=$('#paperWorkspace');
 pane.style.removeProperty('--paper-dx');pane.style.removeProperty('--paper-dy');
 syncOrientation();
}
document.addEventListener('fullscreenchange',refreshDisplay);
document.addEventListener('webkitfullscreenchange',refreshDisplay);
document.addEventListener('webkitfullscreenerror',displayHelp);
window.addEventListener('resize',refreshDisplay);
new ResizeObserver(fitDesktop).observe(document.body);
upright.addEventListener('change',refreshDisplay);
installedDisplay.addEventListener('change',syncDisplayButton);
$('#displayHelp').addEventListener('keydown',e=>e.stopPropagation());
refreshDisplay();
boot();
})();