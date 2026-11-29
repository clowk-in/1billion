// The copy of the landing page and the terms, in English and in Brazilian
// Portuguese. The docs are in English only for now. / is English and /pt-br/
// is Portuguese; the Worker (worker/index.ts) sends a first visit from a
// Portuguese-speaking country to /pt-br/, and a choice in the language switch
// (the cookie `lang`) wins over the country.

export type Locale = 'en' | 'pt-br';

export const locales: Locale[] = ['en', 'pt-br'];

// The home page of each locale.
export const home: Record<Locale, string> = { en: '/', 'pt-br': '/pt-br/' };

// The terms page of each locale.
export const terms: Record<Locale, string> = { en: '/terms/', 'pt-br': '/pt-br/terms/' };

// The blog index of each locale; a post is <blog>/<slug>/.
export const blogHome: Record<Locale, string> = { en: '/blog/', 'pt-br': '/pt-br/blog/' };

// The value of the lang attribute and of Open Graph locale.
export const htmlLang: Record<Locale, string> = { en: 'en', 'pt-br': 'pt-BR' };

export const ogLocale: Record<Locale, string> = { en: 'en_US', 'pt-br': 'pt_BR' };

type InboxCopy = {
  all: string;
  unread: string;
  folders: string;
  folder: Record<'concepts' | 'sdks' | 'guides' | 'product', string>;
  posts: (n: number) => string;
  allRead: string;
  to: string;
  search: string;
  searchHint: string;
  noResults: (q: string) => string;
  move: string;
  open: string;
  close: string;
  copyLink: string;
  copied: string;
  fullScreen: string;
  exitFullScreen: string;
  reply: string;
  replyText: string;
  start: string;
  toLight: string;
  rss: string;
  toDark: string;
};

type Point = { title: string; text: string };

type Copy = {
  meta: { title: string; description: string };
  nav: { docs: string; api: string; sdks: string; pricing: string; signIn: string; home: string; openMenu: string; closeMenu: string };
  pays: {
    eyebrow: string;
    title: string;
    text: string;
    items: { title: string; text: string; cost: string }[];
    free: string;
  };
  control: { eyebrow: string; title: string; text: string; cta: string; alt: string };
  why: {
    reliable: { eyebrow: string; title: string; accent: string; text: string; cards: [Point, Point, Point] };
    checks: { left: string; right: string }[];
    journey: { status: string; text: string }[];
    retries: { left: string; right: string }[];
  };
  send: { eyebrow: string; title: string; text: string; link: string; response: string };
  runtimes: { title: string; items: { name: string; how: string }[] };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  pricing: {
    eyebrow: string;
    title: string;
    text: string;
    // 'en-US' or 'pt-BR', for the numbers.
    numbers: string;
    scenarios: string;
    presets: Record<'start' | 'indie' | 'grow' | 'valid', string>;
    fields: Record<'send' | 'receive' | 'validation' | 'domains', { label: string; note: (n: string, more?: string) => string }>;
    estimate: string;
    sums: Record<'send' | 'receive' | 'validation', string>;
    month: string;
    setup: string;
    estimateNote: string;
    freeFits: (credits: string) => string;
    freeDaily: (credits: string) => string;
    verdict: (pack: string, lasts: string) => string;
    lasts: { forever: string; under: string; months: (n: string, one: boolean) => string; years: (n: number) => string; over: string };
    packNames: Record<string, string>;
    once: string;
    credits: (n: string) => string;
    sends: (n: string) => string;
    validations: (n: string) => string;
    perMillion: (price: string) => string;
    packLasts: (lasts: string) => string;
    packShort: string;
    recommended: string;
    buy: (pack: string) => string;
    validity: { strong: string; rest: string; card: string };
    free: { title: string; text: string; cta: string };
  };
  cta: { eyebrow: string; title: string; text: string; key: string; quickstart: string };
  footer: { about: string; product: string; docs: string; sdks: string; links: Record<string, string> };
  language: { label: string; other: string; short: string };
  blog: { nav: string; eyebrow: string; title: string; headline: string; description: string; read: string; back: string; by: string; inbox: InboxCopy };
  terms: { title: string; description: string; questions: string; sections: { title: string; text: string }[] };
};

const en: Copy = {
  meta: {
    title: '1billion: transactional e-mail for your app, with no monthly fee',
    description:
      'Transactional e-mail for your app. Send login codes and receipts with one API call, receive and forward mail, and pay with credits. Free forever: 100 mails a day.',
  },
  nav: {
    docs: 'Docs',
    api: 'API',
    sdks: 'SDKs',
    pricing: 'Pricing',
    signIn: 'Sign in',
    home: '1billion home',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  pays: {
    eyebrow: 'One balance for everything',
    title: 'What the credits pay for',
    text: 'One balance pays for all that your app does with e-mail. Use it for one thing only, or for all of them.',
    items: [
      { title: 'Send', text: 'Login codes, receipts and reset links, with one API call. You pay for each recipient that we accept.', cost: '1,000 credits a recipient' },
      { title: 'Receive and forward', text: 'Point the MX of a domain to us, and write a route for each address or a catch-all. A mail goes to a mailbox or to your webhook.', cost: '1,000 a received mail · +1,000 to forward' },
      { title: 'Validate addresses', text: 'The syntax, a domain that receives mail, a disposable inbox, a role address, a typo. With the API or in the console.', cost: '100 credits a validation' },
      { title: 'Signed webhooks', text: 'Your app knows when a mail was delivered, bounced or got a complaint. A try that fails costs nothing.', cost: '100 credits an event' },
      { title: 'Domains', text: 'Each domain signs with its own DKIM key. 2 DNS records, or one click on Cloudflare.', cost: '3 free, with receiving · then 1,000,000 once' },
    ],
    free: 'The checks of each send, the suppression list, the apps and the API keys cost nothing. Spam and a refused mail cost nothing too.',
  },
  control: {
    eyebrow: 'The console',
    // A non-breaking hyphen (U+2011): the line never breaks inside e-mails.
    title: 'You in control of your e‑mails',
    text: 'What went out and what came in, for each domain, on one screen. Each mail has its status, from accepted to delivered, and you see the reputation and the credits before they become a problem.',
    cta: 'Start free',
    alt: 'The overview of the 1billion console: mails sent and delivered each day, mails received and forwarded, and each domain with its sending and receiving status.',
  },
  why: {
    reliable: {
      eyebrow: 'It arrives',
      title: 'The mail your users wait for.',
      accent: 'In the inbox.',
      text: 'Transactional mail must arrive, fast, and you must know when it did not.',
      cards: [
        { title: 'A bad address costs nothing', text: 'Before the API accepts a mail, it checks each recipient for free. The first one that fails gets a 422 with the reason, and nothing is sent or charged.' },
        { title: 'One message for each recipient', text: 'Each one has its status, its tries and the last answer of the remote server, in the console, with one call, or by a signed webhook.' },
        { title: 'A retried job never sends twice', text: 'The same Idempotency-Key in 30 days returns the first answer. The SDKs try again only on a 503 or a network error.' },
      ],
    },
    checks: [
      { left: 'jane@gmail.com', right: 'deliverable · 0.9' },
      { left: 'jane@gmial.com', right: 'risky · did you mean gmail.com?' },
      { left: 'contact@acme.com', right: '422 · role address' },
      { left: 'x@mailinator.com', right: '422 · disposable inbox' },
    ],
    journey: [
      { status: 'accepted', text: 'the API answers 202 at once' },
      { status: 'queued', text: 'high priority goes first' },
      { status: 'sending', text: 'signed with DKIM, sent over SMTP' },
      { status: 'sent', text: 'the remote server took it · webhook delivered' },
    ],
    retries: [
      { left: 'POST /send  key=login-482913', right: '202 · accepted' },
      { left: 'timeout, try again  same key', right: '200 · the first answer' },
      { left: '503  service busy', right: 'retried, 3 tries in all' },
      { left: '422  bad recipient', right: 'not retried' },
    ],
  },
  send: {
    eyebrow: 'Switch in minutes',
    title: 'One call to send',
    text: 'The API is plain HTTP and JSON. Add your domain, make a key, and change the call that sends: the same login code, from Rails, Node.js, Go or cURL.',
    link: 'See the SDKs',
    response: 'Response',
  },
  runtimes: {
    title: 'Runs where your code runs',
    items: [
      { name: 'Ruby and Rails', how: 'gem 1billion' },
      { name: 'Node.js, Next.js, Bun', how: '@clowk/1billion' },
      { name: 'Go', how: '1billion-go' },
      { name: 'AWS Lambda', how: 'Node.js 22+ or Go' },
      { name: 'Any language', how: 'HTTP + JSON' },
      { name: 'From a front end', how: 'through a function' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Before you buy',
    items: [
      { q: 'What does a credit pay for?', a: 'Everything: 1,000 credits for each recipient of a send, 1,000 for a received mail that a route forwards or sends to your webhook (and 1,000 more to forward it), 100 for a validation, 100 for a webhook event that your app answers. A bad address that a check stops, spam and a refused mail cost nothing.' },
      { q: 'Do the credits expire?', a: 'They are good for 12 months after your last purchase, and each purchase renews the date of the whole balance. So they do not expire while you buy at least once a year. We send one e-mail 30 days before the date.' },
      { q: 'What happens when the credits end?', a: 'The API answers 429 and nothing is sent. The free credits of the day come back at midnight, and you can buy a pack at any time: the credits go in right after the payment.' },
      { q: 'Is there a monthly fee or a contract?', a: 'No. A pack is one payment by card, in Brazilian reais. You buy the next one when you want.' },
      { q: 'Can I use the credits only to validate addresses?', a: 'Yes. A validation costs 100 credits, so the smallest pack pays for 500,000 of them.' },
      { q: 'Does the free plan end?', a: 'No. Each workspace gets 100,000 credits every day and 3 domains with receiving, for good, with no card. With a pack balance, the credits of the day do not add: they come back when the balance is under 100,000.' },
      { q: 'How do I move from another service?', a: 'Add your domain (2 DNS records, or one click on Cloudflare), make an API key, and change the call that sends. The quickstart takes about five minutes.' },
    ],
  },
  pricing: {
    eyebrow: 'Transactional e-mail for your app',
    title: 'No monthly fee. Your credits do not expire while you use them.',
    text: 'We sell credits, not e-mails: they pay for sends, received mail, forwards, webhooks and validations. Move the controls and see the pack for your use.',
    numbers: 'en-US',
    scenarios: 'Scenarios',
    presets: { start: '1 SaaS starting', indie: 'Indie hacker, 6 apps', grow: 'SaaS that grows', valid: 'Validation only' },
    fields: {
      send: { label: 'Sends a month', note: n => `${n} each` },
      receive: { label: 'Received a month', note: (n, more) => `${n} each · to forward, +${more}` },
      validation: { label: 'Validations a month', note: n => `${n} each` },
      domains: { label: 'Domains', note: n => `${n} free, with receiving` },
    },
    estimate: 'Estimate',
    sums: { send: 'Sends', receive: 'Received', validation: 'Validations' },
    month: 'Credits a month',
    setup: 'Setup, one time',
    estimateNote: 'It is an estimate. Spam, a refusal and a drop cost nothing.',
    freeFits: credits => `Free is enough: this use fits the ${credits} credits of each day.`,
    freeDaily: credits => `${credits} credits every day`,
    verdict: (_pack, lasts) => `Lasts ${lasts} at this use. One payment by card, and the credits stay while you use them.`,
    lasts: {
      forever: 'with no end',
      under: 'less than 1 month',
      months: (n, one) => `about ${n} ${one ? 'month' : 'months'}`,
      years: n => `about ${n} years`,
      over: 'more than 10 years',
    },
    packNames: { pack_50m: '50M pack', pack_250m: '250M pack', pack_1b: '1B pack' },
    once: 'one payment',
    credits: n => `${n} credits`,
    sends: n => `up to ${n} sends, or`,
    validations: n => `up to ${n} validations`,
    perMillion: price => `${price} per million credits`,
    packLasts: lasts => `Lasts ${lasts} at this use`,
    packShort: 'Does not pay the setup of this use',
    recommended: 'Recommended',
    buy: pack => `Buy the ${pack}`,
    validity: {
      strong: 'The credits are good for 12 months after your last purchase.',
      rest: 'Each purchase renews the date of the whole balance.',
      card: 'One payment by card, in Brazilian reais. No monthly fee.',
    },
    free: {
      title: 'Free forever',
      text: '100,000 credits every day and 3 domains with receiving. They come back at midnight, and no card is needed.',
      cta: 'Start free',
    },
  },
  cta: {
    eyebrow: 'Free forever',
    title: '100,000 credits. Every day. Free.',
    text: 'That is 100 mails a day, every day, with no trial that ends and no card. Make an account, add your domain, and send your first mail in five minutes.',
    key: 'Start free',
    quickstart: 'Read the quickstart',
  },
  footer: {
    about: 'Transactional e-mail for your app, paid with credits. A Clowk product.',
    product: 'Product',
    docs: 'Docs',
    sdks: 'SDKs',
    links: {
      quickstart: 'Quickstart',
      api: 'API reference',
      webhooks: 'Webhooks',
      domains: 'Domains and DNS',
      ruby: 'Ruby and Rails',
      js: 'Node.js and Bun',
      go: 'Go',
      console: 'Console',
      pricing: 'Pricing',
      terms: 'Terms',
    },
  },
  language: { label: 'Language', other: 'Português', short: 'EN' },
  blog: {
    nav: 'Blog',
    eyebrow: 'The 1billion blog',
    title: 'Blog',
    headline: 'Notes from the people who run the mail servers',
    description: 'Transactional e-mail, deliverability, and how mail works, from the team behind 1billion.',
    read: 'Read the post',
    back: 'All posts',
    by: 'by',
    inbox: {
      all: 'Inbox',
      unread: 'Unread',
      folders: 'Folders',
      folder: { concepts: 'Concepts', sdks: 'SDKs', guides: 'Guides', product: 'Product' },
      posts: n => `${n} ${n === 1 ? 'post' : 'posts'}`,
      allRead: 'All caught up. No unread posts.',
      to: 'To: you',
      search: 'Search posts',
      searchHint: 'Search posts: msa, webhook, go, idempotency…',
      noResults: q => `No post has “${q}”. Try msa, webhook or rails.`,
      move: 'move',
      open: 'open',
      close: 'close',
      copyLink: 'Copy link',
      copied: 'Copied',
      fullScreen: 'Full screen',
      exitFullScreen: 'Exit full screen',
      reply: 'Re:',
      replyText: 'The first 100 mails of each day are free, every day. No card. Log in and send your first mail in a few minutes.',
      start: 'Start sending free',
      toLight: 'Switch to the light theme',
      rss: 'RSS feed of the blog',
      toDark: 'Switch to the dark theme',
    },
  },
  terms: {
    title: 'Terms',
    description: 'The terms for the 1billion website, the service, and the SDKs.',
    questions: 'Questions: open an issue on',
    sections: [
      {
        title: 'The service',
        text: '1billion sends transactional e-mail for the apps of your workspace: login codes, receipts, password resets, alerts, and other mail that a person expects. It also receives mail on your domains and forwards it to a mailbox or to your webhook. The console and the API are at app.1billion.clowk.in and api.1billion.clowk.in.',
      },
      {
        title: 'Credits',
        text: 'Each send, received mail, forward, webhook and validation costs credits, at the prices on the landing page. Each workspace gets 100,000 credits a day for free. A pack is one payment by card, with no subscription. The whole balance of a pack is good for 12 months after your last purchase, and each purchase renews it.',
      },
      {
        title: 'Acceptable use',
        text: 'Send only mail that the recipient asked for or expects. No spam, no bought or rented lists, no phishing, no malware, and no forward of mail that you do not have the right to get. The IP addresses are shared, so the sends of a workspace pause when its reputation falls, or when we get a report of abuse, and a person reviews it. A workspace that breaks these rules is closed.',
      },
      {
        title: 'Your data',
        text: 'You own the mail you send and the addresses of your recipients. We keep each message for 30 days, so you can see what happened to it, and then we delete it. API keys are stored as a hash, and DKIM private keys are stored encrypted.',
      },
      {
        title: 'The SDKs',
        text: 'The Ruby, Go, and JavaScript SDKs are open source under the MIT License. The license file in each repository is the full and only license of that code.',
      },
      {
        title: 'This website',
        text: 'This website has the landing page and the documentation. It sets one cookie only when you pick a language, to keep your choice. It does not collect personal data. The search in the docs runs in your browser.',
      },
      {
        title: 'Names and marks',
        text: '1billion and Clowk are names of Clowk products. Do not use them in a way that suggests that Clowk made or approves a product that it did not make.',
      },
      { title: 'Changes', text: 'These terms can change. The current version is always on this page.' },
    ],
  },
};

const pt: Copy = {
  meta: {
    title: '1billion: e-mail transacional para o seu app, sem mensalidade',
    description:
      'E-mail transacional para o seu app. Envie códigos de login e recibos com uma chamada de API, receba e encaminhe e-mails, e pague com créditos. Grátis: 100 por dia.',
  },
  nav: {
    docs: 'Docs',
    api: 'API',
    sdks: 'SDKs',
    pricing: 'Preços',
    signIn: 'Entrar',
    home: 'Início do 1billion',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
  },
  pays: {
    eyebrow: 'Um saldo para tudo',
    title: 'O que os créditos pagam',
    text: 'Um saldo só paga tudo o que o seu app faz com e-mail. Use para uma coisa só, ou para todas.',
    items: [
      { title: 'Enviar', text: 'Códigos de login, recibos e links de senha, com uma chamada de API. Você paga por destinatário que nós aceitamos.', cost: '1.000 créditos por destinatário' },
      { title: 'Receber e encaminhar', text: 'Aponte o MX de um domínio para nós, e crie uma rota para cada endereço ou um catch-all. O e-mail vai para uma caixa ou para o seu webhook.', cost: '1.000 por e-mail recebido · +1.000 para encaminhar' },
      { title: 'Validar endereços', text: 'A sintaxe, um domínio que recebe e-mail, caixa descartável, endereço de função, erro de digitação. Pela API ou no console.', cost: '100 créditos por validação' },
      { title: 'Webhooks assinados', text: 'O seu app sabe quando um e-mail foi entregue, voltou ou recebeu uma reclamação. Tentativa que falha não custa.', cost: '100 créditos por evento' },
      { title: 'Domínios', text: 'Cada domínio assina com a sua própria chave DKIM. 2 registros no DNS, ou um clique na Cloudflare.', cost: '3 grátis, com recebimento · depois 1.000.000 uma vez' },
    ],
    free: 'As checagens de cada envio, a lista de supressão, os apps e as chaves de API não custam nada. Spam e e-mail recusado também não.',
  },
  control: {
    eyebrow: 'O console',
    // A non-breaking hyphen (U+2011): the line never breaks inside e-mails.
    title: 'Você no controle dos seus e‑mails',
    text: 'O que saiu e o que entrou, por domínio, numa tela só. Cada e-mail tem o seu status, de aceito a entregue, e você vê a reputação e os créditos antes de virarem problema.',
    cta: 'Comece grátis',
    alt: 'A visão geral do console do 1billion: e-mails enviados e entregues por dia, e-mails recebidos e encaminhados, e cada domínio com o status de envio e de recebimento.',
  },
  why: {
    reliable: {
      eyebrow: 'Chega',
      title: 'O e-mail que seu usuário espera.',
      accent: 'Na caixa de entrada.',
      text: 'E-mail transacional precisa chegar, rápido, e você precisa saber quando não chegou.',
      cards: [
        { title: 'Endereço ruim não custa nada', text: 'Antes de aceitar um e-mail, a API checa cada destinatário de graça. O primeiro que falha recebe 422 com o motivo, e nada é enviado nem cobrado.' },
        { title: 'Uma mensagem para cada destinatário', text: 'Cada uma tem o seu status, as suas tentativas e a última resposta do servidor remoto, no console, com uma chamada, ou por um webhook assinado.' },
        { title: 'Um job repetido nunca envia duas vezes', text: 'A mesma Idempotency-Key em 30 dias devolve a primeira resposta. Os SDKs só tentam de novo num 503 ou num erro de rede.' },
      ],
    },
    checks: [
      { left: 'jane@gmail.com', right: 'entregável · 0.9' },
      { left: 'jane@gmial.com', right: 'arriscado · quis dizer gmail.com?' },
      { left: 'contato@acme.com', right: '422 · endereço de função' },
      { left: 'x@mailinator.com', right: '422 · caixa descartável' },
    ],
    journey: [
      { status: 'accepted', text: 'a API responde 202 na hora' },
      { status: 'queued', text: 'a prioridade alta vai primeiro' },
      { status: 'sending', text: 'assinado com DKIM, enviado por SMTP' },
      { status: 'sent', text: 'o servidor remoto aceitou · webhook delivered' },
    ],
    retries: [
      { left: 'POST /send  key=login-482913', right: '202 · aceito' },
      { left: 'timeout, de novo  mesma chave', right: '200 · a primeira resposta' },
      { left: '503  serviço ocupado', right: 'repetido, 3 tentativas ao todo' },
      { left: '422  destinatário ruim', right: 'não é repetido' },
    ],
  },
  send: {
    eyebrow: 'Troque em minutos',
    title: 'Uma chamada para enviar',
    text: 'A API é HTTP e JSON simples. Adicione o seu domínio, crie uma chave, e troque a chamada de envio: o mesmo código de login, em Rails, Node.js, Go ou cURL.',
    link: 'Ver os SDKs',
    response: 'Resposta',
  },
  runtimes: {
    title: 'Roda onde o seu código roda',
    items: [
      { name: 'Ruby e Rails', how: 'gem 1billion' },
      { name: 'Node.js, Next.js, Bun', how: '@clowk/1billion' },
      { name: 'Go', how: '1billion-go' },
      { name: 'AWS Lambda', how: 'Node.js 22+ ou Go' },
      { name: 'Qualquer linguagem', how: 'HTTP + JSON' },
      { name: 'De um front-end', how: 'por uma função' },
    ],
  },
  faq: {
    eyebrow: 'Perguntas',
    title: 'Antes de comprar',
    items: [
      { q: 'O que um crédito paga?', a: 'Tudo: 1.000 créditos por destinatário de um envio, 1.000 por e-mail recebido que uma rota encaminha ou entrega ao seu webhook (e mais 1.000 para encaminhar), 100 por validação, 100 por evento de webhook que o seu app responde. Endereço ruim que uma checagem barra, spam e e-mail recusado não custam nada.' },
      { q: 'Os créditos vencem?', a: 'Eles valem 12 meses depois da sua última compra, e cada compra renova o prazo de todo o saldo. Então eles não vencem enquanto você compra pelo menos uma vez por ano. Avisamos por e-mail 30 dias antes da data.' },
      { q: 'O que acontece quando os créditos acabam?', a: 'A API responde 429 e nada é enviado. Os créditos grátis do dia voltam à meia-noite, e você pode comprar um pacote a qualquer hora: os créditos entram logo depois do pagamento.' },
      { q: 'Tem mensalidade ou contrato?', a: 'Não. Um pacote é um pagamento único no cartão, em reais. Você compra o próximo quando quiser.' },
      { q: 'Posso usar os créditos só para validar endereços?', a: 'Pode. Uma validação custa 100 créditos, então o menor pacote paga 500.000 validações.' },
      { q: 'O plano grátis acaba?', a: 'Não. Cada workspace tem 100.000 créditos todo dia e 3 domínios com recebimento, para sempre, sem cartão. Com saldo de pacote, os créditos do dia não somam: eles voltam quando o saldo fica abaixo de 100.000.' },
      { q: 'Como eu migro de outro serviço?', a: 'Adicione o seu domínio (2 registros no DNS, ou um clique na Cloudflare), crie uma chave de API, e troque a chamada de envio. O guia rápido leva uns cinco minutos.' },
    ],
  },
  pricing: {
    eyebrow: 'E-mail transacional para o seu app',
    title: 'Sem mensalidade. Seus créditos não vencem enquanto você usa.',
    text: 'Vendemos créditos, não e-mails: eles pagam envio, recebimento, encaminhamento, webhook e validação. Mexa nos controles e veja o pacote do seu uso.',
    numbers: 'pt-BR',
    scenarios: 'Cenários',
    presets: { start: '1 SaaS começando', indie: 'Indie hacker, 6 apps', grow: 'SaaS em crescimento', valid: 'Só validação' },
    fields: {
      send: { label: 'Envios por mês', note: n => `${n} cada` },
      receive: { label: 'Recebidos por mês', note: (n, more) => `${n} cada · encaminhar, +${more}` },
      validation: { label: 'Validações por mês', note: n => `${n} cada` },
      domains: { label: 'Domínios', note: n => `${n} grátis, com recebimento` },
    },
    estimate: 'Estimativa',
    sums: { send: 'Envios', receive: 'Recebidos', validation: 'Validações' },
    month: 'Créditos por mês',
    setup: 'Configuração, uma vez',
    estimateNote: 'É uma estimativa. Spam, recusa e descarte não custam.',
    freeFits: credits => `O Free basta: este uso cabe nos ${credits} créditos do dia.`,
    freeDaily: credits => `${credits} créditos todo dia`,
    verdict: (_pack, lasts) => `Dura ${lasts} neste uso. Um pagamento no cartão, e os créditos ficam enquanto você usa.`,
    lasts: {
      forever: 'sem fim',
      under: 'menos de 1 mês',
      months: (n, one) => `cerca de ${n} ${one ? 'mês' : 'meses'}`,
      years: n => `cerca de ${n} anos`,
      over: 'mais de 10 anos',
    },
    packNames: {},
    once: 'pagamento único',
    credits: n => `${n} créditos`,
    sends: n => `até ${n} envios, ou`,
    validations: n => `até ${n} validações`,
    perMillion: price => `${price} por milhão de créditos`,
    packLasts: lasts => `Dura ${lasts} neste uso`,
    packShort: 'Não paga a configuração deste uso',
    recommended: 'Indicado',
    buy: pack => `Comprar ${pack}`,
    validity: {
      strong: 'Os créditos valem 12 meses depois da sua última compra.',
      rest: 'Cada compra renova o prazo de todo o saldo.',
      card: 'Pagamento único no cartão. Sem mensalidade.',
    },
    free: {
      title: 'Grátis para sempre',
      text: '100.000 créditos todo dia e 3 domínios com recebimento. Eles voltam à meia-noite, e não precisa de cartão.',
      cta: 'Comece grátis',
    },
  },
  cta: {
    eyebrow: 'Grátis para sempre',
    title: '100 mil créditos. Todo dia. Grátis.',
    text: 'São 100 e-mails por dia, todo dia, sem um teste que acaba e sem cartão. Crie uma conta, adicione o seu domínio, e envie o primeiro e-mail em cinco minutos.',
    key: 'Comece grátis',
    quickstart: 'Ver o guia rápido',
  },
  footer: {
    about: 'E-mail transacional para o seu app, pago com créditos. Um produto Clowk.',
    product: 'Produto',
    docs: 'Docs',
    sdks: 'SDKs',
    links: {
      quickstart: 'Guia rápido',
      api: 'Referência da API',
      webhooks: 'Webhooks',
      domains: 'Domínios e DNS',
      ruby: 'Ruby e Rails',
      js: 'Node.js e Bun',
      go: 'Go',
      console: 'Console',
      pricing: 'Preços',
      terms: 'Termos',
    },
  },
  language: { label: 'Idioma', other: 'English', short: 'PT' },
  blog: {
    nav: 'Blog',
    eyebrow: 'O blog do 1billion',
    title: 'Blog',
    // A non-breaking hyphen (U+2011): the line never breaks inside e-mail.
    headline: 'Notas de quem roda os servidores de e‑mail',
    description: 'E-mail transacional, entregabilidade, e como o e-mail funciona, pelo time do 1billion.',
    read: 'Ler o post',
    back: 'Todos os posts',
    by: 'por',
    inbox: {
      all: 'Caixa de entrada',
      unread: 'Não lidos',
      folders: 'Pastas',
      folder: { concepts: 'Conceitos', sdks: 'SDKs', guides: 'Guias', product: 'Produto' },
      posts: n => `${n} ${n === 1 ? 'post' : 'posts'}`,
      allRead: 'Tudo lido. Nenhum post novo.',
      to: 'Para: você',
      search: 'Buscar posts',
      searchHint: 'Buscar posts: msa, webhook, go, idempotência…',
      noResults: q => `Nenhum post tem “${q}”. Tente msa, webhook ou rails.`,
      move: 'mover',
      open: 'abrir',
      close: 'fechar',
      copyLink: 'Copiar link',
      copied: 'Copiado',
      fullScreen: 'Tela cheia',
      exitFullScreen: 'Sair da tela cheia',
      reply: 'Re:',
      replyText: 'Os primeiros 100 e-mails de cada dia são grátis, todo dia. Sem cartão. Entre e envie o seu primeiro e-mail em poucos minutos.',
      start: 'Comece a enviar grátis',
      toLight: 'Mudar para o tema claro',
      rss: 'Feed RSS do blog',
      toDark: 'Mudar para o tema escuro',
    },
  },
  terms: {
    title: 'Termos',
    description: 'Os termos do site do 1billion, do serviço e dos SDKs.',
    questions: 'Dúvidas: abra uma issue no',
    sections: [
      {
        title: 'O serviço',
        text: 'O 1billion envia e-mail transacional para os apps do seu workspace: códigos de login, recibos, redefinição de senha, alertas e outros e-mails que a pessoa espera. Ele também recebe e-mail nos seus domínios e encaminha para uma caixa ou para o seu webhook. O console e a API ficam em app.1billion.clowk.in e api.1billion.clowk.in.',
      },
      {
        title: 'Créditos',
        text: 'Cada envio, e-mail recebido, encaminhamento, webhook e validação custa créditos, pelos preços da landing page. Cada workspace ganha 100.000 créditos por dia, de graça. Um pacote é um pagamento único no cartão, sem assinatura. Todo o saldo de um pacote vale 12 meses depois da sua última compra, e cada compra renova esse prazo.',
      },
      {
        title: 'Uso aceitável',
        text: 'Envie só e-mails que o destinatário pediu ou espera. Sem spam, sem listas compradas ou alugadas, sem phishing, sem malware, e sem encaminhar e-mail que você não tem direito de receber. Os IPs são compartilhados, então os envios de um workspace pausam quando a reputação dele cai ou quando recebemos uma denúncia de abuso, e uma pessoa revisa o caso. Um workspace que quebra essas regras é fechado.',
      },
      {
        title: 'Seus dados',
        text: 'Você é dono dos e-mails que envia e dos endereços dos seus destinatários. Guardamos cada mensagem por 30 dias, para você ver o que aconteceu com ela, e depois apagamos. As chaves de API são guardadas como hash, e as chaves privadas DKIM são guardadas criptografadas.',
      },
      {
        title: 'Os SDKs',
        text: 'Os SDKs de Ruby, Go e JavaScript são open source sob a licença MIT. O arquivo de licença de cada repositório é a licença completa e única daquele código.',
      },
      {
        title: 'Este site',
        text: 'Este site tem a landing page e a documentação. Ele grava um cookie só quando você escolhe um idioma, para lembrar a escolha. Ele não coleta dados pessoais. A busca dos docs roda no seu navegador.',
      },
      {
        title: 'Nomes e marcas',
        text: '1billion e Clowk são nomes de produtos da Clowk. Não use esses nomes de um jeito que sugira que a Clowk fez ou aprova um produto que ela não fez.',
      },
      { title: 'Mudanças', text: 'Estes termos podem mudar. A versão atual está sempre nesta página.' },
    ],
  },
};

export const copy: Record<Locale, Copy> = { en, 'pt-br': pt };
