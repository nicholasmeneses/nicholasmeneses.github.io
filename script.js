



const windows = [...document.querySelectorAll('.window')];

function openWindow(id) {
  windows.forEach(w => w.hidden = w.id !== id);
}

// Desktop icons and navigation
document.querySelectorAll('[data-open]').forEach(button => {
  button.addEventListener('click', () => openWindow(button.dataset.open));
});

// Close buttons
document.querySelectorAll('.close').forEach(button => {
  button.addEventListener('click', () => {
    button.closest('.window').hidden = true;
  });
});

// Escape key closes all windows
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    windows.forEach(w => w.hidden = true);
  }
});

// PROJECT DATA
const projectData = {
  'sound-works': {
    title: 'Sound works / compositions',
    year: '2024—26',
    description: 'A selection of compositions, soundscapes, and audio experiments.',
    tracks: [
      {
        title: 'Class Photo Fever',
        cover: 'assets/images/class-photo-fever.jpg',
        description: 'A collaborative project with Stockport Swimming Team and Sam Fauchon. A cut-up noise collage constructed from no-input mixer recordings, cassette tape manipulations, and field recordings. The project explores multiple approaches to experimental electronic music production, incorporating guitar pedal configurations, cassette tapes, and digital workstations. A combination of analogue and digital recording techniques.',
        audio: 'assets/audio/track-1.mp3'
      },
      {
        title: 'Representation Pants',
        cover: 'assets/images/representation-pants.jpg',
        description: 'A collaborative hypnagogic pop project with Sam Fauchon. Improvised guitar compositions followed by a live-recorded collaborative jam, incorporating various instruments, digital synthesis, and room ambience. Just one of many collaborative recordings throughout 2025.',
        audio: 'assets/audio/track-2.mp3'
      }
    ]
  },

  'moving-image': {
    title: 'Moving image / video',
    year: '2024—26',
    description: 'A collection of video works, moving-image studies, and audiovisual pieces.',

    tracks: [
      {
        title: 'Limestone Gravestone Yes Yes Yes',
        description: 'A short film shot and directed by Nicholas Meneses and Owen Bishop. Shot on DSLR as well as various handheld digital cameras. The story follows a man tortured by dreams of rock stardom and a man made of stone who yearns for human connection. Screened in Los Angeles in April 2025. Full trailer following the link below.',
        video: 'assets/video/limestone-gravestone-yes-yes-yes.mp4',
        link: 'https://filmfreeway.com/LimestoneGravestoneYesYesYes'
      },
      {
        title: 'Suffer, cry... Repeat Retrospective',
        description: 'Skateboard film shot between 2023 and 2025. Premiered in January 2025 alongside an installation exhibition featuring experimental performance art demostrations.',
        video: 'https://www.youtube.com/embed/Ad7Ssc2SuJI',
        youtubeId: 'Ad7Ssc2SuJI'
      }
    ],

    links: [
      {
        title: "at this point it's all up the hill",
        url: 'https://youtu.be/N_1cAJFjShA'
      },
      {
        title: '(๑ △ ๑)`*(๑ △ ๑)`*(๑ △ ๑)',
        url: 'https://youtu.be/zU70dn_GLWs'
      },
      {
        title: 'sat if you thought about it and you’d realize it’s just awesome shit',
        url: 'https://youtu.be/CfZVp1h295Y'
      },
      {
        title: 'skating on a fairly sized staircase',
        url: 'https://youtu.be/Ej0j9ym2nz0'
      },
      {
        title: 'only as good as the last one',
        url: 'https://youtu.be/KowxhpYtLEI'
      },
      {
        title: 'new skate video',
        url: 'https://youtu.be/ttNk6MA-i0I'
      }
    ]
  },

  'visual-studies': {
    title: 'Visual studies',
    year: '2024—26',
    description: 'A collection of visual experiments, graphics, and image-based work.',
    images: [
      'assets/images/suffer-1.jpg',
      'assets/images/suffer-2.jpg',
      'assets/images/suffer-3.jpg',
      'assets/images/suffer-4.jpg',
      'assets/images/suffer-5.jpg',
      'assets/images/suffer-6.jpg',
      'assets/images/suffer-7.jpg',
      'assets/images/suffer-8.jpg',
      'assets/images/suffer-9.jpg',
      'assets/images/suffer-10.jpg',
      'assets/images/suffer-11.jpg',
      'assets/images/suffer-12.jpg',
      'assets/images/suffer-13.jpg'
    ],
    tracks: []
  }
};

// PROJECT WINDOW ELEMENTS
const projectTitle = document.getElementById('project-title');
const projectContent = document.getElementById('project-content');

// OPEN PROJECTS
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const project = projectData[button.dataset.project];

    if (!project) return;

    projectTitle.textContent = project.title.toLowerCase();

    projectContent.innerHTML = `
      <p class="eyebrow">PROJECT / ${project.year}</p>

      <h1>${project.title}</h1>

      <p>${project.description}</p>

      ${project.tracks.map(track => `
        <div class="audio-item">

          <h2>${track.title}</h2>

          ${track.cover ? `
            <img
              class="track-cover"
              src="${track.cover}"
              alt="${track.title} cover artwork">
          ` : ''}

          ${track.youtubeId ? `
            <a
              class="youtube-preview"
              href="https://www.youtube.com/watch?v=${track.youtubeId}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch ${track.title} on YouTube">

              <img
                src="https://img.youtube.com/vi/${track.youtubeId}/maxresdefault.jpg"
                alt="${track.title} thumbnail">

              <span class="youtube-play">▶</span>
            </a>
          ` : ''}

          ${track.video && !track.youtubeId ? `
            <video
              class="project-video"
              autoplay
              muted
              loop
              playsinline
              preload="auto">
              <source src="${track.video}" type="video/mp4">
              Your browser does not support video playback.
            </video>
          ` : ''}

          <p>${track.description}</p>

          ${track.audio ? `
            <audio controls preload="none">
              <source src="${track.audio}" type="audio/mpeg">
            </audio>
          ` : ''}

          ${track.link ? `
            <p class="small-note">
              <a
                href="${track.link}"
                target="_blank"
                rel="noopener noreferrer">
                FilmFreeway submission ↗
              </a>
            </p>
          ` : ''}

        </div>
      `).join('')}

      ${project.links && project.links.length ? `
        <div class="moving-image-links">
          <p>VIDEO LINKS</p>
          ${project.links.map(item => `
            <p>
              <a href="${item.url}" target="_blank" rel="noopener noreferrer">
                ${item.title} ↗
              </a>
            </p>
          `).join('')}
        </div>

        <div class="extra-video">
         <video autoplay muted loop playsinline preload="auto" controls>
          <source src="assets/video/more than we thought.mp4" type="video/mp4">
           our browser does not support video playback.
         </video>
        </div>
      ` : ''}

      <button class="back-link" id="back-to-works">
        ← Back to selected works
      </button>
    `;

    openWindow('project-window');

    document.getElementById('back-to-works').addEventListener('click', () => {
      openWindow('works');
    });
  });
});
