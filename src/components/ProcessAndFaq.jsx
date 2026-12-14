import { useState } from 'react';

const PROCESS_FAQ_COPY = {
  ru: {
    processEyebrow: 'Как строится работа',
    processTitle: 'Понятные этапы без сюрпризов',
    processSub:
      'Вы видите промежуточные результаты на живой ссылке, а не в последний день перед сдачей.',
    steps: [
      {
        num: '01',
        term: '1–2 дня',
        title: 'Разбор задачи и смета',
       desc: 'Созваниваемся или переписываемся в Telegram. Фиксируем структуру, точную цену, сроки и понятное ТЗ до начала работы.'
      },
      {
        num: '02',
        term: '2–4 дня',
        title: 'Прототип и визуал',
        desc: 'Собираем логику экранов и стиль. Вы видите будущий сайт до написания кода — на этом шаге легко внести правки без переделок.'
      },
      {
        num: '03',
        term: '5–12 дней',
        title: 'Код, 3D и интеграции',
        desc: 'Верстаю на React и Tailwind, настраиваю анимации, калькулятор или Telegram-бота. Даю ссылку на тестовый стенд для проверки на телефоне и ПК.'
      },
      {
        num: '04',
        term: '1–2 дня',
        title: 'Запуск, SEO и передача',
        desc: 'Подключаю ваш домен, HTTPS, базовую SEO-разметку и защиту. Передаю исходники и доступы, затем 14 дней бесплатной техподдержки.'
      }
    ],
    faqEyebrow: 'Частые вопросы',
    faqTitle: 'Ответы до старта',
    faqBottomText: 'Не нашли ответ на свой вопрос?',
    faqBottomCta: 'Спросить в Telegram',
    faqs: [
      {
        q: 'Сколько стоит разработка и как проходит оплата?',
        a: 'Базовый сайт — от 45 000 ₽, интерактивный с анимациями — от 60 000 ₽, ориентир можно сразу собрать в конструкторе выше. Оплата поэтапная: 50% после согласования ТЗ и 50% после проверки готового проекта на тестовой ссылке. Итоговая сумма фиксируется до старта и не меняется в процессе.'
      },
      {
        q: 'Что нужно от меня для старта, если нет готовых текстов и ТЗ?',
        a: 'Достаточно рассказать своими словами, чем занимается компания и какую задачу должен закрывать сайт. Я задам нужные вопросы, помогу выстроить структуру и сам оформлю понятное техническое задание.'
      },
      {
        q: 'Почему чистый код (React), а не Tilda или WordPress?',
        a: 'Сайт на чистом коде открывается за доли секунды (90–100 баллов в Google PageSpeed), не требует ежемесячной абонентки конструкторам, не боится взломов через чужие плагины и позволяет реализовать любую 3D-графику или калькулятор без ограничений шаблонов.'
      },
      {
        q: 'Смогу ли я сам менять цены, тексты или фото после запуска?',
        a: 'Да. Если сайт меняется редко, все тексты и цены вынесены в понятную структуру — правки занимают пару минут. Если планируете регулярно обновлять каталог или прайс, подключим удобное управление через Google Таблицы или лёгкую админ-панель.'
      },
      {
        q: 'Какие реальные сроки разработки?',
        a: 'Промо-сайт или лендинг занимает в среднем 7–12 дней. Проекты с 3D-сценой, интерактивным калькулятором или веб-сервисом — 2–3 недели. Telegram-боты с выгрузкой заявок в Google Таблицы — 5–10 дней.'
      },
      {
        q: 'Нужно ли мне самому покупать домен и разбираться с хостингом?',
        a: 'Нет, техническую часть я беру на себя: помогу подобрать и зарегистрировать домен сразу на ваше имя (чтобы все права принадлежали вам), настрою DNS, SSL-сертификат и быстрый хостинг.'
      },
      {
        q: 'Можно ли заказать отдельно бота, калькулятор или ускорение старого сайта?',
        a: 'Да. Кроме сайтов под ключ, делаю отдельные Telegram-боты для приёма заявок и учёта, встраиваемые веб-калькуляторы для существующих сайтов, а также редизайн и оптимизацию скорости готовых проектов.'
      }
    ]
  },
  en: {
    processEyebrow: 'How we work',
    processTitle: 'Clear stages, no guesswork',
    processSub:
      'You see live progress on a staging link throughout the build — not on the final day.',
    steps: [
      {
        num: '01',
        term: '1–2 days',
        title: 'Scope & estimate',
        desc: 'We align on goals in Telegram, lock in the structure, fixed budget, timeline, and a clear technical specification.'
      },
      {
        num: '02',
        term: '2–4 days',
        title: 'Wireframe & visual style',
        desc: 'I map out the layout and UI direction so you can review the look and flow before full development begins.'
      },
      {
        num: '03',
        term: '5–12 days',
        title: 'Code, 3D & integrations',
        desc: 'Built with React and Tailwind, complete with motion, 3D scenes, calculators, or Telegram bots — testable live on desktop and mobile.'
      },
      {
        num: '04',
        term: '1–2 days',
        title: 'Launch, SEO & handoff',
        desc: 'Domain setup, HTTPS, technical SEO, security headers, full source code handoff, and 14 days of post-launch support.'
      }
    ],
    faqEyebrow: 'FAQ',
    faqTitle: 'Questions before we start',
    faqBottomText: 'Have a different question?',
    faqBottomCta: 'Ask in Telegram',
    faqs: [
      {
        q: 'How is pricing structured and how does payment work?',
        a: 'Base websites start around the entry tier shown in the builder above, with optional modules for motion, 3D, calculators, and bots. Payment is split into milestones: 50% upfront after scope approval and 50% after you review the finished project on a staging URL.'
      },
      {
        q: 'What do you need from me if I have no copy or spec yet?',
        a: 'Just tell me about your business and what the website should achieve. I will ask focused questions, structure the sections, and put together a clear scope for you.'
      },
      {
        q: 'Why custom code (React) instead of website builders?',
        a: 'Custom code loads almost instantly (90–100 PageSpeed), avoids monthly platform fees, eliminates plugin security risks, and unlocks custom 3D scenes and calculators without template limits.'
      },
      {
        q: 'Can I update text, prices, or photos myself after launch?',
        a: 'Yes. For occasional edits, all copy is cleanly organized and quick to update. If you plan to update catalogs or pricing frequently, I can connect Google Sheets or a lightweight admin dashboard.'
      },
      {
        q: 'What are the typical turnaround times?',
        a: 'Landing and promo sites usually take 7–12 days. Builds with custom 3D scenes, calculators, or web tools take 2–3 weeks. Telegram bots with Google Sheets sync take 5–10 days.'
      },
      {
        q: 'Do I have to configure domains and hosting myself?',
        a: 'No — I guide you through registering the domain under your own account so you keep full ownership, then configure DNS, SSL, and fast hosting.'
      },
      {
        q: 'Can I hire you just for a bot, calculator, or site speedup?',
        a: 'Yes. Alongside turnkey websites, I build standalone Telegram bots, embeddable pricing calculators, and redesign or optimize existing websites.'
      }
    ]
  }
};

export function ProcessAndFaq({ lang = 'ru', telegramUrl }) {
  const t = PROCESS_FAQ_COPY[lang] || PROCESS_FAQ_COPY.ru;
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* ЭТАПЫ РАБОТЫ */}
      <section id="process" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest text-amber-300/90">
            {t.processEyebrow}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {t.processTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-400 leading-relaxed">
            {t.processSub}
          </p>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step) => (
            <li
              key={step.num}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 flex flex-col justify-between gap-4 hover:border-amber-300/30 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-amber-300">
                    {step.num}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-stone-400">
                    {step.term}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm text-stone-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-amber-300/90">
              {t.faqEyebrow}
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {t.faqTitle}
            </h2>
          </div>

          {telegramUrl && (
            <div className="flex items-center gap-3 text-xs sm:text-sm text-stone-400">
              <span>{t.faqBottomText}</span>
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-amber-300 hover:text-amber-200 underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                {t.faqBottomCta}
              </a>
            </div>
          )}
        </div>

        <div className="border-t border-white/10 divide-y divide-white/10">
          {t.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="py-4 sm:py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
                >
                  <span
                    className={`text-base sm:text-lg font-semibold transition-colors ${
                      isOpen ? 'text-amber-200' : 'text-stone-100 group-hover:text-white'
                    }`}
                  >
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 h-7 w-7 rounded-full border flex items-center justify-center transition-all duration-200 ${
                      isOpen
                        ? 'border-amber-300/50 bg-amber-300/15 text-amber-300 rotate-45'
                        : 'border-white/15 bg-white/[0.03] text-stone-400 group-hover:border-white/30 group-hover:text-white'
                    }`}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M6 1V11M1 6H11"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl text-sm sm:text-[15px] text-stone-400 leading-relaxed pr-8">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}