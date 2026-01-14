import { ProjectCard } from './ProjectCard';

// Local screenshots (provided by you) — bundled by Vite
import leveldayImage from '@/assets/projects/levelday.webp';
import apotekSehatImage from '@/assets/projects/apotek-sehat.webp';
import streamflixImage from '@/assets/projects/streamflix.webp';

const projects = [
  {
    title: 'LevelDay',
    subtitle: 'Gamification & Habit Tracker',
    description: [
      'Aplikasi pengembangan diri berbasis konsep RPG yang mengubah habit tracking menjadi petualangan personal. Dengan sistem quest, XP, level, dan streak, pengguna termotivasi untuk berkembang setiap hari.',
      'Dashboard futuristik menampilkan progress real-time, achievement system, dan analytics mendalam. Setiap aksi kecil menjadi bagian dari perjalanan besar menuju versi terbaik diri sendiri.',
      'Dibangun dengan fokus pada psikologi motivasi dan engagement loop yang berkelanjutan.'
    ],
    tags: ['React', 'TypeScript', 'Gamification', 'UI/UX', 'Analytics'],
    imageUrl: leveldayImage,
    accent: 'purple' as const
  },
  {
    title: 'Apotek Sehat',
    subtitle: 'Sistem POS & Manajemen Stok',
    description: [
      'Sistem informasi manajemen apotek berbasis web yang mengintegrasikan penjualan, inventori, dan pelaporan dalam satu dashboard yang rapi dan efisien.',
      'Fitur meliputi point of sale, manajemen stok obat dengan alert otomatis, tracking transaksi, dan generate laporan komprehensif untuk decision making.',
      'Dibangun dengan arsitektur yang scalable dan secure, dirancang untuk operasional apotek yang membutuhkan keandalan dan kecepatan dalam pelayanan.'
    ],
    tags: ['Full-Stack', 'PHP', 'MySQL', 'Dashboard', 'Inventory Management'],
    imageUrl: apotekSehatImage,
    accent: 'emerald' as const
  },
  {
    title: 'Streamflix',
    subtitle: 'Cinematic Streaming Interface',
    description: [
      'Platform streaming dengan desain yang menempatkan konten sebagai bintang utama. Hero visual yang besar, navigasi yang minimal, dan transisi yang halus menciptakan pengalaman sinematik.',
      'Sistem rekomendasi cerdas dan kategori dinamis membantu pengguna menemukan konten yang tepat. Setiap detail dirancang untuk memaksimalkan fokus pada visual dan storytelling.',
      'Interface yang responsif dan intuitif membuat eksplorasi konten terasa seperti pengalaman bioskop digital.'
    ],
    tags: ['React', 'Next.js', 'Streaming API', 'Responsive Design', 'Animation'],
    imageUrl: streamflixImage,
    accent: 'red' as const
  }
];

export function ProjectsSection() {
  return (
    <div className="relative">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.title}
          {...project}
          index={index}
        />
      ))}
    </div>
  );
}
