class Component extends DCLogic {
  constructor(props) { super(props); this.state = { b: 0, stop: 3, catAt: 3, hopFrom: 3, hopN: 0, hopping: false, woof: false, dark: null, art: 0 }; }
  componentWillUnmount() { clearTimeout(this.hopTimer); }
  goTo(target) {
    clearTimeout(this.hopTimer);
    this.setState({ stop: target });
    const step = () => {
      const cur = this.state.catAt;
      if (cur === target) { this.setState({ hopping: false }); return; }
      const nx = cur + (target > cur ? 1 : -1);
      this.setState({ hopFrom: cur, catAt: nx, hopN: this.state.hopN + 1, hopping: true });
      this.hopTimer = setTimeout(step, 860);
    };
    this.hopTimer = setTimeout(step, 60);
  }
  renderVals() {
    const dark = this.state.dark ?? (this.props.dark ?? false);
    const L = { bg: '#fdf6ec', ink: '#3b3150', muted: '#6b6180', card: '#ffffff', sky: '#cfe3f7', ground: '#bfe3cf', ground2: '#a5d4bb', ice: '#dfe9fb', lav: '#e3d5f5', mint: '#d3eedf', peach: '#fbd9c4', blush: '#f7c6d0', butter: '#f8e7a8', goal: '#fbe3d3', line: '#3b3150', shadow: '#eadfd0', accent: '#8a5cc7', btn: '#3b3150', btntext: '#ffffff', dash: '#c9bcdf', spark: '#d8c4f2', cloud: '#ffffff', ledge: '#cbbde6' };
    const D = { bg: '#0e0b1f', ink: '#f4efff', muted: '#bdb4e2', card: '#1b1638', sky: '#141036', ground: '#123c47', ground2: '#1f6470', ice: '#172a63', lav: '#2d2066', mint: '#0f3d4a', peach: '#4a1f55', blush: '#561b4f', butter: '#3a2a6b', goal: '#2c1a52', line: '#a68bff', shadow: '#05030d', accent: '#ff7ac8', btn: '#a68bff', btntext: '#0e0b1f', dash: '#5c4bb0', spark: '#ff9ad8', cloud: '#2b2570', ledge: '#5b49b5' };
    const t = dark ? D : L;
    const lines = ['nice to meet you!', "I'm in Palma right now, working out a thesis topic.", 'the artwork further down is mine.'];
    const S = [
      { n: '1', place: 'B.E.', years: '2020 – 2024', bg: 'var(--butter)', title: 'Bangalore, India · B.E. in AI and ML', text: 'B.E. in Artificial Intelligence and Machine Learning at MVJ College of Engineering (GPA 9.4/10). Outside class I was head of the AI and ML club, head of design for Google Developer Student Clubs and for TEDxMVJCE, and part of the literature and theatre club.' },
      { n: '2', place: 'Keystride', years: '2024 – 2026', bg: 'var(--blush)', title: 'Keystride · from intern to healthcare IoT', text: 'I joined as an intern, building machine-learning models to predict the Indian stock market on the NIFTY index. When I was converted to a full-time role, I moved onto a healthcare project for a US-based client: an IoT telemetry pipeline that monitors patients and flags anomalies with ML. I also took initiative beyond my own tasks, which led to me being added to other projects, including an MBA business-simulation game built with INSEAD faculty.' },
      { n: '3', place: 'Åbo, Turku', years: '2025 – 2026', bg: 'var(--mint)', title: 'Åbo Akademi University, Turku · EDISS Master\'s, year one', text: 'I started the Erasmus Mundus EDISS Master\'s at Åbo Akademi, the only student selected from India. Alongside courses in machine learning and data science, I took a research course, where my teammates and I started work on compressing molecular dynamics data. At Gide, a Finnish startup building AI solutions for companies, I contributed to RAG search over 10,000+ document chunks and the FastAPI services behind it. At Kempower, a Finnish EV-charging company, I built Databricks forecasts of power, revenue and occupancy for 800+ charging sites, which internal teams use for pricing and planning.' },
      { n: '4', place: 'UIB, Palma', years: 'now', bg: 'var(--lav)', title: 'University of the Balearic Islands (UIB), Palma · year two', text: 'Second year of the EDISS Master\'s at the University of the Balearic Islands, specialising in computer vision. Right now I\'m figuring out my master\'s thesis topic.' }
    ];
    const sel = this.state.stop;
    const ledge = (i) => ({ left: 3 + i * 25, bottom: 30 + i * 64 });
    const stops = S.map((s, i) => ({
      n: s.n, place: s.place, aria: 'Stop ' + s.n + ': ' + s.place,
      left: ledge(i).left + '%', bottom: ledge(i).bottom + 'px',
      slab: i === sel ? 'var(--accent)' : 'var(--ledge)',
      pressed: i === sel ? 'true' : 'false', pick: () => this.goTo(i)
    }));
    const weeds = [[1, 20], [20, 20], [44, 20], [70, 20], [92, 20], [26, 112], [75, 240]].map(([l, b]) => ({ left: l + '%', bottom: b + 'px' }));
    const icons = {
      cursor: ['k.........','kk........','kwk.......','kwwk......','kwwwk.....','kwwwwk....','kwwwwwk...','kwwkkkk...','kwk.......','kk........'],
      plane: ['....kk....','....kk....','...kbbk...','kkkkbbkkkk','kbbbbbbbbk','kkkkbbkkkk','....bb....','...kbbk...','..kkkkkk..','..........']
    };
    const pal = { k: t.line, w: '#ffffff', b: '#7d9cc4' };
    const cells = (n) => icons[n].join('').split('').map((ch) => ({ c: ch === '.' ? 'transparent' : pal[ch] }));
    const spoken = [['English', 'C2', 5], ['Kannada', 'native', 5], ['Hindi', 'fluent', 5], ['Spanish', 'learning', 2]].map(([name, level, n]) => ({
      name, level, aria: name + ': ' + level,
      bars: [0, 1, 2, 3, 4].map((i) => ({ c: i < n ? 'var(--accent)' : 'var(--dash)' }))
    }));
    const skills = [
      { title: 'Programming languages', bg: 'var(--lav)', items: ['Python', 'SQL', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
      { title: 'ML and deep learning', bg: 'var(--blush)', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'Hugging Face Transformers', 'OpenCV', 'YOLOv8', 'Pandas'] },
      { title: 'AI specialisations', bg: 'var(--peach)', items: ['Computer vision', 'LLMs and RAG', 'Time-series forecasting', 'Anomaly detection', 'Autoencoders'] },
      { title: 'Data engineering', bg: 'var(--mint)', items: ['Databricks', 'PySpark', 'Kafka', 'Airflow', 'PostgreSQL', 'Vector databases (Qdrant, Chroma)', 'Power BI'] },
      { title: 'Cloud, DevOps and backend', bg: 'var(--ice)', items: ['AWS (Lambda, S3, EC2, Bedrock)', 'GCP', 'Docker', 'Terraform', 'CI/CD', 'Git', 'FastAPI', 'PyTest', 'Grafana', 'Prometheus'] },
      { title: 'Design tools', bg: 'var(--butter)', items: ['Adobe Photoshop', 'Procreate', 'Toonsquid', 'Figma', 'Krita'] }
    ].map((k) => ({ ...k, items: k.items.map((x) => ({ t: x })) }));
    const arts = [
      { src: 'assets/art-1.jpg', alt: 'Digital artwork: an astronaut falling into a purple and pink vortex' },
      { src: 'assets/art-2.jpg', alt: 'Digital artwork: tornadoes and lightning over a stormy night sea, with a wrecked ship' },
      { src: 'assets/art-3.jpg', alt: 'Digital artwork: a glowing blue face surrounded by neon lines, hands and capsules' },
      { src: 'assets/art-4.jpg', alt: 'Digital artwork: a sea monster rising from a storm beside a small boat' }
    ];
    const a = ((this.state.art % arts.length) + arts.length) % arts.length;
    const sunI = ['....y.....','.y..y..y..','..yyyyy...','..yYYYy...','yyyYYYyyy.','..yYYYy...','..yyyyy...','.y..y..y..','....y.....','..........'];
    const moonI = ['...mmmm...','..mm......','.mm.......','.mm.......','.mm.......','.mm.......','.mmm....m.','..mmmmmmm.','...mmmmm..','..........'];
    const iconPal = { y: '#f2b53a', Y: '#ffe27a', m: t.ink };
    const themeIcon = (dark ? sunI : moonI).join('').split('').map((ch) => ({ c: ch === '.' ? 'transparent' : iconPal[ch] }));
    const O = { l: { cube: 'assets/cube-light.png', sphere: 'assets/sphere-light.png', torus: 'assets/torus-light.png', octa: 'assets/octa-light.png', pill: 'assets/pill-light.png' },
                d: { cube: 'assets/cube-dark.png', sphere: 'assets/sphere-dark.png', torus: 'assets/torus-dark.png', octa: 'assets/octa-dark.png', pill: 'assets/pill-dark.png' } };
    const objPos = [[150,1,120,'cube'],[560,91,104,'sphere'],[980,1,96,'torus'],[1380,92,120,'octa'],[1800,1,88,'pill'],[2200,91,112,'cube'],[2620,1,120,'sphere'],[3040,92,96,'torus'],[3460,1,112,'octa'],[3880,91,88,'pill'],[4250,2,104,'cube']];
    const objs = objPos.map(([top, left, size, k], i) => ({ top: top + 'px', left: left + '%', size: size + 'px', src: O[dark ? 'd' : 'l'][k], cls: i % 2 ? 'up1' : 'up2', delay: (i % 4) * 0.5 + 's' }));
    const F = {
      India: (x, y) => (y < 3 ? '#ff9933' : y > 6 ? '#138808' : ((y >= 3 && y <= 5 && x >= 6 && x <= 8 && !(y === 4 && x === 7)) ? '#1a3a8f' : '#ffffff')),
      Finland: (x, y) => ((y >= 4 && y <= 5) || (x >= 4 && x <= 5) ? '#1b4f9c' : '#ffffff'),
      Denmark: (x, y) => ((y >= 4 && y <= 5) || (x >= 4 && x <= 5) ? '#ffffff' : '#c8102e'),
      Sweden: (x, y) => ((y >= 4 && y <= 5) || (x >= 4 && x <= 5) ? '#fecc00' : '#006aa7'),
      Germany: (x, y) => (y < 3 ? '#1a1a1a' : y < 7 ? '#dd0000' : '#ffce00'),
      Switzerland: (x, y) => (((x >= 6 && x <= 8 && y >= 2 && y <= 7) || (y >= 4 && y <= 5 && x >= 4 && x <= 10)) ? '#ffffff' : '#da291c'),
      France: (x) => (x < 5 ? '#0055a4' : x < 10 ? '#ffffff' : '#ef4135'),
      Estonia: (x, y) => (y < 3 ? '#0072ce' : y < 7 ? '#1a1a1a' : '#ffffff'),
      Spain: (x, y) => (y < 2 || y > 7 ? '#aa151b' : '#f1bf00'),
      Latvia: (x, y) => (y >= 4 && y <= 5 ? '#ffffff' : '#9e3039'),
      Italy: (x) => (x < 5 ? '#009246' : x < 10 ? '#ffffff' : '#ce2b37'),
      Morocco: (x, y) => { const star = ['..g..', 'ggggg', '.ggg.', '.g.g.', 'g...g']; const r = y - 2, c = x - 5; return (r >= 0 && r < 5 && c >= 0 && c < 5 && star[r][c] === 'g') ? '#006233' : '#c1272d'; }
    };
    const flags = Object.keys(F).map((name) => { const cells = []; for (let y = 0; y < 10; y++) for (let x = 0; x < 15; x++) cells.push({ c: F[name](x, y) }); return { name, cells }; });
    const sparkPos = [[180,4],[420,93],[760,2],[980,95],[1300,6],[1560,90],[1820,3],[2100,96],[2380,5],[2620,92],[2900,8],[3200,88],[3500,4],[3800,94],[4100,6],[640,48]];
    const sparks = sparkPos.map(([top, left], i) => ({ top: top + 'px', left: left + '%', size: (i % 3 === 0 ? 8 : 5) + 'px', cls: i % 2 ? 'up2' : 'up1' }));
    return {
      t, dark, themeIcon, objs, flags, themeAria: dark ? 'Switch to light mode' : 'Switch to dark mode', wallCls: dark ? 'wall-d' : 'wall-l',
      toggleTheme: () => this.setState({ dark: !dark }),
      bubble: lines[this.state.b % lines.length], bubbleHint: ((this.state.b % lines.length) + 1) + ' / ' + lines.length + ' →',
      nextBubble: () => this.setState({ b: this.state.b + 1 }),
      stops, stop: S[sel], weeds, catLeft: (ledge(this.state.catAt).left + 6) + '%', catBottom: (ledge(this.state.catAt).bottom + 50) + 'px',
      hop: (() => { const f = ledge(this.state.hopFrom), to = ledge(this.state.catAt), up = this.state.catAt >= this.state.hopFrom; return { fx: (f.left + 6) + '%', fy: (f.bottom + 50) + 'px', peak: (Math.max(f.bottom, to.bottom) + 50 + 56) + 'px', dir: up ? 1 : -1 }; })(),
      catJump: !this.state.hopping ? 'bob' : (this.state.hopN % 2 ? 'jumpA' : 'jumpB'),
      skills, spoken, cursor: cells('cursor'), plane: cells('plane'), sparks,
      art: { ...arts[a], count: (a + 1) + ' / ' + arts.length },
      prevArt: () => this.setState({ art: a - 1 }), nextArt: () => this.setState({ art: a + 1 }),
      dots: arts.map((x, i) => ({ c: i === a ? 'var(--ink)' : 'var(--card)', label: 'Artwork ' + (i + 1), go: () => this.setState({ art: i }) })),
      woof: this.state.woof, sashaAnim: this.state.woof ? 'bob' : '',
      toggleWoof: () => this.setState({ woof: !this.state.woof })
    };
  }
}

mountPage(Component, document.getElementById('page'), document.getElementById('app'), { dark: false });
