
document.addEventListener('DOMContentLoaded',()=>{
 const hamb=document.querySelector('.hamb'), menu=document.querySelector('.menu');
 if(hamb) hamb.addEventListener('click',()=>{menu.classList.toggle('open'); hamb.setAttribute('aria-expanded',menu.classList.contains('open'));});
 const path=location.pathname.split('/').pop() || 'index.html';
 document.querySelectorAll('.menu a').forEach(a=>{if(a.getAttribute('href')===path)a.classList.add('active')});
 const form=document.getElementById('leadForm');
 if(form){form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);const msg=`Hello JP SmartTech,\n\nName: ${f.get('name')}\nCompany: ${f.get('company')}\nPhone: ${f.get('phone')}\nEmail: ${f.get('email')}\nService: ${f.get('service')}\nRequirement: ${f.get('message')}`;window.open('https://wa.me/919885788990?text='+encodeURIComponent(msg),'_blank');});}
});
