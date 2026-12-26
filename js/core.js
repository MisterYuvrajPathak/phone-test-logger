(function(root){
function daysBetween(a,b){var d=(new Date(b)-new Date(a))/86400000;return Math.round(d*10)/10}
function validateClaim(entry){
 var actual=daysBetween(entry.start,entry.end), claimed=+entry.claimedDays||0, warnings=[];
 if(actual<0)warnings.push('End date is before start date. Fix the log before publishing.');
 if(claimed>actual)warnings.push('Claim says '+claimed+' day(s) but the log shows '+actual+'. Do not publish the bigger number.');
 if(!entry.conditions||entry.conditions.trim().length<8)warnings.push('Conditions are too thin. Add place, network, brightness or app version.');
 if(!entry.result||entry.result.trim().length<4)warnings.push('Result is missing. A test without a recorded result is just an opinion.');
 var honest=warnings.length===0;
 return {actualDays:actual,claimedDays:claimed,honest:honest,warnings:warnings,score:Math.max(0,100-warnings.length*30)};
}
function scriptLine(entry){var v=validateClaim(entry);
 if(!v.honest)return 'Fix the log first: '+v.warnings[0];
 return 'Maine '+v.actualDays+' din wait kiya. Test: '+entry.title+'. Result: '+entry.result+'. Conditions: '+entry.conditions+'.';}
function proofCard(entry){var v=validateClaim(entry);
 return ['PHONE TEST PROOF','Test: '+entry.title,'Started: '+entry.start,'Checked: '+entry.end,'Actual wait: '+v.actualDays+' day(s)','Conditions: '+entry.conditions,'Result: '+entry.result,'Honesty check: '+(v.honest?'PASS, claim matches log':'FAIL, see warnings')].join('\n');}
var api={daysBetween:daysBetween,validateClaim:validateClaim,scriptLine:scriptLine,proofCard:proofCard};
if(typeof module!=='undefined')module.exports=api; root.PhoneTestCore=api;
})(typeof window!=='undefined'?window:globalThis);
