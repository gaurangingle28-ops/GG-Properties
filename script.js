var f=document.getElementById('f');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f),k=[['Name','name'],['Company','company'],['Email','email'],['Phone','phone'],['Space type','type'],['Lease or rent','term'],['Area (sq ft)','area'],['Location','loc'],['Requirements','details']];
var b=k.map(function(x){return x[0]+': '+(d.get(x[1])||'-')}).join('\n');
document.getElementById('msg').textContent='Opening your email app to send the request…';
location.href='mailto:gginfrastructure21@gmail.com?subject='+encodeURIComponent('Proposal request – '+d.get('type'))+'&body='+encodeURIComponent(b)});

var mb=document.getElementById('menuBtn'),mn=document.getElementById('mainNav');
if(mb&&mn){mb.addEventListener('click',function(){var o=mn.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu')});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('open')){mb.click();mb.focus()}})}
