// Per-role overrides of the home page copy. Anything not listed here falls
// back to the product-designer strings in strings.js.
// DRAFT: Mane reviews and replaces this copy.
export const roleStrings = {
  en: {
    ai: {
      pageTitle: 'Mane Airapetyan — AI creator',
      role: ['AI creator'],
      roleSplit: { left: ['AI creator'], right: '' },
      experience: { value: '9', label: 'AI tools I work with' },
      about: {
        statement:
          "I'm a marketer and a designer, so in AI video I think first about what hooks people in the first seconds. I see the picture in my head, and AI helps me build it fast.",
        experience: [
          'I make ads, UGC and short videos for social media: I write the script, generate frames and motion, add the voice and edit.',
          'The field changes every month. I follow new models, try them on my own videos and keep what works.',
        ],
        skills: [
          { title: 'Video', items: ['Seedance 2.0', 'Kling 3', 'Veo 3.1', 'Text-to-video and image-to-video', 'Consistent characters across scenes', 'Lip-sync', 'Storyboards'] },
          { title: 'Images', items: ['Nano Banana', 'Gemini 3 Pro', 'Midjourney', 'Keyframes for video', 'Product and UGC shots', 'Retouch and upscale'] },
          { title: 'Voice & sound', items: ['ElevenLabs', 'Voice-over', 'Voice cloning', 'Music and sound design'] },
          { title: 'Editing & code', items: ['Remotion', 'HyperFrames', 'Claude', 'After Effects', 'Fast-paced editing', 'Subtitles', 'Vertical 9:16 format'] },
          { title: 'Prompting', items: ['Prompt engineering', 'Multi-model pipelines', 'Scripts with ChatGPT and Claude'] },
          { title: 'Marketing', items: ['Hooks for the first seconds', 'UGC scripts', 'Ad creatives', 'Creative A/B tests', 'Competitor ad research', 'Trend research'] },
        ],
      },
      roleWorks: {
        label: 'Works',
        title: 'AI videos',
        note: 'Scroll sideways or drag to browse. Click a video to open it.',
        noteTouch: 'Swipe to browse. Tap a video to open it.',
        close: 'Close',
        prev: 'Previous video',
        next: 'Next video',
        soon: 'Coming soon',
        soundOn: 'Sound on',
        soundOff: 'Sound off',
        toolsLabel: 'Tools I use',
        promoTitle: 'SaaS explainers, promo and motion videos',
      },
    },
    marketing: {
      pageTitle: 'Mane Airapetyan — Marketing',
      role: ['Marketing'],
      roleSplit: { left: ['Marketing'], right: '' },
      experience: { value: '1', label: 'year in marketing', lines: ['1 year', 'in marketing'] },
      about: {
        statement:
          'I look at marketing as a designer and a researcher. First I find out who buys and why, then I build the copy and visuals around it.',
        experience: [
          'One year in marketing: audience research, ads on Yandex Direct and Avito, SEO, ad copy and landing pages.',
          'My design and sociology background helps me test ideas on real people before spending the budget.',
        ],
        skills: [
          {
            title: 'Media buying',
            items: ['Meta Ads (Facebook, Instagram)', 'Account farming and warm-up', 'Anti-detect browsers', 'Proxy setup and checks', 'Payment cards for ad accounts', 'Ads Manager, Business Manager, fan pages', 'Finding profitable setups', 'Spy tools, Meta Ad Library', 'Creative briefs for designers', 'Keitaro tracker', 'Bans and appeals'],
          },
          {
            title: 'Ads & traffic',
            items: ['Yandex Direct', 'Avito ads', 'Ad moderation rules', 'Creative A/B tests', 'Landing pages', 'Email outreach'],
          },
          {
            title: 'SEO',
            items: ['Keyword research', 'On-page SEO', 'Search query analysis', 'SEO copy'],
          },
          {
            title: 'AI creatives',
            items: ['Nano Banana', 'Seedance', 'Kling', 'Midjourney', 'Runway', 'AI ad creatives and video', 'ChatGPT and Claude for copy'],
          },
          {
            title: 'Strategy',
            items: ['Target audience analysis', 'Customer personas', 'Positioning', 'Selling copy', 'Storytelling'],
          },
          {
            title: 'Analytics',
            items: ['Yandex Metrica', 'AARRR funnel', 'Python, SQL', 'Yandex DataLens'],
          },
          {
            title: 'Research',
            items: ['In-depth interviews', 'Surveys', 'Eye-tracking', 'Background in sociology (HSE)'],
          },
        ],
      },
      roleWorks: {
        label: 'Cases',
        title: 'Marketing cases are on the way',
        note: 'Strategies, ad campaigns and content will appear here soon.',
      },
    },
  },
  ru: {
    ai: {
      pageTitle: 'Мане Айрапетян — AI-креатор',
      role: ['AI-креатор'],
      roleSplit: { left: ['AI-креатор'], right: '' },
      experience: { value: '9', label: 'AI-инструментов в работе' },
      about: {
        statement:
          'Я маркетолог и дизайнер, поэтому в AI-видео сначала думаю, что зацепит человека в первые секунды. Картинку вижу заранее, а нейросети помогают быстро её собрать.',
        experience: [
          'Делаю рекламные ролики, UGC и короткие видео для соцсетей: пишу сценарий, генерирую кадры и движение, озвучиваю и монтирую.',
          'Сфера меняется каждый месяц. Слежу за новыми моделями, пробую их на своих роликах и оставляю то, что работает.',
        ],
        skills: [
          { title: 'Видео', items: ['Seedance 2.0', 'Kling 3', 'Veo 3.1', 'Text-to-video и image-to-video', 'Один персонаж во всех сценах', 'Липсинк', 'Раскадровка'] },
          { title: 'Изображения', items: ['Nano Banana', 'Gemini 3 Pro', 'Midjourney', 'Ключевые кадры для видео', 'Продуктовые и UGC-кадры', 'Доработка и апскейл'] },
          { title: 'Голос и звук', items: ['ElevenLabs', 'Озвучка', 'Клонирование голоса', 'Подбор музыки и звуков'] },
          { title: 'Монтаж и код', items: ['Remotion', 'HyperFrames', 'Claude', 'After Effects', 'Динамичный монтаж', 'Субтитры', 'Вертикальный формат 9:16'] },
          { title: 'Промпты', items: ['Промпт-инжиниринг', 'Связки из нескольких моделей', 'Сценарии с ChatGPT и Claude'] },
          { title: 'Маркетинг', items: ['Хуки на первые секунды', 'Сценарии UGC', 'Рекламные креативы', 'A/B-тесты креативов', 'Анализ рекламы конкурентов', 'Поиск трендов'] },
        ],
      },
      roleWorks: {
        label: 'Работы',
        title: 'AI-видео',
        note: 'Листайте вбок тачпадом или перетаскивайте мышкой. Нажмите на видео, чтобы открыть его.',
        noteTouch: 'Листайте ролики пальцем. Нажмите на видео, чтобы открыть его.',
        close: 'Закрыть',
        prev: 'Предыдущее видео',
        next: 'Следующее видео',
        soon: 'Скоро',
        soundOn: 'Звук включён',
        soundOff: 'Без звука',
        toolsLabel: 'Чем пользуюсь',
        promoTitle: 'SaaS-эксплейнеры, промо и моушн-видео',
      },
    },
    marketing: {
      pageTitle: 'Мане Айрапетян — маркетинг',
      role: ['Маркетинг'],
      roleSplit: { left: ['Маркетинг'], right: '' },
      experience: { value: '1', label: 'год в маркетинге', lines: ['1 год', 'в маркетинге'] },
      about: {
        statement:
          'Я смотрю на маркетинг глазами дизайнера и исследователя. Сначала разбираюсь, кто покупает и почему, потом собираю под это тексты и визуал.',
        experience: [
          'Год в маркетинге: анализ аудитории, реклама в Яндекс Директе и на Авито, SEO, рекламные тексты и посадочные страницы.',
          'Опыт в дизайне и социологии помогает проверять идеи на живых людях до того, как тратить бюджет.',
        ],
        skills: [
          {
            title: 'Арбитраж трафика',
            items: ['Meta Ads (Facebook, Instagram)', 'Фарм и прогрев аккаунтов', 'Антидетект-браузеры', 'Настройка и проверка прокси', 'Платёжки для кабинетов', 'Ads Manager, БМ, фанпейджи', 'Поиск связок', 'Спай-сервисы, Библиотека рекламы Meta', 'ТЗ дизайнеру на креативы', 'Трекер Keitaro', 'Баны и апелляции'],
          },
          {
            title: 'Реклама и трафик',
            items: ['Яндекс Директ', 'Реклама на Авито', 'Правила модерации рекламы', 'A/B-тесты креативов', 'Посадочные страницы', 'Email-рассылки'],
          },
          {
            title: 'SEO',
            items: ['Сбор семантики', 'Внутренняя оптимизация', 'Анализ поисковых запросов', 'SEO-тексты'],
          },
          {
            title: 'AI-креативы',
            items: ['Nano Banana', 'Seedance', 'Kling', 'Midjourney', 'Runway', 'Рекламные креативы и видео с AI', 'ChatGPT и Claude для текстов'],
          },
          {
            title: 'Стратегия',
            items: ['Анализ целевой аудитории', 'Портреты клиентов', 'Позиционирование', 'Продающие тексты', 'Сторителлинг'],
          },
          {
            title: 'Аналитика',
            items: ['Яндекс Метрика', 'Воронка AARRR', 'Python, SQL', 'Yandex DataLens'],
          },
          {
            title: 'Исследования',
            items: ['Глубинные интервью', 'Опросы', 'Eye-tracking', 'Социологическое образование (ВШЭ)'],
          },
        ],
      },
      roleWorks: {
        label: 'Кейсы',
        title: 'Кейсы по маркетингу скоро будут',
        note: 'Здесь появятся стратегии, рекламные кампании и контент.',
      },
    },
  },
};
