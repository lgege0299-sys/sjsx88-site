
function showToast(msg){var t=document.getElementById('toast');if(!t)return;t.textContent=msg;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2600)}
function copyText(text,msg){function done(){showToast(msg||'已复制')}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done).catch(function(){fallback()})}else{fallback()}
function fallback(){var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){showToast('复制失败，请长按手动复制')}ta.remove()}}
document.addEventListener('click',function(e){var b=e.target.closest('[data-copy]');if(b){copyText(b.getAttribute('data-copy'),b.getAttribute('data-copy-msg'))}});
function buildConsult(){var name=(document.getElementById('c-name')||{}).value||'';var prod=(document.getElementById('c-prod')||{}).value||'';var note=(document.getElementById('c-note')||{}).value||'';
var lines=['你好，我想咨询如予兆的手机号批量开通检测。'];if(name.trim())lines.push('称呼：'+name.trim());if(prod)lines.push('想筛的渠道：'+prod);if(note.trim())lines.push('名单情况：'+note.trim());lines.push('名单是客户自愿留下的，请帮我确认格式和下一步。');return lines.join('\n')}
var cf=document.getElementById('contact-form');
if(cf){cf.addEventListener('submit',function(e){e.preventDefault();copyText(buildConsult(),'咨询内容已复制，请加微信 HYLYL82 粘贴发送');var hint=document.getElementById('contact-hint');if(hint)hint.textContent='咨询内容已复制到剪贴板。请添加微信 HYLYL82，或打开 Telegram @lover708，粘贴后发送即可。本页不会把表单提交到后台。';});}
var tgBtn=document.getElementById('copy-and-tg');
if(tgBtn){tgBtn.addEventListener('click',function(){copyText(buildConsult(),'咨询内容已复制，正在打开 Telegram');setTimeout(function(){window.open('https://t.me/lover708','_blank')},450);});}
function escapeHtml(s){return s.replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var demoBtn=document.getElementById('demo-run');
if(demoBtn){demoBtn.addEventListener('click',function(){var raw=document.getElementById('demo-input').value;var out=document.getElementById('demo-output');
var seen={},rows=[],dup=0;raw.split(/[\s,;，；]+/).filter(Boolean).forEach(function(x){var n=x.replace(/[^0-9+]/g,'');if(seen[n]){dup++;return}seen[n]=1;
var ok=/^1[3-9]\d{9}$/.test(n);var masked=ok?n.slice(0,3)+'****'+n.slice(-4):escapeHtml(x);
rows.push(masked+'  →  '+(ok?'格式正常，待正式核验':'格式待复核'));});
out.innerHTML='本地模拟结果（未连接后端，不代表真实开通状态）\n'+(rows.length?rows.join('\n'):'请先粘贴几个示例号码')+(dup?'\n已自动去掉重复号码 '+dup+' 条':'');});}
