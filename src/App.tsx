import Header from './components/Header';
import TeamCard from './components/TeamCard';
import DarkVeil from './components/DarkVeil';
import TextType from './components/TextType';
import RotatingText from './components/RotatingText';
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
    {
      name: '@Vanya_itzm',
      role: 'Провайдер доменов',
      description:
        'Предоставляет доменные имена для проектов команды, обеспечивая надежную инфраструктуру и доступность наших сервисов в сети.',
      icon: <ServerIcon className="w-12 h-12 text-white" />,
    },
    {
      name: '@LEK_FIL',
      role: 'Frontend разработчик',
      description:
        'Разработал вторую версию фронтенда для проекта, внося значительный вклад в улучшение пользовательского интерфейса и опыта взаимодействия.',
      icon: <CodeBracketIcon className="w-12 h-12 text-white" />,
    },
  ];

  return (<>
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      zIndex: 0,
      overflow: 'hidden'
    }}>
      <DarkVeil
        hueShift={350}
        noiseIntensity={0.1}
        scanlineIntensity={0.1}
        speed={0.3}
        scanlineFrequency={0.5}
        warpAmount={0.3}
      />
    </div>
    <div className="text-gray-200 relative min-h-screen">
      {/* Фоновый слой с WebGL шейдером */}


      {/* Контентный слой */}
      <div className="relative z-10">
        <Header />

        <div className="container mx-auto px-6">
          {/* Секция Главная */}
          <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-24">
            <div className="text-center">
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
                <TextType text="Добро пожаловать в ASPERA" className="inline-block" />
              </h1>
                <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
                Мы создаем <RotatingText texts={['Будущее', 'Удобство', 'Комфорт', 'Для вас']} className="inline-block bg-purple-600 text-white px-4 py-2 rounded-xl font-semibold" />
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
                  <h3 className="text-2xl font-bold text-white mb-4">Операционная система с нуля</h3>
                  <p className="text-gray-400">Разработка собственной операционной системы</p>
                </div>
              </div>
            </div>
          </section>

          {/* Секция Поддержка и Сообщество */}
          <section id="support" className="py-24">
            <div className="text-center max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">Поддержка и Сообщество</h2>
              <p className="text-lg text-gray-400 mb-12">Оставайтесь на связи с нами</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-900/40 border border-purple-500/20 rounded-2xl p-8 card-glow">
                  <h3 className="text-2xl font-bold text-white mb-4">Telegram бот</h3>
                  <p className="text-gray-400 mb-4">
                    Наш бот поможет вам с поддержкой и предоставит всю необходимую информацию
                  </p>
                  <a
                    href="https://t.me/kot_az_bot"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-full transition-all"
                  >
                    @kot_az_bot
                  </a>
                </div>
                <div className="bg-gray-900/40 border border-purple-500/20 rounded-2xl p-8 card-glow">
                  <h3 className="text-2xl font-bold text-white mb-4">Telegram канал</h3>
                  <p className="text-gray-400 mb-4">
                    Подписывайтесь на наш канал, чтобы быть в курсе всех новостей и обновлений
                  </p>
                  <a
                    href="https://t.me/aspera_team"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-full transition-all"
                  >
                    t.me/aspera_team
                  </a>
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

        {/* Футер */}
        <footer className="relative z-10 bg-gray-900/60 border-t border-purple-500/20 py-12 mt-24">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* О проекте */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4">ASPERA</h3>
                <p className="text-gray-400 text-sm">
                  Создаем будущее коммуникаций. Безопасный и современный мессенджер для всех.
                </p>
              </div>

              {/* Навигация */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Навигация</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="#home" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                      Главная
                    </a>
                  </li>
                  <li>
                    <a href="#about" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                      О нас
                    </a>
                  </li>
                  <li>
                    <a href="#projects" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                      Проекты
                    </a>
                  </li>
                  <li>
                    <a href="#team" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                      Команда
                    </a>
                  </li>
                </ul>
              </div>

              {/* Связь */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Связь</h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="https://t.me/aspera_team"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-purple-400 transition-colors text-sm"
                    >
                      Telegram канал
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://t.me/kot_az_bot"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-purple-400 transition-colors text-sm"
                    >
                      Telegram бот
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Копирайт */}
            <div className="border-t border-purple-500/10 pt-8 text-center">
              <p className="text-gray-500 text-sm">
                © {new Date().getFullYear()} ASPERA Team. Все права защищены.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  </>
  );
}

export default App;
