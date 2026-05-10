
    const API_URL = 'https://api.freeapi.app/api/v1/public/cats/cat/random';
    let count = 0;

    const catImage   = document.getElementById('catImage');
    const skeleton   = document.getElementById('skeleton');
    const imageFrame = document.getElementById('imageFrame');
    const catName    = document.getElementById('catName');
    const catId      = document.getElementById('catId');
    const catStatus  = document.getElementById('catStatus');
    const catTags    = document.getElementById('catTags');
    const fetchBtn   = document.getElementById('fetchBtn');
    const errorMsg   = document.getElementById('errorMsg');
    const counter    = document.getElementById('counter');
    const timestamp  = document.getElementById('timestamp');

    function setLoading(state) {
      fetchBtn.disabled = state;
      fetchBtn.classList.toggle('loading', state);
      if (state) {
        skeleton.classList.remove('hidden');
        catImage.classList.add('loading');
        imageFrame.classList.remove('pop');
      }
    }

    function renderTags(tags) {
      catTags.innerHTML = '';
      if (!tags || tags.length === 0) {
        catTags.innerHTML = '<span class="tag">No tags</span>';
        return;
      }
      tags.slice(0, 6).forEach(t => {
        const el = document.createElement('span');
        el.className = 'tag';
        el.textContent = t;
        catTags.appendChild(el);
      });
    }

    async function fetchCat() {
      setLoading(true);
      errorMsg.classList.remove('visible');

      try {
        const res  = await fetch(API_URL);
        if (!res.ok) throw new Error('Network response not ok');
        const json = await res.json();
        const data = json.data || json;

        const imgUrl = data.url || data.image || '';
        const name   = data.name || data.title || 'Unknown Cat';
        const id     = data.id   || data._id   || '—';
        const tags   = data.tags || [];
        const status = data.status || 'Active';

        catName.textContent   = name;
        catId.textContent     = `ID: ${String(id).slice(0, 10)}`;
        catStatus.textContent = status;
        renderTags(tags);

        if (imgUrl) {
          const img = new Image();
          img.onload = () => {
            catImage.src = imgUrl;
            catImage.alt = name;
            catImage.classList.remove('loading');
            skeleton.classList.add('hidden');
            imageFrame.classList.add('pop');
            setLoading(false);
          };
          img.onerror = () => fallback();
          img.src = imgUrl;
        } else {
          fallback();
        }

        count++;
        counter.textContent = count;
        timestamp.textContent = new Date().toLocaleTimeString();

      } catch (e) {
        fallback();
        errorMsg.classList.add('visible');
      }
    }

    function fallback() {
      skeleton.classList.add('hidden');
      catImage.src = 'https://cataas.com/cat';
      catImage.classList.remove('loading');
      imageFrame.classList.add('pop');
      setLoading(false);
    }

    // Auto-fetch on load
    fetchCat();
