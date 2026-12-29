(() => {
  const root = document.querySelector('.fade-breakdown');
  if (!root) return;
  function figure(file, caption) {
    const src = 'starkhouse_breakdown/' + encodeURIComponent(file);
    const media = file.endsWith('.mp4')
      ? `<video src="${src}" aria-label="${caption}" autoplay muted loop playsinline preload="metadata"></video>`
      : `<img src="${src}" alt="${caption}" loading="lazy">`;
    return `<figure>${media}<figcaption>${caption}</figcaption></figure>`;
  }
  const pages = [
    ['setup', 'Asset preparation and destruction design',
      `<h2>Project background</h2>
      <p>I started this first RBD destruction project five months into learning Houdini. Building a multi-explosion sequence from an unprepared external asset taught me how to prepare geometry and troubleshoot a staged destruction setup.</p>
      <h3>Preparing the mansion for simulation</h3>
      <p>The imported asset was unsuitable for RBD as-is. I cleaned the source in Blender and processed the meshes in Houdini to prepare them for simulation.</p>`,
      `<h3>What should survive the first explosion?</h3>
      <p>If the whole structure collapsed on the first hit, the second and third blasts would have nothing left to change. If every connection stayed rigid, the impact area would hold together. I treated impact and final breakage as separate events.</p>
      <p>The first stage reads force to transition Glue to Soft. The second removes a Soft constraint once it exceeds the distance threshold for its region.</p>`],
    ['constraint', 'Force-driven transitions',
      `<h3>Adaptive_Constraint · switching to Soft</h3>
      <p>At each constraint position I used <code>nearpoint</code> to find a nearby point and compared the magnitude of its <code>force</code> vector against <code>@breakforce</code>. Where a next state was defined, I assigned <code>s@next_constraint_name</code> so the connection could deform before breaking.</p>
      ${figure('image.png','Adaptive_Constraint force threshold')}`,
      `<h3>Final breakage outside the roof</h3>
      <p>A separate Wrangle excluded <code>Soft_roof</code> and removed the remaining Soft constraints with <code>removeprim</code> once <code>f@distance</code> exceeded 1.2.</p>
      ${figure('image 1.png','Break_Soft_Constraint for non-roof pieces')}`],
    ['roof', 'Roof break conditions',
      `<h3>Soft_roof · allowing more deformation</h3>
      <p>I isolated the roof group and let it reach a distance greater than 2.0 before breaking, so the roof could deform for longer than the other sections.</p>
      ${figure('image 2.png','Soft roof break at distance greater than 2.0')}`,
      `<h3>Second_cut · filtering by height</h3>
      <p>Second_cut targeted primitives whose next constraint would be Soft_roof. It removed primitives below <code>@P.y &lt; -10</code> independently of the distance thresholds.</p>
      ${figure('image 3.png','Second_cut group and height condition')}`],
    ['comparison', 'Distance tests',
      `<h3>Break test · f@distance_2</h3>
      <p>These clips compare how long the roof and surrounding members stay connected and when they separate into independent pieces.</p>
      ${figure('f@distance_2.mp4','Distance test 2')}`,
      `<h3>Break test · f@distance_4</h3>
      <p>I learned to control the transition a constraint goes through before it breaks, as well as its strength.</p>
      ${figure('f@distance_4.mp4','Distance test 4')}`]
  ];
  root.innerHTML = `<div class="paper-shell"><nav class="paper-index" aria-label="Breakdown contents"><strong>CONTENTS</strong>
    ${pages.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</nav>
    <article aria-label="Stark House breakdown">${pages.map(([id, , left, right], index) => `
      <section class="paper-page" id="${id}" style="scroll-margin-top:100px" aria-label="${index + 1}">
        <span class="folio">0${index + 1} / 04</span>
        <div class="paper-columns"><div>${left}</div><div>${right}</div></div>
      </section>`).join('')}</article></div>`;
})();
