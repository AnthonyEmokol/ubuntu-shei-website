document.querySelector('[data-year]')?.append(String(new Date().getFullYear()));
const menu=document.querySelector('.menu'),nav=document.querySelector('.sitehead nav');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
function whatsapp(formId, build){const form=document.getElementById(formId);form?.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(form).entries());const message=build(d);window.open('https://wa.me/256701171010?text='+encodeURIComponent(message),'_blank','noopener');});}
whatsapp('shopForm',d=>`Ubuntu SHEI Eco Shop enquiry\nName: ${d.name}\nPhone: ${d.phone}\nProduct/category: ${d.item}\nQuantity: ${d.quantity}\nLocation: ${d.location||'Not provided'}\nNotes: ${d.notes||'None'}`);
whatsapp('volunteerForm',d=>`Ubuntu SHEI volunteer interest\nName: ${d.name}\nContact: ${d.contact}\nSkills/interests: ${d.skills}\nAvailability: ${d.availability||'Not provided'}`);
whatsapp('contactForm',d=>`Ubuntu SHEI website message\nName: ${d.name}\nContact: ${d.contact}\nMessage: ${d.message}`);