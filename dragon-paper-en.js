(() => {
  const paper = document.querySelector('.dragon-breakdown');
  if (!paper) return;
  const folder = 'Demoreel_data_for_vscode_dragon_v2/';
  const topics = [
    ['overview','Overview'], ['asset','Asset structure'], ['rbd','Fracture and assembly'],
    ['spark','Sparks and embers'], ['rain','Rain and collisions'], ['tracer','Tracers'], ['comp','Compositing']
  ];
  function figure(file, caption) {
    const src = folder + encodeURIComponent(file);
    const media = file.endsWith('.mp4')
      ? `<video src="${src}" aria-label="${caption}" muted autoplay loop playsinline preload="metadata"></video>`
      : `<img src="${src}" alt="${caption}" loading="lazy">`;
    return `<figure>${media}<figcaption>${caption}</figcaption></figure>`;
  }
  const image = (index, caption) => figure(index ? `image ${index}.png` : 'image.png', caption);
  paper.innerHTML = `
    <div class="paper-shell">
      <nav class="paper-index" aria-label="Breakdown contents"><strong>CONTENTS</strong>
        ${topics.map(([id,title]) => `<a href="#${id}">${title}</a>`).join('')}
      </nav>
      <article aria-label="Mech Dragon Combat FX breakdown">
        <section class="paper-page" aria-label="1">
          <span class="folio">01 / 08</span>
          <div class="paper-columns">
          <div>
            <h2 id="overview">Project direction</h2>
            <p>I wanted to bring more detailed assets and a wider range of FX into a single shot. I used KitBash3D assets for the RBD work and combined destruction, sparks, and rain in one combat sequence.</p>

          </div>
          <div>
            <h3 id="asset">KitBash3D asset structure and RBD targets</h3>
            <p>The asset was instanced, with multiple GeomSubsets inside each component. That made it difficult to isolate only the geometry that needed to break.</p>
            ${image(0, 'Temple asset and material structure')}
            <p>I disabled instancing for the RBD target, grouped it in a Collection, and brought it into SOPs with LOP Import. I stored the original name and path in comp_name and comp_path before clearing them for fracture.</p>
          </div>
          </div>
        </section>
        <section class="paper-page" aria-label="2">
          <span class="folio">02 / 08</span>
          <div class="paper-columns">
          <div>
            <h3 id="rbd">Boolean fracture for an earthen wall</h3>
            <p>I split the geometry into sections before fracturing it. A deformed grid used as the Boolean cutter produced irregular pieces that retained the look of the temple’s soft earthen walls.</p>
            ${image(1, 'Boolean fracture using a deformed grid')}
            ${image(2, 'Fractured cross-sections')}
          </div>
          <div>
            <h3>Procedural RBD Clustering</h3>
            <p>I varied constraint strength so the fractured wall would break into clusters instead of scattering as individual pieces immediately.</p>
            <p><strong>Cluster IDs in VOP.</strong> I added Turbulence Noise to <code>P</code> before sampling Voronoi Noise, then stored each cell ID as the point attribute <code>seed</code>.</p>
            ${figure('VOP_CONSTRAINT_01.png', 'VOP Constraint Clustering · 01')}
            <p><strong>Internal and boundary constraints in VEX.</strong> I compared the seeds at <code>pt0</code> and <code>pt1</code>. Matching seeds received stronger bonds, while differing seeds received weaker bonds so the cluster boundaries opened first.</p>
            ${figure('VOP_CONSTRAINT_02.png', 'VOP Constraint Clustering · 02')}
          </div>
          </div>
        </section>
        <section class="paper-page" aria-label="3">
          <span class="folio">03 / 08</span>
          <div class="paper-columns">
          <div>
            <h3>RBD Procedural and material reassignment</h3>
            <p>Caching complete SOP geometry on every frame increases storage and I/O. I brought pieces and animated points into Karma separately and used Houdini RBD Procedural to assemble them. The piece name matched each point to its corresponding geometry.</p>
            <pre><code>s@piecename = "/rbd_sim_frac" + prim(1, "path", 0) + "/" + s@name;</code></pre>
            <p>I restored materials manually at each GeomSubset path in Solaris because polygon groups within a single mesh used different material IDs.</p>
            ${image(3, 'GeomSubset material bindings')}
          </div>
          <div>
            <h3>Secondary Debris and Dirt</h3>
            <p>I sourced dirt particles from the main destruction and reused a subset as small debris. Randomized orient and pscale values varied the pieces’ rotation and size.</p>
            ${image(4, 'Debris orientation and scale')}
            ${image(5, 'Scattered small debris')}
          </div>
          </div>
        </section>
        <section class="paper-page" aria-label="4">
          <span class="folio">04 / 08</span>
          <div class="paper-columns">
          <div>
            <h3 id="spark">Impact-driven Sparks and Embers</h3>
            <p>I sampled hit points and surface normals on the dragon and terrain. Comparing each normal with the muzzle direction gave the ricochet direction. In a POP Wrangle, fan and lift angles controlled spread, speed and lifetime controlled reach and duration, and a subset became slower-falling embers with independent settings.</p>
            <p>I generated segmented polyline streaks along particle velocity and shaped width, opacity, and the white-to-orange gradient along each streak. The is_ember flag separated the two particle types, and an exponential random distribution in spark_glow increased contrast without overexposure.</p>
          </div>
          <div>
            ${image(6, 'Spark emission setup')}
          </div>
          </div>
          <div class="paper-columns" role="group" aria-label="Spark와 Ember 결과 영상 비교">
            ${figure('spark_pop.mp4', 'Ember ratio and falloff')}
            ${figure('spark_line_cd.mp4', 'Polyline streak color gradient')}
          </div>
        </section>
        <section class="paper-page" aria-label="5">
          <span class="folio">05 / 08</span>
          <div class="paper-columns">
            <div>
              <h3>Muzzle Flash</h3>
              <p>I built several line-based muzzle flash volumes, distributed them randomly across the muzzles, and simulated shell ejection separately.</p>
              ${image(7, 'Muzzle flash and shells')}
            <h3 id="rain">Render noise in Rain Streaks</h3>
            <p>Rain consisted of streaks, splashes, and surface drips. Rendering points with velocity blur alone produced heavy noise. I created two-point polylines with a tail offset opposite the velocity (streak_len = 0.025), varied width and opacity, and set tail Alpha to zero. Scaling final velocity to 0.25 reduced excessive motion blur and improved the noise, though some remained.</p>
            ${image(8, 'Two-point rain streaks')}
          </div>
          <div>
            <h3>Collision-driven Rain Splash</h3>
            <p>I used only collision hits from the first rain simulation as splash emitters. I reversed and biased incoming velocity upward, replicated points at each hit, and varied their direction within a Cone Angle to spread the splash radially.</p>
            ${figure('rain_splash_emit_pts.mp4', 'Surface collision points')}
            ${figure('rain_splash_final.mp4', 'Splash after impact')}
          </div>
          </div>
        </section>
        <section class="paper-page" aria-label="6">
          <span class="folio">06 / 08</span>
          <div class="paper-columns">
          <div>
            <h3>Surface Dripping with VDB SDF</h3>
            <p>A POP Wrangle used the VDB SDF gradient to move droplets out of the collider when @depth was negative. I attenuated the normal component of reflected velocity by 90% and blended with collisionvel using a random bias, so droplets slid along the surface instead of bouncing away.</p>
            ${figure('Rain_splash_dragon.mp4', 'Water on the dragon surface')}
          </div>
          <div>
            <h3 id="tracer">Matching Tracers to Hit Frames</h3>
            <p>I reused hit_pos and hit_frame from the spark setup and subtracted travel_frames to calculate launch timing. Hits were randomly assigned to muzzle positions, and last_shot[] and cooldown controlled the firing cadence. Occasional missed shots added variety.</p>
            ${figure('tracer_line.mp4', 'Impact-timed tracers')}
          </div>
          </div>
        </section>
        <section class="paper-page" aria-label="7">
          <span class="folio">07 / 08</span>
          <div class="paper-columns">
          <div>
            <h3 id="comp">LPE Grading and Wet Specular</h3>
            <p>I exported individual light passes using LPE tags for grading in Nuke. The KitBash3D material structure made a wet response difficult to set up directly, so I extracted ambient occlusion from the mesh and repurposed it as a specular map in comp.</p>
            ${image(9, 'Specular grading')}
          </div>
          <div>
            <h3>Compositing Rain and Emission</h3>
            <p>I multiplied the rain layer with the background sequence and graded it to blend with the shot. A separate LPE pass let me adjust the dragon’s emission independently.</p>
            ${image(10, 'Original rain pass')}
            ${image(11, 'Final composite pass')}
          </div>
          </div>
        </section>
        <section class="paper-page" aria-label="8">
          <span class="folio">08 / 08</span>
          <div class="paper-columns">
          <div>
            <h3>Lens Flare Placement with Camera and Ray Transforms</h3>
            <p>I brought the camera and the transform at the start of the dragon’s ray into Nuke to place the flare precisely at its source.</p>
            ${image(12, 'Ray origin')}
          </div>
          <div>
            <h3>Lens Flare and Emission Look</h3>
            <p>I built the purple lens flare with native Nuke tools and layered Blur nodes on the dragon’s emission to make the light spread into the surrounding image.</p>
            ${image(13, 'Purple lens flare')}
            ${image(14, 'Dragon emission composite')}
          </div>
          </div>
        </section>
      </article>
    </div>`;
})();
