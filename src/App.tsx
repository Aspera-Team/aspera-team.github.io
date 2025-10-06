import Header from './components/Header';
import TeamCard from './components/TeamCard';
import DecorativeDots from './components/DecorativeDots';
import {
  UserIcon,
  CodeBracketIcon,
  ServerIcon,
  MegaphoneIcon,
  PaintBrushIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';

function App() {
  const teamMembers = [
    {
      name: 'Смешняфка ("")',
      role: 'Основатель и идейный вдохновитель',
      description:
        'Сердце проекта Aspera. Заложил основу мессенджера, разработав первоначальную серверную архитектуру на C++. Его видение и преданность делу служат главным двигателем для всей команды.',
      icon: <UserIcon className="w-12 h-12 text-white" />,
    },
    {
      name: 'Kotaz',
      role: 'Технический лидер и Full-stack разработчик',
      description:
        'Привносит в проект богатый опыт. Взял на себя модернизацию кодовой базы, работает над новым фронтендом на React и внедряет современные практики разработки, такие как Git.',
      icon: <CodeBracketIcon className="w-12 h-12 text-white" />,
    },
    {
      name: '🌍TRANSCRYPTOR🌍',
      role: 'Backend-разработчик и DevOps-специалист',
      description:
        'Наш эксперт по серверной части. Переписал бэкенд на Node.js, что значительно упростило и ускорило разработку, и готов обеспечить стабильную работу мессенджера.',
      icon: <ServerIcon className="w-12 h-12 text-white" />,
    },
    {
      name: 'ℭ𝔬𝔟𝔞𝔨𝔞("")',
      role: 'Креативный двигатель и специалист по продвижению',
      description:
        'Отвечает за создание рекламного контента, включая вирусные видео для TikTok, и помогает формировать образ проекта в социальных сетях, чтобы о проекте Aspera узнавали новые пользователи.',
      icon: <MegaphoneIcon className="w-12 h-12 text-white" />,
    },
    {
      name: 'Mojjevelnik',
      role: 'Дизайнер и художник',
      description:
        'Отвечает за визуальную составляющую Aspera. Разрабатывает уникальный логотип и фирменный стиль, которые делают наш мессенджер узнаваемым и приятным для глаз.',
      icon: <PaintBrushIcon className="w-12 h-12 text-white" />,
    },
    {
      name: 'Яруськинс и Pala4 Music',
      role: 'Поддержка и сообщество',
      description:
        'Каждый участник нашей команды важен. Яруськинс и Pala4 Music являются частью нашего сообщества, поддерживают командный дух и участвуют в жизни проекта.',
      icon: <UserGroupIcon className="w-12 h-12 text-white" />,
    },
  ];

  return (
    <div className="text-gray-200 relative">
      <DecorativeDots />
      
      <Header />

      <div className="container mx-auto px-6">
        {/* Секция Главная */}
        <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Добро пожаловать в <span className="gradient-text">ASPERA</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Революционный мессенджер следующего поколения
            </p>
            <a
              href="#team"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full transition-all hover:shadow-lg hover:shadow-purple-500/50"
            >
              Познакомиться с командой
            </a>
          </div>
        </section>

        {/* Секция О нас */}
        <section id="about" className="min-h-screen flex items-center justify-center py-24">
          <div className="text-center max-w-4xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">О нас</h2>
            <p className="text-lg text-gray-400 mb-8">
              Aspera - это больше чем просто мессенджер. Это результат объединения талантливых людей,
              стремящихся изменить способ общения в цифровом мире.
            </p>
            <p className="text-lg text-gray-400">
              Мы создаем безопасную, быструю и инновационную платформу для общения, которая ставит
              пользователей на первое место.
            </p>
          </div>
        </section>

        {/* Секция Проекты */}
        <section id="projects" className="min-h-screen flex items-center justify-center py-24">
          <div className="text-center max-w-4xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">Проекты</h2>
            <p className="text-lg text-gray-400 mb-12">Наши инновационные разработки и достижения</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gray-900/40 border border-purple-500/20 rounded-2xl p-8 card-glow">
                <h3 className="text-2xl font-bold text-white mb-4">Aspera Messenger</h3>
                <p className="text-gray-400">
                  Основной продукт - безопасный мессенджер с современной архитектурой
                </p>
              </div>
              <div className="bg-gray-900/40 border border-purple-500/20 rounded-2xl p-8 card-glow">
                <h3 className="text-2xl font-bold text-white mb-4">API Platform</h3>
                <p className="text-gray-400">Открытая платформа для разработчиков и интеграций</p>
              </div>
            </div>
          </div>
        </section>

        {/* Секция Команда */}
        <section id="team" className="py-24">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">Наша команда</h2>
            <p className="mt-4 text-lg text-gray-400 max-w-3xl mx-auto">
              Талантливые профессионалы, объединенные общей целью - создать революционные технологии
            </p>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <TeamCard
                key={index}
                name={member.name}
                role={member.role}
                description={member.description}
                icon={member.icon}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
