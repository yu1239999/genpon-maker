(function(g){'use strict';
const WEEK=['日','月','火','水','木','金','土'];
const resumeLabels=['作成日','ふりがな','氏名','生年月日（満年齢）','性別（任意）','現住所（〒・住所）','現住所ふりがな','電話番号','メール','連絡先（〒・住所）','連絡先ふりがな','連絡先電話'];
function days(year,month){if(!Number.isInteger(year)||year<1900||year>2100||!Number.isInteger(month)||month<1||month>12)throw Error('1900年～2100年の年月を指定してください。');return new Date(year,month,0).getDate()}
function shiftColumns(year,month){return ['氏名',...Array.from({length:days(year,month)},(_,i)=>(i+1)+'\n'+WEEK[new Date(year,month-1,i+1).getDay()])]}
function monthly(year,month,oldRows=[]){const columns=shiftColumns(year,month);return {kind:'shift',year,month,title:'シフト表',subtitle:year+'年'+month+'月',fields:[['部署',''],['作成者','']],columns,rows:Array.from({length:oldRows.length||8},(_,i)=>[oldRows[i]?.[0]||'',...Array(columns.length-1).fill('')]),notes:'勤務区分・備考：'}}
function resume(){return {kind:'resume',title:'履歴書',subtitle:'',fields:resumeLabels.map(k=>[k,'']),columns:['年','月','学歴・職歴'],rows:Array.from({length:12},()=>['','','']),qualifications:Array.from({length:6},()=>['','','']),motivation:'',preference:'',notes:''}}
function weekend(year,month,day){const w=new Date(year,month-1,day).getDay();return w===0?'sun':w===6?'sat':''}
g.Forms={days,shiftColumns,monthly,resume,resumeLabels,weekend};if(typeof module!=='undefined')module.exports=g.Forms
})(typeof globalThis!=='undefined'?globalThis:this);
