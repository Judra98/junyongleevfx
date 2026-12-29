(() => {
  const root = document.querySelector('.fade-breakdown');
  if (!root) return;
  function figure(file, caption) {
    const src = 'paper_for_FadeFX/' + encodeURIComponent(file);
    const media = file.endsWith('.mp4')
      ? `<video src="${src}" aria-label="${caption}" autoplay muted loop playsinline preload="metadata"></video>`
      : `<img src="${src}" alt="${caption}" loading="lazy">`;
    return `<figure>${media}<figcaption>${caption}</figcaption></figure>`;
  }
  const pages = [
    {
      id: 'trajectory', label: 'Reference curve and velocity',
      left: `<h2>A reference curve between two characters</h2>
        <p>I extracted start and end points from the characters, animated the line between them, and used it as the reference curve for the magical particles.</p>
        ${figure('curve_flip_01.mp4','Animated reference curve')}`,
      right: `<h3>Particles orbiting the curve</h3>
        <p>The VEX inputs were the particle source, reference curve, and target point. I used <code>pcopen</code> to sample position <code>P</code> and direction <code>N</code> along the curve.</p>
        ${figure('image.png','Particle setup referencing the curve')}
        <p>I combined the forward direction <code>fN</code>, attraction vector <code>attractDir</code>, and their cross product <code>orbitdir</code> to drive <code>@v</code>. Mapping the distance to the curve with <code>fit</code> balanced forward motion and attraction so particles spiraled toward the target.</p>
        ${figure('image 1.png','Curve-driven particle velocity')}`
    },
    {
      id: 'density', label: 'Density RGB mask',
      left: `<h3>Density from neighboring particles</h3>
        <p>To control color and glow independently in sparse and dense regions in Nuke, I queried nearby points with <code>pcopen</code>, counted them with <code>pcnumfound</code>, and mapped the count to a 0–1 range with <code>fit</code>.</p>
        ${figure('20261228_184240.png','Density mask setup 01')}`,
      right: `<h3>Density bands as compositing channels</h3>
        <p>I set the <code>density_map</code> ramp to Constant interpolation, assigned red, green, and blue to low, medium, and high density, then stored the result in <code>v@pt_density</code>.</p>
        ${figure('20261228_184305.png','Density mask setup 02')}`
    },
    {
      id: 'terrain', label: 'Terrain and Copernicus',
      left: `<h3>Procedural terrain with HeightField</h3>
        <p>I built the background terrain procedurally with Houdini HeightField nodes and created its material in Copernicus.</p>
        ${figure('image 2.png','HeightField terrain')}
        ${figure('terrain_cop_png.png','Copernicus terrain material')}`,
      right: `<h3>Asset placement with Labs Biome</h3>
        <p>Once the terrain and material were ready, I placed the environment assets using Labs Biome.</p>
        ${figure('image 3.png','Labs Biome placement')}`
    },
    {
      id: 'layers', label: 'Magic transfer layers',
      left: `<h3>FX layers for the magical transfer</h3>
        <p>The transfer effect uses several layers. The three clips show the motion of each layer separately.</p>
        ${figure('magic_layer_01.mp4','Magic transfer layer 01')}`,
      right: `${figure('magic_layer_02.mp4','Magic transfer layer 02')}
        ${figure('magic_layer_03.mp4','Magic transfer layer 03')}`
    }
  ];
  root.innerHTML = `<div class="paper-shell">
    <nav class="paper-index" aria-label="Breakdown contents"><strong>CONTENTS</strong>
      ${pages.map(page => `<a href="#${page.id}">${page.label}</a>`).join('')}
    </nav>
    <article aria-label="Magical Fade FX breakdown">
      ${pages.map((page, i) => `<section class="paper-page" id="${page.id}" style="scroll-margin-top:100px" aria-label="${i+1}">
        <span class="folio">0${i+1} / 04</span>
        <div class="paper-columns"><div>${page.left}</div><div>${page.right}</div></div>
      </section>`).join('')}
    </article>
  </div>`;
})();
