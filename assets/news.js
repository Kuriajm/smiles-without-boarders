(() => {
  const DATA_URL = 'content/news.json';
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const slugify = value => String(value || '').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const dateLabel = value => { const d = new Date(value); return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-KE',{day:'numeric',month:'long',year:'numeric'}); };
  // Lightweight Markdown renderer for editorial content entered through the CMS.
  const markdown = source => {
    const lines = String(source || '').replace(/\r/g,'').split('\n');
    let out='', paragraph=[], list=null;
    const flushP=()=>{if(paragraph.length){out+='<p>'+paragraph.map(escapeHTML).join('<br>')+'</p>';paragraph=[];}};
    const closeList=()=>{if(list){out+=`</${list}>`;list=null;}};
    for(const line of lines){
      const s=line.trim();
      if(!s){flushP();closeList();continue;}
      const h=s.match(/^(#{2,3})\s+(.+)$/);
      const li=s.match(/^[-*]\s+(.+)$/);
      const ol=s.match(/^\d+\.\s+(.+)$/);
      if(h){flushP();closeList();const n=h[1].length;out+=`<h${n}>${escapeHTML(h[2])}</h${n}>`;}
      else if(li||ol){flushP();const kind=li?'ul':'ol';if(list!==kind){closeList();list=kind;out+=`<${kind}>`;}out+=`<li>${escapeHTML((li||ol)[1])}</li>`;}
      else if(s.startsWith('> ')){flushP();closeList();out+=`<blockquote>${escapeHTML(s.slice(2))}</blockquote>`;}
      else {closeList();paragraph.push(s);}
    }
    flushP();closeList();
    return out.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>');
  };
  const load = async () => { try { const r=await fetch(DATA_URL,{cache:'no-store'}); if(!r.ok) throw new Error('Could not load news'); const data=await r.json(); return (data.posts||[]).filter(p=>p.published===true).sort((a,b)=>new Date(b.date)-new Date(a.date)); } catch(e){ console.warn(e); return []; } };
  const card = p => { const slug=p.slug||slugify(p.title); const img=p.image?`<img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.image_alt||p.title)}" loading="lazy">`:''; return `<article class="news-card">${img}<div class="news-card-body"><div class="news-meta"><span class="news-category">${escapeHTML(p.category||'Update')}</span><span>${escapeHTML(dateLabel(p.date))}</span></div><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.excerpt||'Read this update from Smiles Without Boarders.')}</p><a class="arrow-link" href="article.html?slug=${encodeURIComponent(slug)}">Read story <span>→</span></a></div></article>`; };
  const empty = `<div class="news-empty"><h3>No published stories yet.</h3><p>We are preparing updates from our programmes and community. Please check back soon.</p></div>`;
  document.addEventListener('DOMContentLoaded', async()=>{
    const posts=await load();
    const preview=document.querySelector('[data-news-preview]');
    if(preview) preview.innerHTML=posts.length?posts.slice(0,3).map(card).join(''):empty;
    const list=document.getElementById('news-list');
    if(list){
      const filter=document.getElementById('news-category');
      const cats=[...new Set(posts.map(p=>p.category).filter(Boolean))].sort();
      cats.forEach(c=>filter.add(new Option(c,c)));
      const draw=()=>{const chosen=filter.value;const visible=chosen==='all'?posts:posts.filter(p=>p.category===chosen);list.innerHTML=visible.length?visible.map(card).join(''):empty;};
      filter.addEventListener('change',draw);draw();
    }
    const article=document.getElementById('article-content');
    if(article){
      const slug=new URLSearchParams(location.search).get('slug');
      const post=posts.find(p=>(p.slug||slugify(p.title))===slug);
      if(!post){article.innerHTML=empty;return;}
      document.title=`${post.title} | Smiles Without Boarders`;
      const cover=post.image?`<img class="article-cover" src="${escapeHTML(post.image)}" alt="${escapeHTML(post.image_alt||post.title)}">`:'';
      article.innerHTML=`<div class="article-layout"><article class="article-main"><div class="news-meta"><span class="news-category">${escapeHTML(post.category||'Update')}</span><span>${escapeHTML(dateLabel(post.date))}</span><span>${escapeHTML(post.author||'Smiles Without Boarders')}</span></div><h1>${escapeHTML(post.title)}</h1><p class="article-excerpt">${escapeHTML(post.excerpt||'')}</p>${cover}<div class="article-body">${markdown(post.body)}</div></article><aside class="article-sidebar"><p class="eyebrow">ABOUT SWB</p><h3>Educate. Empower. Transform Lives.</h3><p>We work with children, young people and communities in Nairobi to expand access to learning, livelihoods and opportunity.</p><a class="arrow-link" href="get-involved.html">Work with us <span>→</span></a></aside></div>`;
    }
  });
})();
