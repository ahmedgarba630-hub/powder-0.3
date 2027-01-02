/* [category, title, date] */
var POSTS=[
['Embedded insurance','What embedded insurance means for African businesses','2026-12-15'],
['Product','One API for quotes, policies and premiums','2026-12-08'],
['Claims','Designing a claims journey people can follow','2026-12-01'],
['Health','Revenue cycle basics for healthcare providers','2026-11-24'],
['Fintech','Adding cover at checkout without slowing payments','2026-11-17'],
['Operations','Moving policy administration off spreadsheets','2026-11-10'],
['Engineering','Why reliable integrations matter when collecting premiums across many partners and channels','2026-11-03'],
['Partnerships','How insurers and digital platforms can work together','2026-10-27'],
['Inclusion','Making small-ticket insurance easier to offer','2026-10-20'],
['Claims','Which claims steps are worth automating first','2026-10-13'],
['Embedded insurance','Choosing the right moment to offer cover','2026-10-06'],
['Product','A closer look at policy issuance','2026-09-29'],
['Fintech','Insurance for lenders and their borrowers','2026-09-22'],
['Health','Fewer rejected claims start at registration','2026-09-15'],
['Engineering','Testing an insurance integration before launch','2026-09-08'],
['Partnerships','Questions to ask before distributing insurance','2026-09-01'],
['Operations','Keeping premium records reconciled','2026-08-25'],
['Inclusion','Writing policy terms people understand','2026-08-18'],
['Product','Reporting that insurance teams can act on','2026-08-11'],
['Embedded insurance','Insurance inside marketplaces','2026-08-04'],
['Claims','Keeping customers updated while a claim is open','2026-07-28']];
(function(){
var PER=9,total=Math.ceil(POSTS.length/PER),list=document.getElementById('posts'),pager=document.getElementById('pager');
function date(d){return new Date(d+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}
function page(){var m=location.hash.match(/^#page-(\d+)$/);return m?Math.min(total,Math.max(1,+m[1])):1}
function link(n,label,cls,name){var off=n<1||n>total;return '<li>'+(off?'<span class="'+cls+' off" aria-disabled="true">'+label+'</span>':'<a class="'+cls+'" href="#page-'+n+'"'+(name?' aria-label="'+name+'"':'')+(n===page()&&!cls?' aria-current="page"':'')+'>'+label+'</a>')+'</li>'}
function art(i){var c=[['#4C1CE0','#8B6CFF','#F0EBFF'],['#19171F','#4C1CE0','#B9A6FF'],['#EDE8FF','#4C1CE0','#19171F']][i%3],k=i%4,g='';
if(k===0)for(var r=5;r>0;r--)g+='<circle cx="250" cy="170" r="'+r*36+'" fill="none" stroke="'+c[r%2+1]+'" stroke-width="14"/>';
if(k===1)for(var j=0;j<6;j++)g+='<rect x="'+(34+j*44)+'" y="'+(150-j*20)+'" width="28" height="'+(60+j*20)+'" rx="14" fill="'+c[j%2+1]+'"/>';
if(k===2)g='<path d="M-10 150C70 150 80 55 160 55S250 145 330 70" fill="none" stroke="'+c[1]+'" stroke-width="18"/><circle cx="160" cy="55" r="22" fill="'+c[2]+'"/>';
if(k===3)for(var y=0;y<3;y++)for(var x=0;x<5;x++)g+='<rect x="'+(40+x*50)+'" y="'+(30+y*50)+'" width="40" height="40" rx="'+((x+y+i)%3?8:20)+'" fill="'+c[(x+y)%2+1]+'"/>';
return '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="200" fill="'+c[0]+'"/>'+g+'</svg>'}
function draw(){var p=page(),start=(p-1)*PER;
list.innerHTML=POSTS.slice(start,start+PER).map(function(x,i){return '<li class="post"><div class="thumb">'+art(start+i)+'</div><span class="cat">'+x[0]+'</span><h2>'+x[1]+'</h2><time datetime="'+x[2]+'">'+date(x[2])+'</time></li>'}).join('');
var h='<ul>'+link(p-1,'<i>←</i><b>Previous</b>','step-l','Previous page');
for(var n=1;n<=total;n++)h+=link(n,n,'','Page '+n);
pager.innerHTML=h+link(p+1,'<b>Next</b><i>→</i>','step-l','Next page')+'</ul>'}
draw();
addEventListener('hashchange',function(){draw();scrollTo(0,0)});
})();
