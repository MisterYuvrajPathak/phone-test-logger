let entry=()=>({title:title.value,start:start.value,end:end.value,claimedDays:+claimed.value,conditions:conditions.value,result:result.value});
function render(){let e=entry(),v=PhoneTestCore.validateClaim(e);score.textContent=v.score+'/100';card.textContent=PhoneTestCore.proofCard(e)+(v.warnings.length?'\n\nWarnings:\n'+v.warnings.join('\n'):'');script.textContent=PhoneTestCore.scriptLine(e)}
check.onclick=render;
demo.onclick=()=>{let t=new Date(),s=new Date(Date.now()-2*86400000);start.value=s.toISOString().slice(0,10);end.value=t.toISOString().slice(0,10);render()};
save.onclick=()=>{let all=JSON.parse(localStorage.getItem('phoneTests')||'[]');all.push(entry());localStorage.setItem('phoneTests',JSON.stringify(all));list()};
function list(){let all=JSON.parse(localStorage.getItem('phoneTests')||'[]');saved.innerHTML=all.map(e=>'<li>'+e.title+': '+e.result+'</li>').join('')||'<li>No saved tests yet.</li>'}
copy.onclick=()=>navigator.clipboard.writeText(card.textContent);
document.getElementById('export').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([localStorage.getItem('phoneTests')||'[]'],{type:'application/json'}));a.download='phone-tests.json';a.click()};
list();
