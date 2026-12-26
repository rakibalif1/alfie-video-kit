// drawn screens for the visa sponsorship video. node screens_jobs.js
const {chromium}=require('playwright');const O=__dirname+'/photos/';
const B='<body style="margin:0;font-family:Arial,Helvetica,sans-serif"><div style="background:#dfe6ef;width:1280px;height:720px;padding-top:PTpx;box-sizing:border-box">';
const card=(t,rows,c)=>B.replace('PT',258)+`<div style="width:600px;margin:auto;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 14px 40px #0004"><div style="background:${c};color:#fff;font-size:31px;font-weight:700;padding:14px 28px">${t}</div>${rows.map(r=>`<div style="display:flex;justify-content:space-between;font-size:27px;padding:16px 28px;border-top:2px solid #e4e8ee;color:#14213d"><span>${r[0]}</span><b style="color:${r[2]||'#14213d'}">${r[1]}</b></div>`).join('')}</div></div>`;
const G='#2a9d8f',R='#d1495b',N='#14213d';
const cal=(m,d,w)=>B.replace('PT',240)+`<div style="width:340px;margin:auto;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 14px 40px #0004;text-align:center;color:#14213d"><div style="background:#d1495b;color:#fff;font-size:34px;font-weight:700;padding:12px">${m}</div><div style="font-size:170px;font-weight:800;line-height:200px">${d}</div><div style="font-size:26px;padding-bottom:16px">${w}</div></div></div>`;
const S={scr_joblist:card('Short list from 1 January',[['IT user support','OFF ✕',R],['HR officers','OFF ✕',R],['Data analysts','ON ✓',G]],N),
scr_jobout:card('Off the short list',[['Payroll','OFF ✕',R],['Lab technicians','OFF ✕',R],['Car mechanics','OFF ✕',R]],R),
scr_cos:card('Certificate of sponsorship',[['Given by','Your employer'],['Job code','4 digits'],['Real job behind it','Yes ✓',G]],'#3a6ea5'),
scr_register:card('Licensed sponsors',[['Skilled Worker employers','about 122,000',G],['List updated','Daily'],['Cost to check','£0']],N),
scr_jobcode:card('Job code check',[['Programmer','2134'],['Data analyst','3544'],['Electrician','5241']],'#3a6ea5'),
scr_payrate:card('Programmer: pay needed',[['Normal rate','£54,700'],['New graduate rate','£38,290',G]],G),
scr_apply:card('My application',[['Job code checked','✓',G],['Pay checked','✓',G],['Employer on the list','✓',G]],N),
scr_jan1:cal('JANUARY 2027',1,'Friday'),scr_jan27:cal('JANUARY 2027',27,'Wednesday'),scr_jul28:cal('JULY 2028',31,'Monday'),scr_jul25:cal('JULY 2025',22,'Tuesday')};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});for(const k in S){await p.setContent(S[k]);await p.screenshot({path:O+k+'.jpg',type:'jpeg',quality:86})}await b.close()})()
