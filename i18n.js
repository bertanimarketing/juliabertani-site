/* EN / PT switch for every page. The site is written in English; this file swaps visible text for Portuguese.
   The choice is remembered on this device, and switching reloads the page so the animations rebuild with the new text. */
(function () {
  var PT = {
    // Shared: header, footer, buttons
    'Work': 'Trabalhos', 'About': 'Sobre', 'Art': 'Arte', 'Services': 'Serviços', 'Contact': 'Contato',
    'Let’s talk →': 'Vamos conversar →', '← All work': '← Todos os trabalhos', 'View case →': 'Ver caso →',
    'View': 'Ver', 'Client': 'Cliente', 'My role': 'Meu papel', 'Status': 'Status', 'Event': 'Evento', 'Dates': 'Datas',
    'Email': 'E-mail', 'Follow': 'Siga', 'Pages': 'Páginas', 'Based in': 'Moro em', 'From': 'De', 'Languages': 'Idiomas',

    // Home
    'Portfolio — 2026': 'Portfólio — 2026',
    'Marketing · Campaigns · Content': 'Marketing · Campanhas · Conteúdo',
    'Latest case': 'Último caso', 'Latest project': 'Último projeto', 'Click to see it': 'Clique para ver', 'SIL 2026, Lisbon': 'SIL 2026, Lisboa',
    'Move to reveal': 'Mova para revelar',
    '(Message from Julia)': '(Mensagem da Julia)',
    'At 21 I moved to Dubai, with a bachelor’s degree in Advertising and a technical diploma in Marketing, and started over from zero: a new country, a new language and a whole adult life to build.':
      'Aos 21 me mudei para Dubai, formada em Publicidade e com técnico em Marketing, e recomecei do zero: um novo país, uma nova língua e uma vida adulta inteira para construir.',
    'Today I create campaigns, content and events in Dubai and Brazil. I’m a brand enthusiast with a soft spot for fashion, and I’ve loved to create for as long as I can remember. BERTANI is my next challenge.':
      'Hoje crio campanhas, conteúdo e eventos em Dubai e no Brasil. Sou apaixonada por marcas, com um carinho especial pela moda, e amo criar desde que me conheço por gente. BERTANI é o meu próximo desafio.',
    'Brazil': 'Brasil',
    '(What I bring)': '(O que eu trago)',
    'A new': 'Uma nova', 'lens': 'lente',
    'Change happens every second. I swap the lens I see the world through often, and I don’t just accept what I see: I watch every detail, every movement, every campaign. That’s how I live, and how I work.':
      'A mudança acontece a cada segundo. Troco com frequência a lente com que vejo o mundo, e não só aceito o que vejo: observo cada detalhe, cada movimento, cada campanha. É assim que vivo, e é assim que trabalho.',
    'Brands': 'Marcas', 'fashion': 'moda',
    'I’m a brand enthusiast. I follow how brands move, speak and dress, fashion houses most of all, and I bring that eye for detail to every client.':
      'Sou apaixonada por marcas. Acompanho como elas se movem, falam e se vestem, principalmente as casas de moda, e levo esse olhar para o detalhe a cada cliente.',
    'Made by': 'Feito à', 'hand': 'mão',
    'Drawing, painting, building ideas from a blank page. Creating has always been my way of thinking, long before it became my job.':
      'Desenhar, pintar, construir ideias a partir de uma página em branco. Criar sempre foi o meu jeito de pensar, muito antes de virar profissão.',
    'Moments': 'Momentos', 'milestones': 'marcos', 'Scroll →': 'Role →',
    'Lisbon · 2026': 'Lisboa · 2026', 'Real estate fair stand': 'Stand em feira imobiliária', 'Brand portrait': 'Retrato de marca', 'TV campaign': 'Campanha para TV', 'Portrait': 'Retrato',
    'Brazilian creativity, Dubai ambition.': 'Criatividade brasileira, ambição de Dubai.',
    'In fashion, every detail is a decision. I bring that eye to every brand.': 'Na moda, cada detalhe é uma decisão. Levo esse olhar para cada marca.',
    'On brands': 'Sobre marcas',
    '[Campaign photo]': '[Foto de campanha]', '[Place · Year]': '[Local · Ano]', '[Project]': '[Projeto]',
    '[Event photo]': '[Foto de evento]', '[Content shoot photo]': '[Foto de gravação]',
    'Campaigns, events and content for brands in Dubai, from the first strategy deck to the stand on show day.':
      'Campanhas, eventos e conteúdo para marcas em Dubai, da primeira apresentação de estratégia ao estande no dia do evento.',
    'See the work →': 'Ver os trabalhos →', 'Client work': 'Trabalho para clientes',
    'BERTANI is my own brand: fashion, art and life in Dubai, plus the ideas that don’t fit a brief yet.':
      'BERTANI é a minha marca: moda, arte e vida em Dubai, e as ideias que ainda não cabem num briefing.',
    'Follow @bertaniju →': 'Siga @bertaniju →', 'Personal brand': 'Marca pessoal',
    'Behind the': 'Os', 'scenes': 'bastidores', 'Tap to watch': 'Toque para assistir',
    'Selected': 'Trabalhos', 'work': 'selecionados',
    'Event · Stand': 'Evento · Estande',
    'Teach, impress or': 'Ensinar, impressionar ou', 'connect.': 'aproximar.',
    'Fight coach · Dubai': 'Treinador de luta · Dubai', 'Instagram · Content': 'Instagram · Conteúdo',
    '(Off the page)': '(Fora da página)', 'Sketch': 'Caderno de', 'book': 'desenhos',
    'I’ve drawn and painted for as long as I can remember. A few pages from the sketchbook.': 'Desenho e pinto desde que me conheço por gente. Algumas páginas do caderno.',
    'Drag them around.': 'Arraste para mexer.',
    '[Sketch]': '[Esboço]', '[Title · Year]': '[Título · Ano]', '[Painting]': '[Pintura]', '[Fashion sketch]': '[Croqui de moda]', '[Study]': '[Estudo]',
    'Photos': 'Fotos', '(Snapshots)': '(Registros)', 'Photo': 'Álbum de', 'album': 'fotos',
    'Moments from my life in Dubai and beyond.': 'Momentos da minha vida em Dubai e por aí.', '[Photo]': '[Foto]',
    'Campaigns': 'Campanhas', 'Video': 'Vídeo', 'Events': 'Eventos', 'Brand': 'Marca',
    'Always starting something': 'Sempre começando algo', 'new.': 'novo.',

    // SIL
    '(Laren — Event)': '(Laren — Evento)',
    'Taking Dubai to Lisbon: Laren International Real Estate at Portugal’s biggest real estate fair.':
      'Levando Dubai a Lisboa: a Laren International Real Estate na maior feira imobiliária de Portugal.',
    'SIL — Salão Imobiliário de Portugal, FIL Lisbon': 'SIL — Salão Imobiliário de Portugal, FIL Lisboa',
    '23–25 April 2026': '23 a 25 de abril de 2026', '23–25 April': '23 a 25 de abril',
    'Event marketing and communication, end to end': 'Marketing e comunicação do evento, de ponta a ponta',
    'Planned': 'Planejado', 'Built': 'Montado',
    '(What I did)': '(O que eu fiz)',
    'From the question': 'Da pergunta', '“should we go?”': '“devemos ir?”', 'to the last conversation on the stand.': 'à última conversa no estande.',
    'Event research': 'Pesquisa do evento', 'Pre-production': 'Pré-produção', 'Campaign planning': 'Planejamento de campanhas',
    'Paid ads in Portugal': 'Anúncios pagos em Portugal', 'Content & invitation videos': 'Conteúdo e vídeos-convite',
    'Fair newspaper ad': 'Anúncio no jornal da feira', 'Stand planning & artwork': 'Planejamento e artes do estande', 'Talk presentation': 'Apresentação da palestra',
    'The': 'O', 'why': 'porquê', 'stand': 'estande',
    'Before anything was designed, I researched the event and built the case for being there: who visits SIL, why Portuguese and Brazilian investors are looking at Dubai, and what Laren had to gain from meeting them face to face.':
      'Antes de qualquer arte, pesquisei o evento e montei a justificativa para estar lá: quem visita o SIL, por que investidores portugueses e brasileiros estão olhando para Dubai e o que a Laren ganharia ao encontrá-los pessoalmente.',
    'Research': 'Pesquisa',
    'A month': 'Um mês', 'before': 'antes',
    'We started talking about the trip to Portugal on social media a month ahead, with videos inviting people to visit us. At the same time I planned campaigns running in Portugal, each one with a clear next step: book a meeting with the team at the fair.':
      'Começamos a falar da ida a Portugal nas redes sociais um mês antes, com vídeos convidando as pessoas a nos visitar. Ao mesmo tempo, planejei campanhas rodando em Portugal, cada uma com um próximo passo claro: agendar uma reunião com a equipe na feira.',
    'And to be seen by everyone walking in, I placed Laren in the fair’s own newspaper.': 'E para sermos vistos por todos que chegavam, coloquei a Laren no jornal da própria feira.',
    'Pre-event': 'Pré-evento',
    'Outside, stop them. Inside, give them reasons. The outer walls carry one hook each, big enough to read from the aisle. Inside, short points on why Dubai and why Laren. A banner hanging over the stand brings people in from across the hall, and every wall ends in a QR code.':
      'Por fora, fazer parar. Por dentro, dar motivos. Cada parede externa tem um único gancho, grande o bastante para ler do corredor. Por dentro, pontos curtos sobre por que Dubai e por que a Laren. Um banner suspenso sobre o estande atrai as pessoas do outro lado do pavilhão, e toda parede termina num QR code.',
    'Outside': 'Externo', 'Counter': 'Balcão', 'Why Dubai': 'Por que Dubai', 'Why Laren': 'Por que a Laren',
    'On the': 'No', 'day': 'dia',
    'Three days with the stand full from open to close, and a talk by Laren at the fair, with the presentation I built for it.':
      'Três dias com o estande cheio do início ao fim, e uma palestra da Laren na feira, com a apresentação que eu criei.',
    'The talk': 'A palestra', 'The team': 'A equipe',
    'Instagram · Reel': 'Instagram · Reel', 'Watch on Instagram': 'Assistir no Instagram', 'Open →': 'Abrir →',
    'Instagram · Post': 'Instagram · Post', 'See on Instagram': 'Ver no Instagram',
    '(In numbers)': '(Em números)',
    'A stand that was': 'Um estande', 'full': 'cheio', 'from open to close': 'do início ao fim',
    'Visitors at SIL 2026': 'Visitantes no SIL 2026',
    'Hours of attendance, a team of up to 8 over 3 days': 'Horas de atendimento, com equipe de até 8 pessoas em 3 dias',
    'Conversations with visitors*': 'Conversas com visitantes*', 'People reached at the stand*': 'Pessoas atendidas no estande*',
    '*Estimates. 189 staff hours × 3–4 conversations an hour, with the team busy around 80% of the time; most visitors came in pairs. Fair attendance from the':
      '*Estimativas. 189 horas de atendimento × 3 a 4 conversas por hora, com a equipe ocupada cerca de 80% do tempo; a maioria dos visitantes veio em dupla. Público da feira segundo o',
    'FIL press release': 'comunicado da FIL',
    'Have an event': 'Tem um evento', 'coming up?': 'chegando?',
    'Work created for Laren International Real Estate.': 'Trabalho criado para a Laren International Real Estate.',

    // Laerccio
    '(Case · Content)': '(Caso · Conteúdo)',
    'Taking a fight coach’s Instagram beyond the Brazilian bubble, in Dubai.': 'Levando o Instagram de um treinador de luta para além da bolha brasileira, em Dubai.',
    'Laerccio D’lima, personal trainer and fight coach, Dubai': 'Laerccio D’lima, personal trainer e treinador de luta, Dubai',
    'Content planning, capturing and editing': 'Planejamento, captação e edição de conteúdo',
    'Ongoing, 2026': 'Em andamento, 2026',
    '(The idea)': '(A ideia)', 'Every video has to': 'Cada vídeo precisa', 'teach': 'ensinar', 'impress': 'impressionar', 'or': 'ou',
    'Teach → reach': 'Ensinar → alcance', 'Impress → shares': 'Impressionar → compartilhamentos', 'Connect → new clients': 'Aproximar → novos alunos',
    '(The challenge)': '(O desafio)',
    'A coach who built his career in the UAE, with an audience still': 'Um treinador que construiu a carreira nos Emirados, com um público ainda', 'back in Brazil.': 'no Brasil.',
    'More interaction': 'Mais interação', 'More reach in Dubai': 'Mais alcance em Dubai', 'More clients': 'Mais alunos',
    'Five lines of': 'Cinco linhas de', 'content': 'conteúdo',
    'After auditing the profile and the trends in the niche, I built the strategy around five content lines.': 'Depois de analisar o perfil e as tendências do nicho, montei a estratégia em torno de cinco linhas de conteúdo.',
    'Planning': 'Planejamento', 'Quick technique': 'Técnica rápida', 'Reach': 'Alcance', 'Training that impresses': 'Treino que impressiona',
    'Clients and results': 'Alunos e resultados', 'New clients': 'Novos alunos', 'Behind the scenes in Dubai': 'Bastidores em Dubai',
    'Connection': 'Conexão', 'Interaction': 'Interação', 'Engagement': 'Engajamento',
    'I film, edit and deliver.': 'Eu gravo, edito e entrego.', 'He posts.': 'Ele publica.',
    'He keeps training and teaching as usual. I follow the routine and turn the day into content.': 'Ele treina e dá aula normalmente. Eu acompanho a rotina e transformo o dia em conteúdo.',
    'Production': 'Produção',
    'Scripts and a monthly calendar, approved before filming.': 'Roteiros e calendário do mês, aprovados antes de gravar.',
    'Shoot days': 'Diárias de gravação', 'I go to the gym and capture the month’s content in a few hours.': 'Vou até a academia e capto o conteúdo do mês em poucas horas.',
    'Editing': 'Edição', 'Cuts, on-screen text in English and Portuguese, cover and sound for every video.': 'Cortes, texto na tela em inglês e português, capa e trilha de cada vídeo.',
    'Ready to post': 'Pronto para postar', 'Video, caption, hashtags and the best day and time for each post.': 'Vídeo, legenda, hashtags e o melhor dia e horário de cada post.',
    '(What we measure)': '(O que medimos)',
    'Reach, interaction, and the one that matters:': 'Alcance, interação e o que mais importa:', 'new clients.': 'novos alunos.',
    'Views and accounts reached outside Brazil': 'Visualizações e contas alcançadas fora do Brasil',
    'Saves, shares, comments and replies': 'Salvamentos, compartilhamentos, comentários e respostas',
    'Growth': 'Crescimento', 'New followers each month': 'Novos seguidores por mês', 'Clients': 'Alunos',
    'Messages and bookings from Instagram': 'Mensagens e agendamentos vindos do Instagram',
    'Follow the work live on': 'Acompanhe o trabalho ao vivo em',
    'Need content that': 'Precisa de conteúdo que', 'works?': 'funcione?',
    'Content created for Laerccio D’lima.': 'Conteúdo criado para Laerccio D’lima.',

    // Video editing
    '(Case · Video editing)': '(Caso · Edição de vídeo)',
    'Reels I edited, exactly as my clients posted them.': 'Reels que eu editei, do jeito que meus clientes publicaram.',
    'Editing, from raw footage to ready to post': 'Edição, do material bruto ao pronto para postar',
    'Format': 'Formato', 'Instagram Reels, vertical 9:16': 'Reels do Instagram, vertical 9:16',
    'Made for': 'Para quem', 'Brands and creators in Dubai and Brazil': 'Marcas e criadores em Dubai e no Brasil',
    '(On every video)': '(Em cada vídeo)',
    'The first second decides if people': 'O primeiro segundo decide se as pessoas', 'stay.': 'ficam.',
    'I edit for that second, and for every one after it.': 'Eu edito para esse segundo, e para cada um depois dele.',
    'Hook in the first second': 'Gancho no primeiro segundo', 'Rhythm and cuts': 'Ritmo e cortes', 'On-screen text': 'Texto na tela',
    'Sound and music': 'Som e trilha', 'Colour': 'Cor',
    'Edited': 'Editados', 'by me': 'por mim', 'All': 'Todos', 'Reel': 'Reel', 'Ad': 'Anúncio',
    'Watch on Instagram →': 'Ver no Instagram →', 'Watch the video': 'Assista ao vídeo', 'Video coming soon': 'Vídeo em breve', 'Client name': 'Nome do cliente',
    'Need videos that': 'Precisa de vídeos que', 'hold attention?': 'prendam a atenção?',
    'Videos edited by me, published by each client.': 'Vídeos editados por mim, publicados por cada cliente.',
    'Instagram · Editing': 'Instagram · Edição', 'Reels for brands and creators': 'Reels para marcas e criadores', 'Video editing': 'Edição de vídeo',

    // Contact
    '(Contact)': '(Contato)', 'Let’s': 'Vamos', 'talk.': 'conversar.',
    'A campaign, an event, a story that needs to be told well. Tell me what you have in mind.': 'Uma campanha, um evento, uma história que precisa ser bem contada. Me conta o que você tem em mente.',
    'Dubai, UAE · GMT+4': 'Dubai, EAU · GMT+4', 'Location': 'Localização', 'What’s it about?': 'Sobre o que é?', 'Campaign': 'Campanha',
    'Content & video': 'Conteúdo e vídeo', 'Other': 'Outro', 'Name': 'Nome', 'Company': 'Empresa', 'Message': 'Mensagem',
    'Send message →': 'Enviar mensagem →', 'Leave this empty': 'Deixe em branco',


    'Thank you! Your message was sent. I’ll reply soon.': 'Obrigada! Sua mensagem foi enviada. Respondo em breve.',
    'Something went wrong. Please email me at hi@juliabertani.com.': 'Algo deu errado. Me escreva em hi@juliabertani.com.',
    'Preview only: this form starts sending messages once the site is live on juliabertani.com.': 'Só prévia: este formulário começa a enviar mensagens quando o site estiver no ar em juliabertani.com.',

    // TV Record Europa
    'Three 30-second TV spots': 'Três comerciais de TV de 30 segundos',
    '3 spots': '3 comerciais',
    '4 airings a day': '4 inserções por dia',
    'Short, clear and impossible to forget.': 'Curto, claro e impossível de esquecer.',
    'A person the viewer can trust, not an anonymous company.': 'Uma pessoa em quem o espectador confia, não uma empresa anônima.',
    'Start with what the viewer already feels.': 'Começar pelo que o espectador já sente.',
    'Clear benefits': 'Benefícios claros',
    'Benefits presented simply, so they stay in mind.': 'Benefícios apresentados de forma simples, para ficarem na memória.',
    'A direct call to action, at the right moment.': 'Uma chamada para ação direta, no momento certo.',
    'Airings a day': 'Inserções por dia',
    'Three spots,': 'Três comerciais,',
    'one message': 'uma mensagem',
    'Each spot speaks to a different investor, at the time they are watching.': 'Cada comercial fala com um investidor diferente, no horário em que ele está assistindo.',
    'On set, Lisbon, April 2026.': 'No set, Lisboa, abril de 2026.',
    '(Laren — TV campaign)': '(Laren — Campanha de TV)',
    'A TV campaign that brought Dubai into the living rooms of Portuguese speakers across Europe.': 'Uma campanha de TV que levou Dubai para a sala de quem fala português em toda a Europa.',
    'Channel': 'Canal',
    'Campaign direction, from strategy and scripts to the studio': 'Direção da campanha, da estratégia e dos roteiros ao estúdio',
    'Two 30-second TV spots': 'Dois comerciais de TV de 30 segundos',
    'Shot': 'Gravação',
    'Lisbon, April 2026': 'Lisboa, abril de 2026',
    'Thirty seconds to make Europe': 'Trinta segundos para a Europa',
    'look at Dubai.': 'olhar para Dubai.',
    '2 spots': '2 comerciais',
    '30 seconds each': '30 segundos cada',
    '2 airings a day': '2 inserções por dia',
    '(The audience)': '(O público)',
    'Portuguese speakers all over Europe,': 'Quem fala português em toda a Europa,',
    'ready for their next investment.': 'pronto para o próximo investimento.',
    'Portuguese residents': 'Portugueses residentes',
    'Emigrants in France, Switzerland, Germany and the UK': 'Emigrantes na França, Suíça, Alemanha e Reino Unido',
    'Brazilians in Europe': 'Brasileiros na Europa',
    'Four rules for': 'Quatro regras para',
    '30 seconds': '30 segundos',
    'Short, clear and impossible to forget. Every second of both spots follows the same four rules.': 'Curto, claro e impossível de esquecer. Cada segundo dos dois comerciais segue as mesmas quatro regras.',
    'Strategy': 'Estratégia',
    'A real face': 'Um rosto real',
    'Sara Cristina, Laren’s manager, named on screen. A person, not an anonymous company.': 'Sara Cristina, gerente da Laren, identificada na tela. Uma pessoa, não uma empresa anônima.',
    'Hook first': 'Gancho primeiro',
    'Each spot opens with something the viewer already feels, then shows the answer.': 'Cada comercial abre com algo que o espectador já sente e depois mostra a resposta.',
    'Three benefits': 'Três benefícios',
    'Never more than three, so every one sticks.': 'Nunca mais de três, para que cada um fique na memória.',
    'Act now': 'Ação imediata',
    'A QR code to WhatsApp and the website on screen, right when interest peaks.': 'QR code para o WhatsApp e o site na tela, no momento de maior interesse.',
    'Two spots,': 'Dois comerciais,',
    'two investors': 'dois investidores',
    'One script for each profile, each placed in the time slot where that viewer is watching.': 'Um roteiro para cada perfil, cada um no horário em que esse espectador está assistindo.',
    'Scripts': 'Roteiros',
    '“The market has changed”': '“O mercado mudou”',
    'Safe-haven investor, 35 to 60': 'Investidor conservador, de 35 a 60 anos',
    'Daytime': 'Diurno',
    '“Your strategic partner”': '“O seu parceiro estratégico”',
    'Higher-income investor, 40 to 65': 'Investidor de maior poder aquisitivo, de 40 a 65 anos',
    'Prime time': 'Horário nobre',
    '(On set)': '(No set)',
    'From the script': 'Do roteiro',
    'to the studio.': 'ao estúdio.',
    '(The channel)': '(O canal)',
    'The Portuguese-language channel with the': 'O canal em língua portuguesa com a',
    'widest reach in Europe.': 'maior expressão na Europa.',
    'Viewers in Portugal alone in 2024': 'Telespectadores só em Portugal em 2024',
    'Average viewers per minute on Fala Portugal': 'Média de telespectadores por minuto no Fala Portugal',
    'Airings a day, two per spot': 'Inserções por dia, duas por comercial',
    'Per spot': 'Por comercial',
    'Channel figures from TV Record Europa.': 'Dados do canal TV Record Europa.',
    'Need a campaign': 'Precisa de uma campanha',
    'on air?': 'no ar?',
    'Campaign created for Laren International Real Estate.': 'Campanha criada para a Laren International Real Estate.',
    'TV campaign · Laren': 'Campanha de TV · Laren',
    'TV · Campaign': 'TV · Campanha',

    'Fair newspaper': 'Jornal da feira',
    'Social': 'Redes sociais',
    // Laren Experience
    '(Laren — Immersion)': '(Laren — Imersão)',
    'A week inside the Dubai property market, for investors and brokers who want to see it before they buy.': 'Uma semana dentro do mercado imobiliário de Dubai, para investidores e corretores que querem ver antes de comprar.',
    'Concept, visual identity and the experience': 'Conceito, identidade visual e a experiência',
    'One week in Dubai and Abu Dhabi': 'Uma semana em Dubai e Abu Dhabi',
    'Ongoing, new editions every year': 'Em andamento, com novas edições todo ano',
    'Itinerary': 'Roteiro',
    'Welcome kit': 'Kit de boas-vindas',
    'Client materials': 'Materiais para clientes',
    'A name that': 'Um nome que',
    'feels like a trip': 'já parece viagem',
    'Navy, gold and a handwritten “experience”. The same look from the first invitation to the welcome kit in the hotel room.': 'Azul-marinho, dourado e um “experience” manuscrito. O mesmo visual do primeiro convite ao kit de boas-vindas no quarto do hotel.',
    'Days of': 'Dias de',
    'market': 'mercado',
    'Briefings with the Laren team and visits to the developers, all in Portuguese.': 'Briefings com o time Laren e visitas às incorporadoras, tudo em português.',
    'Business': 'Negócios',
    'Leisure': 'Lazer',
    'And days of': 'E dias de',
    'Emirates': 'Emirados',
    'Culture, sport and the places that make people fall for the UAE, always with the group together.': 'Cultura, esporte e os lugares que fazem qualquer um se apaixonar pelos Emirados, sempre com o grupo junto.',
    '(Editions)': '(Edições)',
    'Investors': 'Investidores',
    'Brokers': 'Corretores',
    'Partner groups': 'Grupos parceiros',
    'Bringing a group': 'Vai trazer um grupo',
    'to Dubai?': 'para Dubai?',
    'Experience created for Laren International Real Estate.': 'Experiência criada para a Laren International Real Estate.',
    'Immersion · Identity': 'Imersão · Identidade',
    'Immersion in Dubai': 'Imersão em Dubai',
    '(On Instagram)': '(No Instagram)',
    'Every printed piece, checked by hand.': 'Cada impresso conferido à mão.',
    'Putting up the letters, São Paulo, 2025.': 'Montando as letras, São Paulo, 2025.',
    'The room before the doors opened.': 'O salão antes de abrir as portas.',
    'Setting the room for the group.': 'Preparando a sala para o grupo.',
    'The welcome kit.': 'O kit de boas-vindas.',
    'Laren — Dubai Exclusive': 'Laren — Dubai Exclusive',
    // Dubai Exclusive
    '(Laren — Event series)': '(Laren — Série de eventos)',
    'An event series that takes Dubai to investors around the world. It began with one night in São Paulo.': 'Uma série de eventos que leva Dubai para investidores pelo mundo. Começou com uma noite em São Paulo.',
    'Partner': 'Parceiro',
    'Concept, visual identity and event direction': 'Conceito, identidade visual e direção do evento',
    'First edition': 'Primeira edição',
    'Hotel Unique, São Paulo, October 2025': 'Hotel Unique, São Paulo, outubro de 2025',
    'Concept': 'Conceito',
    'Visual identity': 'Identidade visual',
    'Invitation and teaser': 'Convite e teaser',
    'Printed pieces and gifts': 'Impressos e brindes',
    'Event direction': 'Direção do evento',
    'One identity,': 'Uma identidade,',
    'every edition': 'todas as edições',
    'Navy, black and gold, Arabic patterns and a handwritten “Exclusive”. The same language from the invitation to the table numbers.': 'Azul-marinho, preto e dourado, padrões árabes e um “Exclusive” manuscrito. A mesma linguagem do convite aos números das mesas.',
    'The first night,': 'A primeira noite,',
    'Dubai brought into a ballroom: an Arabic-style entrance, the city on the big screen and a guest talk for investors.': 'Dubai dentro de um salão: uma entrada em estilo árabe, a cidade no telão e uma palestra para investidores.',
    'Direction': 'Direção',
    '(The film)': '(O filme)',
    'The night': 'A noite',
    'in motion.': 'em movimento.',
    '(The series)': '(A série)',
    'São Paulo, 2025': 'São Paulo, 2025',
    'South of Brazil': 'Sul do Brasil',
    'Planning an': 'Planejando um',
    'event?': 'evento?',
    'Event series created for Laren International Real Estate.': 'Série de eventos criada para a Laren International Real Estate.',
    'Event series · Laren': 'Série de eventos · Laren',
    'Events · Identity': 'Eventos · Identidade',
    'Investor event': 'Evento para investidores',
    'São Paulo · 2025': 'São Paulo · 2025',

    // Staccato
    '(Case · Branding)': '(Caso · Branding)',
    'Creating an advertising agency from scratch: name, concept and visual identity.': 'Criando uma agência de publicidade do zero: nome, conceito e identidade visual.',
    'Project': 'Projeto', 'Final university project, Advertising degree': 'TCC da faculdade de Publicidade', 'Year': 'Ano',
    'Brand creation and visual identity, with my team': 'Criação da marca e identidade visual, com minha equipe', 'Delivered': 'Entrega', 'Brand identity manual': 'Manual de identidade visual',
    '(The idea)': '(A ideia)', 'In music and dance,': 'Na música e na dança,', 'is the mark that makes one note stand out.': 'é a marcação que faz uma nota se destacar.',
    'Naming': 'Naming', 'Brand concept': 'Conceito da marca', 'Logo & symbol': 'Logo e símbolo', 'Colour & type': 'Cor e tipografia', 'Pattern': 'Padronagem', 'Brand applications': 'Aplicações da marca', 'Identity manual': 'Manual de identidade',
    'mark': 'marca', 'Logo': 'Logo',
    'The agency took the dot that marks a staccato note and put it over the “a”. It became the symbol of what the agency promised every client: putting their difference in the spotlight. Classic and new at the same time.': 'A agência pegou o ponto que marca uma nota staccato e colocou sobre o “a”. Ele virou o símbolo do que a agência prometia a cada cliente: colocar o seu diferencial em evidência. Clássico e novo ao mesmo tempo.',
    'Colour &': 'Cor e', 'type': 'tipografia', 'Identity': 'Identidade',
    'Two primary colours, a deep olive green for the word and a burnt orange for the dot, with black and white in support. A rounded geometric typeface for the logo, and a family of weights for everything else.': 'Duas cores primárias, um verde-oliva profundo para a palavra e um laranja queimado para o ponto, com preto e branco de apoio. Uma fonte geométrica arredondada para o logo e uma família de pesos para todo o resto.',
    'Green': 'Verde', 'Orange': 'Laranja', 'Black': 'Preto', 'White': 'Branco', 'Support': 'Apoio',
    'pattern': 'padronagem', 'System': 'Sistema',
    'The rounded shapes of the letters became a pattern of pills, in outline or solid, that carries the brand even where the logo doesn’t appear.': 'As formas arredondadas das letras viraram uma padronagem de pílulas, vazadas ou cheias, que carrega a marca mesmo onde o logo não aparece.',
    'In the': 'No', 'world': 'mundo', 'Applications': 'Aplicações',
    'Badges, uniforms and outdoor: the identity tested on the places an agency actually shows up.': 'Crachás, uniformes e outdoor: a identidade testada nos lugares onde uma agência realmente aparece.',
    'Building a': 'Construindo uma', 'brand?': 'marca?', 'Final university project, 2023.': 'TCC da faculdade, 2023.',
    'Final university project · 2023': 'TCC · 2023', 'Branding · Identity': 'Branding · Identidade',

    // Laren
    '(Case · Presentations & Branding)': '(Caso · Apresentações e Branding)',
    'A company profile rebuilt from the inside: a new identity, a clearer story and fewer words per slide.': 'Uma apresentação institucional refeita por dentro: nova identidade, uma história mais clara e menos palavras por slide.',
    'Laren International Real Estate': 'Laren International Real Estate',
    'Concept, storytelling, copy, slide design and image editing': 'Conceito, storytelling, texto, design dos slides e edição de imagens',
    '21-slide company profile, in Portuguese': 'Apresentação institucional de 21 slides, em português',
    'Company Profile · 2026': 'Apresentação institucional · 2026',
    '(The brief)': '(O briefing)', 'The deck had to sell': 'A apresentação precisava vender', 'a country': 'um país', 'before it could sell a broker.': 'antes de vender uma imobiliária.',
    'Brand refresh': 'Atualização de marca', 'Storytelling': 'Storytelling', 'Copywriting': 'Copywriting', 'Slide design': 'Design de slides', 'Photo retouching': 'Tratamento de imagens', 'Market research': 'Pesquisa de mercado', 'Map design': 'Design do mapa',
    '(Before / After)': '(Antes / Depois)', 'Same company.': 'A mesma empresa.', 'New': 'Nova', 'presence.': 'presença.',
    'Cover': 'Capa', 'Our story': 'Nossa história', 'The map': 'O mapa', 'Awards': 'Prêmios', 'The difference': 'A diferença',
    'Before': 'Antes', 'After': 'Depois', 'Drag to compare': 'Arraste para comparar',
    'From a centred title on a generic background to a photo, a promise and the new gold.': 'De um título centralizado num fundo genérico para uma foto, uma promessa e o novo dourado.',
    'Two paragraphs became one line: we started as investors.': 'Dois parágrafos viraram uma frase: começamos como investidores.',
    'A list of fairs became a map, with a pin for every country.': 'Uma lista de feiras virou um mapa, com um pin para cada país.',
    'Trophies cut out of their photos and placed on a shelf drawn for the slide.': 'Troféus recortados das fotos e colocados numa prateleira desenhada para o slide.',
    'The eight reasons kept, the last one rewritten to lead into the next slide.': 'Os oito motivos mantidos, o último reescrito para levar ao slide seguinte.',
    'identity': 'identidade', 'Brand': 'Marca', 'Navy': 'Azul-marinho', 'Gold': 'Dourado',
    'The new brand sheet, applied to every slide: navy for depth, gold for what matters, Inter for everything. One title style, one eyebrow style, one rhythm.': 'A nova identidade aplicada em cada slide: azul-marinho para profundidade, dourado para o que importa, Inter para tudo. Um estilo de título, um estilo de chamada, um ritmo.',
    'story': 'história',
    'The old deck listed facts. The new one tells a story in seven chapters, with one idea per slide and each slide leading into the next.': 'A apresentação antiga listava fatos. A nova conta uma história em sete capítulos, com uma ideia por slide e cada slide levando ao próximo.',
    'Origin': 'Origem', 'We started as investors.': 'Começamos como investidores.', 'The world': 'O mundo', '9 countries, fairs and roadshows.': '9 países, feiras e roadshows.',
    'Recognition': 'Reconhecimento', 'Awards from the developers building the UAE.': 'Prêmios das construtoras que constroem os Emirados.',
    'The market': 'O mercado', '2026 data, Golden Visa, why now.': 'Dados de 2026, Golden Visa, por que agora.',
    'The partner': 'O parceiro', 'Why invest with Laren.': 'Por que investir com a Laren.',
    'The future': 'O futuro', 'The big projects coming to the country.': 'Os grandes projetos que estão por vir.',
    'The invitation': 'O convite', 'WhatsApp and social, one tap away.': 'WhatsApp e redes sociais, a um toque.',
    'The new': 'A nova', 'One': 'Uma', 'Every': 'Cada', 'award': 'prêmio', 'Retouching': 'Tratamento de imagem',
    'Eight trophies and certificates, photographed in different places. I cut each one out by hand, removed the reflections and built a shelf for them to stand on.': 'Oito troféus e certificados, fotografados em lugares diferentes. Recortei cada um à mão, tirei os reflexos e construí uma prateleira para eles.',
    'map': 'mapa', 'Information design': 'Design de informação',
    'A recoloured world map with a pin for every country the team has been to, from Shanghai to Florianópolis, and a bigger one for home.': 'Um mapa-múndi recolorido com um pin para cada país por onde a equipe passou, de Xangai a Florianópolis, e um maior para a sede.',
    'future': 'futuro', 'Copy & data': 'Texto e dados',
    'The market told in big numbers and big images: the Golden Visa in one figure, then the projects coming to the UAE, so the deck ends looking forward.': 'O mercado contado em números grandes e imagens grandes: o Golden Visa em um número, depois os projetos que estão chegando aos Emirados, para a apresentação terminar olhando para a frente.',
    'In': 'Em', 'numbers': 'números', 'slides': 'slides', 'countries on the map': 'países no mapa', 'awards retouched': 'prêmios tratados', 'market data, updated': 'dados de mercado atualizados',
    'A list of fairs became a map.': 'Uma lista de feiras virou um mapa.', 'Every award, together on one shelf.': 'Todos os prêmios, juntos numa prateleira.',
    '(The deck)': '(A apresentação)', 'One idea': 'Uma ideia', 'per slide.': 'por slide.',
    'Need a deck that': 'Precisa de uma apresentação que', 'sells?': 'venda?',
    'Made for Laren International Real Estate, 2026.': 'Feito para a Laren International Real Estate, 2026.',
    'Company Profile 2026': 'Apresentação institucional 2026', 'Presentations · Branding': 'Apresentações · Branding',
    // Story captions
    'Lisbon, April 2026.': 'Lisboa, abril de 2026.', 'A 3 × 3 m banner over the stand.': 'Um banner de 3 × 3 m sobre o estande.'
  };
  var PH = { 'Your name': 'Seu nome', 'Optional': 'Opcional', 'Tell me about the project, timing and goals': 'Conte sobre o projeto, prazos e objetivos' };
  // The home statement is lit word by word, so it is replaced whole.
  var MESSAGE_PT = '<span class="w">O </span><span class="w">Brasil </span><span class="w">é </span><span class="w">referência </span><span class="w">mundial </span><span class="w">em </span><b class="w k">criatividade </b><span class="w">e </span><span class="w">publicidade. </span><span class="w">Vim </span><span class="w">para </span><b class="w k">Dubai </b><span class="w">levar </span><span class="w">essa </span><span class="w">criatividade </span><span class="w">a </span><span class="w">cada </span><b class="w k">marca </b><span class="w">com </span><span class="w">que </span><b class="w k">trabalho.</b>';

  var lang = 'en';
  try { lang = localStorage.getItem('bertani-lang') === 'pt' ? 'pt' : 'en'; } catch (e) {}
  window.__lang = lang;
  window.__t = function (s) { return lang === 'pt' && s && PT[s] ? PT[s] : s; };

  // On phones the menu folds behind a three-dot button.
  document.querySelectorAll('.top').forEach(function (top) {
    var nav = top.querySelector('nav'); if (!nav) return;
    var m = document.createElement('button');
    m.type = 'button'; m.className = 'menu-btn';
    m.setAttribute('aria-label', lang === 'pt' ? 'Abrir menu' : 'Open menu');
    m.setAttribute('aria-expanded', 'false');
    m.innerHTML = '<i></i><i></i><i></i>';
    m.addEventListener('click', function () {
      var open = top.classList.toggle('open');
      m.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) { top.classList.remove('open'); m.setAttribute('aria-expanded', 'false'); } });
    top.insertBefore(m, nav);
  });

  // The switch button in the header: shows the language you can switch to.
  document.querySelectorAll('.top nav').forEach(function (nav) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'lang';
    b.textContent = lang === 'pt' ? 'EN' : 'PT';
    b.setAttribute('aria-label', lang === 'pt' ? 'Switch to English' : 'Mudar para português');
    b.addEventListener('click', function () {
      try { localStorage.setItem('bertani-lang', lang === 'pt' ? 'en' : 'pt'); } catch (e) {}
      location.reload();
    });
    nav.appendChild(b);
  });
  function storageOk() { try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); return true; } catch (e) { return false; } }
  var st = document.createElement('style');
  st.textContent = 'html,body{overflow-x:clip}.menu-btn{display:none}' +
    '@media (max-width:760px){.top{flex-wrap:wrap}.menu-btn{display:inline-flex;align-items:center;justify-content:center;gap:4px;width:44px;height:44px;margin-right:-10px;border:0;background:transparent;color:inherit;cursor:pointer}' +
    '.menu-btn i{width:5px;height:5px;border-radius:50%;background:currentColor}.top.open .menu-btn i{display:none}.top.open .menu-btn::after{content:"\\2715";font-size:18px;line-height:1}' +
    '.top nav{display:none !important;width:100%;flex-direction:column;align-items:flex-start !important;gap:20px !important;padding:20px 0 8px;font-size:15px !important}' +
    '.top.open nav{display:flex !important}.top.open{background:#222428;mix-blend-mode:normal !important}}' +
    '.lang{min-height:32px;padding:0 12px;border-radius:999px;border:1px solid currentColor;background:transparent;color:inherit;font:600 11px/1 "Inter Tight",system-ui,sans-serif;letter-spacing:.16em;cursor:pointer}.lang:hover{background:rgba(244,241,236,.12)}';
  document.head.appendChild(st);

  // Without storage the choice can't survive a reload, so switch in place instead.
  if (!storageOk()) {
    document.querySelectorAll('.lang').forEach(function (b) {
      var nb = b.cloneNode(true);
      nb.addEventListener('click', function () { lang = lang === 'pt' ? 'en' : 'pt'; window.__lang = lang; if (lang === 'pt') apply(); else location.reload(); nb.textContent = lang === 'pt' ? 'EN' : 'PT'; });
      b.replaceWith(nb);
    });
  }

  function apply() {
    document.documentElement.lang = 'pt';
    var msg = document.querySelector('.message .big');
    if (msg) msg.innerHTML = MESSAGE_PT;
    // Headings whose words split across tags carry their Portuguese whole, in data-pt.
    document.querySelectorAll('[data-pt]').forEach(function (e) { e.innerHTML = e.getAttribute('data-pt'); });
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { var p = n.parentNode && n.parentNode.nodeName; return (p === 'SCRIPT' || p === 'STYLE') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
    });
    var nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(function (t) {
      var raw = t.nodeValue, key = raw.replace(/\s+/g, ' ').trim();
      if (key && PT[key]) {
        var lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
        t.nodeValue = lead + PT[key] + trail;
      }
    });
    document.querySelectorAll('[placeholder]').forEach(function (el) { var p = el.getAttribute('placeholder'); if (PH[p]) el.setAttribute('placeholder', PH[p]); });
    var h = document.querySelector('.wordmark'); if (h) h.setAttribute('aria-label', 'Julia Bertani');
  }
  if (lang === 'pt') apply();
})();
