const pad = (n: number) => String(n).padStart(2, '0')

const make = (folder: string, prefix: string, ids: number[]) =>
  ids.map((n) => ({ title: `${prefix} ${pad(n)}`, src: `/videos/${folder}/${folder === 'vertical' ? 'v' : 'l'}${n}.mp4` }))

export const works = {
  vertical: {
    title: 'Vertical',
    intro: 'Short form stories made to stop the scroll.',
    orientation: 'portrait',
    videos: make('vertical', 'Vertical', [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
  },
  landscape: {
    title: 'Landscape',
    intro: 'Films and campaigns built for a bigger frame.',
    orientation: 'landscape',
    videos: make('landscape', 'Landscape', [1, 2, 3, 4, 5]),
  },
  others: {
    title: 'Creative Projects',
    intro: 'Editorial cuts, experiments, and everything in between.',
    orientation: 'landscape',
    videos: [
      { title: 'Creative 01', src: '/videos/others/cp1.mp4' },
      { title: 'Creative 02', src: '/videos/others/cp2.mp4' },
    ] as { title: string; src: string }[],
  },
}

export const testimonialVideos = [
  '/videos/testimonials/t1.mp4',
  '/videos/testimonials/t2.mp4',
  '/videos/testimonials/t3.mp4',
  '/videos/testimonials/t4.mp4',
]