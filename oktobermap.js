// Data Service
const DataService = {
            locations: [
                // ========== PORTÕES ==========
                { id: 1, name: "Acesso Principal", category: "gate", coordinates: { x: 62, y: 76 }, description: "Entrada principal do parque da Oktoberfest.", hours: "Conforme programação", address: "Portão 1", subtitle: "Entrada principal", icon: "fa-door-open", nearestWaypoint: "wp1" },
                { id: 2, name: "Portão 7 - Acesso Serviços", category: "gate", coordinates: { x: 9, y: 39 }, description: "Acesso exclusivo para serviços e equipe.", hours: "Restrito", address: "Portão 7", subtitle: "Acesso serviços", icon: "fa-truck" },
                { id: 3, name: "Abastecimento Gastronomia", category: "gate", coordinates: { x: 25, y: 12 }, description: "Portão de abastecimento para área gastronômica.", hours: "Restrito", address: "Portão 3", subtitle: "Abastecimento", icon: "fa-utensils" },
                { id: 4, name: "Portão 9 - Acesso Bandas", category: "gate", coordinates: { x: 53, y: 9 }, description: "Acesso exclusivo para artistas e bandas.", hours: "Restrito", address: "Portão 9", subtitle: "Acesso artistas", icon: "fa-music", nearestWaypoint: "wp32" },
                { id: 5, name: "Acesso Desfiles", category: "gate", coordinates: { x: 87, y: 45 }, description: "Entrada para área de desfiles e apresentações.", hours: "Conforme programação", address: "Portão 5", subtitle: "Área de desfiles", icon: "fa-flag", nearestWaypoint: "wp24" },
                { id: 6, name: "Saída", category: "gate", coordinates: { x: 88, y: 89 }, description: "Saída do parque.", hours: "Conforme programação", address: "Portão 6", subtitle: "Saída", icon: "fa-sign-out-alt", nearestWaypoint: "wp26" },
                { id: 7, name: "Portão 8 - Reciclagem", category: "gate", coordinates: { x: 12, y: 14 }, description: "Portão de acesso para coleta de reciclagem.", hours: "Restrito", address: "Portão 8", subtitle: "Reciclagem", icon: "fa-recycle" },

                // ========== ESPAÇOS DA FESTA ==========
                { id: 100, name: "Bilheteria / Pórtico", category: "stage", coordinates: { x: 59, y: 76 }, description: "Bilheteria principal e pórtico de entrada.", hours: "Conforme programação", address: "Entrada", subtitle: "Bilheteria", icon: "fa-ticket-alt", nearestWaypoint: "wp1" },
                { id: 101, name: "Palco Mostra Cultural", category: "stage", coordinates: { x: 62, y: 67 }, description: "Palco dedicado a apresentações culturais.", hours: "Conforme programação", address: "Área Cultural", subtitle: "Apresentações", icon: "fa-theater-masks", nearestWaypoint: "wp1" },
                { id: 102, name: "Pavilhão Central / Palco Gazeta", category: "stage", coordinates: { x: 61, y: 51 }, description: "Pavilhão central com o Palco Gazeta.", hours: "Conforme programação", address: "Pavilhão Central", subtitle: "Shows principais", icon: "fa-music", nearestWaypoint: "wp4" },
                { id: 103, name: "Pavilhão 2 – Feirasul", category: "stage", coordinates: { x: 48, y: 42 }, description: "Pavilhão de exposições Feirasul. Toque para ver os expositores.", hours: "Conforme programação", address: "Pavilhão 2", subtitle: "Exposições", icon: "fa-store", hasSubmap: true, submapId: "pavilhao2", nearestWaypoint: "wp11" },
                { id: 104, name: "Pavilhão 3 – Feirasul", category: "stage", coordinates: { x: 37, y: 31 }, description: "Pavilhão de exposições Feirasul. Toque para ver os expositores.", hours: "Conforme programação", address: "Pavilhão 3", subtitle: "Exposições", icon: "fa-store", hasSubmap: true, submapId: "pavilhao3", nearestWaypoint: "wp29" },
                { id: 105, name: "Pavilhão 4 – Feirasul", category: "stage", coordinates: { x: 51, y: 20 }, description: "Pavilhão de exposições Feirasul. Toque para ver os expositores.", hours: "Conforme programação", address: "Pavilhão 4", subtitle: "Exposições", icon: "fa-store", hasSubmap: true, submapId: "pavilhao4", nearestWaypoint: "wp33" },
                { id: 106, name: "Centro Cervejeiro / Palco Arauto", category: "stage", coordinates: { x: 37, y: 47 }, description: "Centro cervejeiro com o Palco Arauto.", hours: "Conforme programação", address: "Centro Cervejeiro", subtitle: "Cerveja e música", icon: "fa-beer", nearestWaypoint: "wp9" },
                { id: 107, name: "Agroindústria", category: "stage", coordinates: { x: 40, y: 75 }, description: "Espaço dedicado à agroindústria regional.", hours: "Conforme programação", address: "Agroindústria", subtitle: "Produtos regionais", icon: "fa-tractor", nearestWaypoint: "wp7" },
                { id: 108, name: "Arena de Shows", category: "stage", coordinates: { x: 61, y: 19 }, description: "Arena principal para grandes shows.", hours: "Conforme programação", address: "Arena", subtitle: "Shows principais", icon: "fa-star", nearestWaypoint: "wp35" },
                { id: 109, name: "Palco Prosit", category: "stage", coordinates: { x: 34, y: 18 }, description: "Palco Prosit com shows e apresentações.", hours: "Conforme programação", address: "Palco Prosit", subtitle: "Shows e música", icon: "fa-microphone", nearestWaypoint: "wp30" },
                { id: 110, name: "Parque de Diversões", category: "stage", coordinates: { x: 20, y: 45 }, description: "Parque de diversões com brinquedos.", hours: "Conforme programação", address: "Parque", subtitle: "Diversão", icon: "fa-child" },
                { id: 111, name: "Palco Oktober", category: "stage", coordinates: { x: 81, y: 48 }, description: "Palco Oktober com apresentações tradicionais.", hours: "Conforme programação", address: "Palco Oktober", subtitle: "Tradição alemã", icon: "fa-music", nearestWaypoint: "wp24" },
                { id: 112, name: "Espaço Fecomércio", category: "stage", coordinates: { x: 49, y: 14 }, description: "Espaço Fecomércio para eventos.", hours: "Conforme programação", address: "Fecomércio", subtitle: "Eventos", icon: "fa-building", nearestWaypoint: "wp32" },
                { id: 113, name: "Sinditabaco", category: "stage", coordinates: { x: 91, y: 81 }, description: "Espaço Sinditabaco.", hours: "Conforme programação", address: "Sinditabaco", subtitle: "Exposição", icon: "fa-leaf", nearestWaypoint: "wp26" },

                // ========== ALIMENTAÇÃO ==========
                { id: 200, name: "Praça de Alimentação", category: "food", coordinates: { x: 59, y: 41 }, description: "Praça de alimentação principal.", hours: "Conforme programação", address: "Praça de Alimentação", subtitle: "Gastronomia variada", icon: "fa-utensils", nearestWaypoint: "wp12" },
                { id: 201, name: "Praça Doce", category: "food", coordinates: { x: 50, y: 36 }, description: "Espaço dedicado a doces típicos.", hours: "Conforme programação", address: "Praça Doce", subtitle: "Doces", icon: "fa-cookie", nearestWaypoint: "wp34" },
                { id: 202, name: "Restaurante e Café Colonial", category: "food", coordinates: { x: 72, y: 48 }, description: "Restaurante com café colonial.", hours: "Conforme programação", address: "Café Colonial", subtitle: "Café colonial", icon: "fa-coffee", nearestWaypoint: "wp22" },
                { id: 203, name: "Alimentação", category: "food", coordinates: { x: 70, y: 40 }, description: "Área de alimentação.", hours: "Conforme programação", address: "Alimentação", subtitle: "Comidas típicas", icon: "fa-hamburger", nearestWaypoint: "wp13" },
                { id: 204, name: "Espaço Heilige", category: "food", coordinates: { x: 85, y: 59 }, description: "Espaço da cervejaria Heilige.", hours: "Conforme programação", address: "Espaço Heilige", subtitle: "Cerveja artesanal", icon: "fa-beer", nearestWaypoint: "wp23" },
                { id: 205, name: "Choperias Heilige", category: "food", coordinates: { x: 52, y: 40 }, description: "Choperia da cervejaria Heilige.", hours: "Conforme programação", address: "Choperia", subtitle: "Chopp", icon: "fa-beer", nearestWaypoint: "wp11" },
                { id: 206, name: "Degustações Heilige", category: "food", coordinates: { x: 43, y: 35 }, description: "Degustação de cervejas Heilige.", hours: "Conforme programação", address: "Degustações", subtitle: "Degustação", icon: "fa-wine-glass", nearestWaypoint: "wp10" },
                { id: 207, name: "Weingarten", category: "food", coordinates: { x: 44, y: 18 }, description: "Espaço Weingarten - vinhos.", hours: "Conforme programação", address: "Weingarten", subtitle: "Vinhos", icon: "fa-wine-bottle", nearestWaypoint: "wp28" },
                { id: 208, name: "Pizzaria", category: "food", coordinates: { x: 71, y: 67 }, description: "Pizzaria.", hours: "Conforme programação", address: "Q1", subtitle: "Pizzas", icon: "fa-pizza-slice", nearestWaypoint: "wp16" },
                { id: 209, name: "Costelão", category: "food", coordinates: { x: 64, y: 42 }, description: "Costelão e churrasco.", hours: "Conforme programação", address: "Q2", subtitle: "Churrasco", icon: "fa-drumstick-bite", nearestWaypoint: "wp12" },
                { id: 210, name: "Alimentação Q3", category: "food", coordinates: { x: 41, y: 28 }, description: "Ponto de alimentação.", hours: "Conforme programação", address: "Q3", subtitle: "Alimentação", icon: "fa-utensils", nearestWaypoint: "wp27" },
                { id: 211, name: "Churrascaria do Fritz", category: "food", coordinates: { x: 45, y: 66 }, description: "Churrascaria tradicional.", hours: "Conforme programação", address: "Q4", subtitle: "Churrasco", icon: "fa-fire", nearestWaypoint: "wp3" },

                // ========== SERVIÇOS ==========
                { id: 300, name: "Credenciamento de Menores", category: "service", coordinates: { x: 64, y: 77 }, description: "Credenciamento obrigatório para menores.", hours: "Conforme programação", address: "Entrada", subtitle: "Credenciamento", icon: "fa-id-card", nearestWaypoint: "wp1" },
                { id: 301, name: "Rádio Parque", category: "service", coordinates: { x: 57, y: 73 }, description: "Estação Rádio Parque.", hours: "Conforme programação", address: "Rádio", subtitle: "Comunicação", icon: "fa-broadcast-tower", nearestWaypoint: "wp6" },
                { id: 302, name: "Brigada Militar", category: "service", coordinates: { x: 49, y: 55 }, description: "Posto da Brigada Militar.", hours: "24 horas", address: "Segurança", subtitle: "Segurança", icon: "fa-shield-alt", nearestWaypoint: "wp5" },
                { id: 303, name: "Bombeiros", category: "service", coordinates: { x: 41, y: 14 }, description: "Posto dos Bombeiros.", hours: "24 horas", address: "Emergência", subtitle: "Emergência", icon: "fa-fire-extinguisher", nearestWaypoint: "wp31" },
                { id: 304, name: "Susepe", category: "service", coordinates: { x: 44, y: 11 }, description: "Posto Susepe.", hours: "24 horas", address: "Segurança", subtitle: "Segurança", icon: "fa-user-shield", nearestWaypoint: "wp32" },
                { id: 305, name: "Polícias Civil, Federal e PRF", category: "service", coordinates: { x: 47, y: 8 }, description: "Posto das Polícias.", hours: "24 horas", address: "Segurança", subtitle: "Polícia", icon: "fa-user-secret", nearestWaypoint: "wp32" },
                { id: 306, name: "Guarda Municipal", category: "service", coordinates: { x: 50, y: 4 }, description: "Posto da Guarda Municipal.", hours: "24 horas", address: "Segurança", subtitle: "Guarda", icon: "fa-hard-hat", nearestWaypoint: "wp32" },
                { id: 307, name: "Assessoria de Imprensa", category: "service", coordinates: { x: 33, y: 39 }, description: "Assessoria de Imprensa.", hours: "Conforme programação", address: "Imprensa", subtitle: "Imprensa", icon: "fa-newspaper", nearestWaypoint: "wp9" },
                { id: 308, name: "Ervateiro", category: "service", coordinates: { x: 80, y: 70 }, description: "Espaço Ervateiro.", hours: "Conforme programação", address: "Ervateiro", subtitle: "Chimarrão", icon: "fa-mug-hot" },
                { id: 309, name: "Exército Brasileiro", category: "service", coordinates: { x: 24, y: 22 }, description: "Posto do Exército.", hours: "24 horas", address: "Segurança", subtitle: "Exército", icon: "fa-medal" },
                { id: 310, name: "Polícia Rodoviária Estadual", category: "service", coordinates: { x: 88, y: 66 }, description: "Posto da PRE.", hours: "24 horas", address: "Segurança", subtitle: "PRE", icon: "fa-car" },

                // ========== OKTOBER KARTE ==========
                { id: 400, name: "Caixa / Devolução Principal", category: "shop", coordinates: { x: 57, y: 64 }, description: "Caixa principal e devolução.", hours: "Conforme programação", address: "Oktober Karte", subtitle: "Caixa e Devolução", icon: "fa-credit-card" },
                { id: 401, name: "Atendimento ao Cliente", category: "shop", coordinates: { x: 68, y: 71 }, description: "Atendimento ao cliente.", hours: "Conforme programação", address: "Atendimento", subtitle: "SAC", icon: "fa-headset" },
                { id: 402, name: "Devolução", category: "shop", coordinates: { x: 83, y: 76 }, description: "Ponto de devolução.", hours: "Conforme programação", address: "Devolução", subtitle: "Devolução", icon: "fa-undo" },
                { id: 403, name: "Caixa", category: "shop", coordinates: { x: 47, y: 67 }, description: "Caixa Oktober Karte.", hours: "Conforme programação", address: "Oktober Karte", subtitle: "Caixa", icon: "fa-credit-card" },
                { id: 404, name: "Caixa", category: "shop", coordinates: { x: 58, y: 54 }, description: "Caixa Oktober Karte.", hours: "Conforme programação", address: "Oktober Karte", subtitle: "Caixa", icon: "fa-credit-card" },
                { id: 405, name: "Caixa", category: "shop", coordinates: { x: 52, y: 45 }, description: "Caixa Oktober Karte.", hours: "Conforme programação", address: "Oktober Karte", subtitle: "Caixa", icon: "fa-credit-card" },
                { id: 406, name: "Caixa", category: "shop", coordinates: { x: 41, y: 42 }, description: "Caixa Oktober Karte.", hours: "Conforme programação", address: "Oktober Karte", subtitle: "Caixa", icon: "fa-credit-card" },
                { id: 407, name: "Caixa", category: "shop", coordinates: { x: 43, y: 33 }, description: "Caixa Oktober Karte.", hours: "Conforme programação", address: "Oktober Karte", subtitle: "Caixa", icon: "fa-credit-card" },
                { id: 408, name: "Caixa", category: "shop", coordinates: { x: 62, y: 44 }, description: "Caixa Oktober Karte.", hours: "Conforme programação", address: "Oktober Karte", subtitle: "Caixa", icon: "fa-credit-card" },
                { id: 409, name: "Caixa Arena", category: "shop", coordinates: { x: 62, y: 20 }, description: "Caixa Oktober Karte na Arena.", hours: "Conforme programação", address: "Arena", subtitle: "Caixa", icon: "fa-credit-card" },
                { id: 410, name: "Caixa", category: "shop", coordinates: { x: 72, y: 41 }, description: "Caixa Oktober Karte.", hours: "Conforme programação", address: "Oktober Karte", subtitle: "Caixa", icon: "fa-credit-card" },
                { id: 411, name: "Caixa", category: "shop", coordinates: { x: 48, y: 27 }, description: "Caixa Oktober Karte.", hours: "Conforme programação", address: "Oktober Karte", subtitle: "Caixa", icon: "fa-credit-card" },
                { id: 412, name: "Caixa", category: "shop", coordinates: { x: 36, y: 16 }, description: "Caixa Oktober Karte.", hours: "Conforme programação", address: "Oktober Karte", subtitle: "Caixa", icon: "fa-credit-card" },

                // ========== BEM-ESTAR / BANHEIROS ==========
                { id: 500, name: "Banheiro Familiar", category: "wc", coordinates: { x: 51, y: 51 }, description: "Banheiro familiar.", hours: "24 horas", address: "Bem-estar", subtitle: "Familiar", icon: "fa-restroom" },
                { id: 501, name: "Banheiro Acessível", category: "wc", coordinates: { x: 68, y: 58 }, description: "Banheiro acessível PCD.", hours: "24 horas", address: "Bem-estar", subtitle: "Acessível", icon: "fa-wheelchair" },
                { id: 502, name: "Fraldário", category: "wc", coordinates: { x: 74, y: 60 }, description: "Fraldário para bebês.", hours: "24 horas", address: "Bem-estar", subtitle: "Fraldário", icon: "fa-baby" },
                { id: 503, name: "Banheiro Acessível 2", category: "wc", coordinates: { x: 39, y: 32 }, description: "Banheiro acessível PCD.", hours: "24 horas", address: "Bem-estar", subtitle: "Acessível", icon: "fa-wheelchair" },
                { id: 504, name: "Ambulatório", category: "wc", coordinates: { x: 27, y: 17 }, description: "Ambulatório médico.", hours: "24 horas", address: "Saúde", subtitle: "Primeiros socorros", icon: "fa-first-aid" },
                { id: 505, name: "Banheiro Acessível Arena", category: "wc", coordinates: { x: 54, y: 13 }, description: "Banheiro acessível na Arena.", hours: "24 horas", address: "Arena", subtitle: "Acessível", icon: "fa-wheelchair" },
                { id: 506, name: "Banheiros Ecológicos Externos", category: "wc", coordinates: { x: 34, y: 92 }, description: "Banheiros ecológicos externos.", hours: "24 horas", address: "Externo", subtitle: "Ecológico", icon: "fa-leaf" },
                { id: 507, name: "Banheiros Ecológicos", category: "wc", coordinates: { x: 92, y: 71 }, description: "Banheiros ecológicos.", hours: "24 horas", address: "Bem-estar", subtitle: "Ecológico", icon: "fa-leaf" },
                { id: 508, name: "Banheiros Ecológicos 2", category: "wc", coordinates: { x: 86, y: 51 }, description: "Banheiros ecológicos.", hours: "24 horas", address: "Bem-estar", subtitle: "Ecológico", icon: "fa-leaf" },
                { id: 509, name: "Banheiros Ecológicos 3", category: "wc", coordinates: { x: 40, y: 17 }, description: "Banheiros ecológicos.", hours: "24 horas", address: "Bem-estar", subtitle: "Ecológico", icon: "fa-leaf" },
                { id: 510, name: "Banheiro Familiar 2", category: "wc", coordinates: { x: 76, y: 63 }, description: "Banheiro familiar.", hours: "24 horas", address: "Bem-estar", subtitle: "Familiar", icon: "fa-restroom" }
            ],

            events: [
                // DIA 23/10
                { id: 1, date: "23/10", time: "Dia Todo", name: "Dia da Inclusão", stage: "Parque", type: "special" },
                { id: 2, date: "23/10", time: "14:00", name: "Tricotaço da Maturidade Ativa", stage: "Espaço Fecomércio SESC e SENAC", type: "workshop" },
                { id: 3, date: "23/10", time: "14:30", name: "Vivandeiros da Alegria - Mágica inclusiva", stage: "Pórtico Principal", type: "culture" },
                { id: 4, date: "23/10", time: "15:00", name: "Grupo de Dança Mães e Filhos – APAE Santa Cruz do Sul", stage: "Pórtico Principal", type: "dance" },
                { id: 5, date: "23/10", time: "15:30", name: "Grupo de Ginástica Rítmica - APAE Santa Cruz do Sul", stage: "Pórtico Principal", type: "dance" },
                { id: 6, date: "23/10", time: "15:30", name: "Aula Show: Da Tradição à Mesa", stage: "Espaço Fecomércio SESC e SENAC", type: "workshop" },
                { id: 7, date: "23/10", time: "16:30", name: "Meninos do Astral", stage: "Pórtico Principal", type: "show" },
                { id: 8, date: "23/10", time: "17:00", name: "Diversão: Quiz Mania", stage: "Espaço Fecomércio SESC e SENAC", type: "entertainment" },
                { id: 9, date: "23/10", time: "18:00", name: "DJ", stage: "Centro Cervejeiro", type: "show" },
                { id: 10, date: "23/10", time: "18:30", name: "Banda Destinos", stage: "Palco Oktober", type: "show" },
                { id: 11, date: "23/10", time: "19:00", name: "Aula Show: Tradições Alemãs", stage: "Espaço Fecomércio SESC e SENAC", type: "workshop" },
                { id: 12, date: "23/10", time: "19:30", name: "10º Encontro de Corais Adulto", stage: "Igreja Evangélica", type: "culture" },
                { id: 13, date: "23/10", time: "20:00", name: "Banda 7 Ellos", stage: "Pavilhão Central", type: "show" },
                { id: 14, date: "23/10", time: "20:00", name: "Rogério Magrão", stage: "Centro Cervejeiro", type: "show" },
                { id: 15, date: "23/10", time: "20:30", name: "Amor a Mais + DJ Dipseer", stage: "Palco Prosit", type: "show" },
                { id: 16, date: "23/10", time: "21:00", name: "Banda Casa", stage: "Palco Oktober", type: "show" },
                { id: 17, date: "23/10", time: "Intervalos", name: "DJ Jipp", stage: "Palco Oktober", type: "show" },
                { id: 18, date: "23/10", time: "00:00", name: "Fechamento do Parque", stage: "Todo o Parque", type: "info" },

                // DIA 24/10
                { id: 19, date: "24/10", time: "14:00", name: "Estrela de Ouro", stage: "Pórtico Principal", type: "show" },
                { id: 20, date: "24/10", time: "14:00", name: "Aula Show: Petiscos Alemães", stage: "Espaço Fecomércio SESC e SENAC", type: "workshop" },
                { id: 21, date: "24/10", time: "14:30", name: "Grupos Folclóricos Infantil E. João Batista de Mello", stage: "Pórtico Principal", type: "dance" },
                { id: 22, date: "24/10", time: "15:00", name: "Coral Santa Maturidade", stage: "Espaço Fecomércio SESC e SENAC", type: "culture" },
                { id: 23, date: "24/10", time: "15:00", name: "Oficina de Jogos Germânicos", stage: "Parque", type: "entertainment" },
                { id: 24, date: "24/10", time: "16:00", name: "Aula Show: Maçã, Canela e Tradição", stage: "Espaço Fecomércio SESC e SENAC", type: "workshop" },
                { id: 25, date: "24/10", time: "18:00", name: "Banda Doce Desejo", stage: "Palco Oktober", type: "show" },
                { id: 26, date: "24/10", time: "18:30", name: "Banda Studio", stage: "Centro Cervejeiro", type: "show" },
                { id: 27, date: "24/10", time: "19:30", name: "Desfile Temático Noturno", stage: "Rua Marechal Floriano", type: "parade" },
                { id: 28, date: "24/10", time: "20:00", name: "Banda Magia", stage: "Pavilhão Central", type: "show" },
                { id: 29, date: "24/10", time: "20:00", name: "Grupo Folclórico C.C. 25 de Julho - Kronnentanz", stage: "Pórtico Principal", type: "dance" },
                { id: 30, date: "24/10", time: "20:00", name: "Santa Cruz", stage: "Centro Cervejeiro", type: "show" },
                { id: 31, date: "24/10", time: "20:00", name: "DJ Marcio Rosa", stage: "Palco Prosit", type: "show" },
                { id: 32, date: "24/10", time: "20:15", name: "Grupo Folclórico C.C. 25 de Julho - Polka", stage: "Pórtico Principal", type: "dance" },
                { id: 33, date: "24/10", time: "20:30", name: "Grupo Folclórico Grupo Mato Leitão", stage: "Pórtico Principal", type: "dance" },
                { id: 34, date: "24/10", time: "20:30", name: "Baile das Ex-Soberanas", stage: "Pavilhão Central", type: "show" },
                { id: 35, date: "24/10", time: "21:00", name: "Banda Modelo", stage: "Palco Oktober", type: "show" },
                { id: 36, date: "24/10", time: "21:00", name: "Paulo Ricardo e Banda", stage: "Palco Prosit", type: "show" },
                { id: 37, date: "24/10", time: "21:00", name: "Banda Bierfest", stage: "Pórtico Principal", type: "show" },
                { id: 38, date: "24/10", time: "22:15", name: "Madame Frau", stage: "Pavilhão Central", type: "show" },
                { id: 39, date: "24/10", time: "22:30", name: "DJ Maiquel Ertel", stage: "Palco Prosit", type: "show" },
                { id: 40, date: "24/10", time: "22:30", name: "Destinos", stage: "Centro Cervejeiro", type: "show" },
                { id: 41, date: "24/10", time: "00:00", name: "Grupo Novo Extima", stage: "Palco Prosit", type: "show" },
                { id: 42, date: "24/10", time: "00:00", name: "Banda Magia", stage: "Palco Oktober", type: "show" },
                { id: 43, date: "24/10", time: "00:20", name: "Banda 0800", stage: "Pavilhão Central", type: "show" },
                { id: 44, date: "24/10", time: "01:00", name: "Banda Choppão", stage: "Centro Cervejeiro", type: "show" },
                { id: 45, date: "24/10", time: "02:00", name: "Kaue e Banda", stage: "Palco Prosit", type: "show" },
                { id: 46, date: "24/10", time: "02:30", name: "Katy Leal", stage: "Palco Oktober", type: "show" },
                { id: 47, date: "24/10", time: "Intervalos", name: "DJ Jipp", stage: "Palco Oktober", type: "show" },
                { id: 48, date: "24/10", time: "05:00", name: "Fechamento do Parque", stage: "Todo o Parque", type: "info" },

                // DIA 25/10
                { id: 49, date: "25/10", time: "11:30", name: "Die Oberkrainer", stage: "Pórtico Principal", type: "show" },
                { id: 50, date: "25/10", time: "14:00", name: "Banda Heilige", stage: "Pavilhão Central", type: "show" },
                { id: 51, date: "25/10", time: "14:00", name: "Banda 7 Ellos", stage: "Centro Cervejeiro", type: "show" },
                { id: 52, date: "25/10", time: "14:30", name: "Grupo Folclórico Frühlingstanz", stage: "Pórtico Principal", type: "dance" },
                { id: 53, date: "25/10", time: "14:45", name: "Grupo Folclórico C.C. 25 de Julho - Polka Mirim", stage: "Pórtico Principal", type: "dance" },
                { id: 54, date: "25/10", time: "15:00", name: "Grupo Folclórico C.C. 25 de Julho - Polka Infantil", stage: "Pórtico Principal", type: "dance" },
                { id: 55, date: "25/10", time: "15:00", name: "Oficina de Jogos Germânicos", stage: "Parque", type: "entertainment" },
                { id: 56, date: "25/10", time: "15:00", name: "Feliz em Festa", stage: "Pórtico Principal", type: "show" },
                { id: 57, date: "25/10", time: "15:00", name: "Aula Show: Comida e Identidade", stage: "Espaço Fecomércio SESC e SENAC", type: "workshop" },
                { id: 58, date: "25/10", time: "15:15", name: "Grupo Folclórico C.C. 25 de Julho - Polka Juvenil", stage: "Pórtico Principal", type: "dance" },
                { id: 59, date: "25/10", time: "15:30", name: "Grupo Folclórico Grupo Estrela", stage: "Pórtico Principal", type: "dance" },
                { id: 60, date: "25/10", time: "15:45", name: "Grupo Folclórico Grupo Colinas - Kinder", stage: "Pórtico Principal", type: "dance" },
                { id: 61, date: "25/10", time: "16:00", name: "Oficina com Convidados Especiais", stage: "Espaço Fecomércio SESC e SENAC", type: "workshop" },
                { id: 62, date: "25/10", time: "16:00", name: "Desfile da Heilige", stage: "Saída da Fábrica da Heilige", type: "parade" },
                { id: 63, date: "25/10", time: "17:00", name: "Apresentação Teatral Polenta Show", stage: "Espaço Fecomércio SESC e SENAC", type: "culture" },
                { id: 64, date: "25/10", time: "17:30", name: "Olimpíada Rural – Final", stage: "Centro Cervejeiro", type: "competition" },
                { id: 65, date: "25/10", time: "17:30", name: "Lobos da Estepe", stage: "Palco Oktober", type: "show" },
                { id: 66, date: "25/10", time: "18:00", name: "Thiago Porto e Banda", stage: "Centro Cervejeiro", type: "show" },
                { id: 67, date: "25/10", time: "18:30", name: "Voz e Violão com Sandro Figueiredo", stage: "Espaço Fecomércio SESC e SENAC", type: "show" },
                { id: 68, date: "25/10", time: "19:00", name: "Grupos Folclóricos Adultos", stage: "Pórtico Principal", type: "dance" },
                { id: 69, date: "25/10", time: "19:15", name: "Grupo Folclórico C.C. 25 de Julho - Polka", stage: "Pórtico Principal", type: "dance" },
                { id: 70, date: "25/10", time: "19:30", name: "Aula Show: Cozinha de Festa na Colônia", stage: "Espaço Fecomércio SESC e SENAC", type: "workshop" },
                { id: 71, date: "25/10", time: "19:30", name: "Grupo Folclórico C.C. 25 de Julho - Kronnentanz", stage: "Pórtico Principal", type: "dance" },
                { id: 72, date: "25/10", time: "19:45", name: "Grupo Folclórico Grupo Estrela - Casais", stage: "Pórtico Principal", type: "dance" },
                { id: 73, date: "25/10", time: "20:00", name: "Grupo Folclórico Grupo Estrela - Casais Sênior", stage: "Pórtico Principal", type: "dance" },
                { id: 74, date: "25/10", time: "20:00", name: "Metais em Brasa", stage: "Pavilhão Central", type: "show" },
                { id: 75, date: "25/10", time: "20:00", name: "Banda Scala", stage: "Palco Oktober", type: "show" },
                { id: 76, date: "25/10", time: "20:15", name: "Grupo Folclórico Grupo Colinas - Oficial", stage: "Pórtico Principal", type: "dance" },
                { id: 77, date: "25/10", time: "21:00", name: "Pagode do Seba", stage: "Palco Prosit", type: "show" },
                { id: 78, date: "25/10", time: "21:00", name: "Tchê Chaleira", stage: "Centro Cervejeiro", type: "show" },
                { id: 79, date: "25/10", time: "21:30", name: "Banda Aquarela", stage: "Pórtico Principal", type: "show" },
                { id: 80, date: "25/10", time: "23:00", name: "Menos é Mais + Israel e Rodolffo", stage: "Arena de Shows", type: "show" },
                { id: 81, date: "25/10", time: "23:00", name: "Grupo Fica a Vontade", stage: "Palco Prosit", type: "show" },
                { id: 82, date: "25/10", time: "23:30", name: "Kaue Brixner", stage: "Centro Cervejeiro", type: "show" },
                { id: 83, date: "26/10", time: "00:10", name: "Banda Munich", stage: "Pavilhão Central", type: "show" },
                { id: 84, date: "26/10", time: "00:30", name: "DJ Dresseler e Johan", stage: "Palco Prosit", type: "show" },
                { id: 85, date: "26/10", time: "01:00", name: "Devinho e Banda", stage: "Palco Oktober", type: "show" },
                { id: 86, date: "26/10", time: "02:30", name: "Bibiane Bolacell", stage: "Centro Cervejeiro", type: "show" },
                { id: 87, date: "26/10", time: "02:30", name: "Vyolo DJ", stage: "Palco Prosit", type: "show" },
                { id: 88, date: "26/10", time: "Intervalos", name: "DJ Jipp", stage: "Palco Oktober", type: "show" },
                { id: 89, date: "26/10", time: "06:00", name: "Fechamento do Parque", stage: "Todo o Parque", type: "info" },

                // DIA 26/10
                { id: 90, date: "26/10", time: "10:00", name: "Desfile temático", stage: "Rua Marechal Floriano", type: "parade" },
                { id: 91, date: "26/10", time: "11:30", name: "Grupo Neni e Cia", stage: "Pórtico Principal", type: "show" },
                { id: 92, date: "26/10", time: "12:00", name: "Paulo Ricardo e Banda", stage: "Palco Prosit", type: "show" },
                { id: 93, date: "26/10", time: "13:00", name: "Orquestra do Centro de Formação Divina Providência", stage: "Pórtico Principal", type: "culture" },
                { id: 94, date: "26/10", time: "13:00", name: "Monte Carlo", stage: "Centro Cervejeiro", type: "show" },
                { id: 95, date: "26/10", time: "13:00", name: "Moises Dame e Banda", stage: "Palco Oktober", type: "show" },
                { id: 96, date: "26/10", time: "14:00", name: "Feliz em Festa", stage: "Pavilhão Central", type: "show" },
                { id: 97, date: "26/10", time: "14:00", name: "DJ Dru", stage: "Palco Prosit", type: "show" },
                { id: 98, date: "26/10", time: "14:00", name: "Aula Show: Doces Alemães que Encantam", stage: "Espaço Fecomércio SESC e SENAC", type: "workshop" },
                { id: 99, date: "26/10", time: "14:30", name: "Metais em Brasa", stage: "Pórtico Principal", type: "show" },
                { id: 100, date: "26/10", time: "15:00", name: "Oficina de Jogos Germânicos", stage: "Parque", type: "entertainment" },
                { id: 101, date: "26/10", time: "15:30", name: "Banda Voga", stage: "Palco Oktober", type: "show" },
                { id: 102, date: "26/10", time: "15:30", name: "Deivinho e Banda", stage: "Palco Prosit", type: "show" },
                { id: 103, date: "26/10", time: "16:00", name: "Apresentação Teatral Polenta Show", stage: "Espaço Fecomércio SESC e SENAC", type: "culture" },
                { id: 104, date: "26/10", time: "17:00", name: "Aula Show: Receitas que Contam Histórias", stage: "Espaço Fecomércio SESC e SENAC", type: "workshop" },
                { id: 105, date: "26/10", time: "18:30", name: "Sina de Gaiteiro", stage: "Palco Oktober", type: "show" },
                { id: 106, date: "26/10", time: "19:00", name: "Terra Celta", stage: "Centro Cervejeiro", type: "show" },
                { id: 107, date: "26/10", time: "20:00", name: "Os Atuais", stage: "Pavilhão Central", type: "show" },
                { id: 108, date: "26/10", time: "20:00", name: "Cerimônia de Encerramento", stage: "Pavilhão Central", type: "special" },
                { id: 109, date: "26/10", time: "21:00", name: "Grupo Amor a Mais", stage: "Palco Oktober", type: "show" },
                { id: 110, date: "26/10", time: "Intervalos", name: "DJ Jipp", stage: "Palco Oktober", type: "show" },
                { id: 111, date: "26/10", time: "00:00", name: "Fechamento do Parque", stage: "Todo o Parque", type: "info" }
            ],

            exhibitors: [
                // Pavilhão 2
                { id: 2001, name: "Cervejaria Opa Bier", category: "cervejaria", description: "Cerveja artesanal premium de Santa Cruz do Sul", promo: "Degustação grátis na compra de 2 canecas", pavilhao: "Pavilhão 2", stand: "A1" },
                { id: 2002, name: "Doces da Vovó Gertrudes", category: "gastronomia", description: "Doces coloniais tradicionais alemães", promo: "Cuca artesanal por R$ 15", pavilhao: "Pavilhão 2", stand: "A2" },
                { id: 2003, name: "Artesanato Colonial", category: "artesanato", description: "Peças artesanais em madeira e cerâmica", promo: "10% off acima de R$ 100", pavilhao: "Pavilhão 2", stand: "A3" },
                { id: 2004, name: "Embutidos Fritz", category: "gastronomia", description: "Linguiças, salsichas e defumados artesanais", promo: "Kit degustação por R$ 25", pavilhao: "Pavilhão 2", stand: "B1" },
                { id: 2005, name: "Vinhos Vale dos Vinhedos", category: "cervejaria", description: "Vinhos e espumantes da Serra Gaúcha", promo: "Taça de espumante grátis", pavilhao: "Pavilhão 2", stand: "B2" },
                { id: 2006, name: "Moda Germânica", category: "vestuario", description: "Trajes típicos e acessórios alemães", promo: "Chapéu grátis na compra do traje", pavilhao: "Pavilhão 2", stand: "B3" },
                { id: 2007, name: "Queijos Colônia", category: "gastronomia", description: "Queijos artesanais da região", promo: "Prove antes de comprar", pavilhao: "Pavilhão 2", stand: "C1" },
                { id: 2008, name: "Mel Puro Abelha Rainha", category: "gastronomia", description: "Mel e produtos apícolas", promo: "Mel com nozes por R$ 20", pavilhao: "Pavilhão 2", stand: "C2" },
                { id: 2009, name: "Souvenirs Oktoberfest", category: "artesanato", description: "Lembranças oficiais da festa", promo: "Caneca oficial + chaveiro R$ 45", pavilhao: "Pavilhão 2", stand: "C3" },
                
                // Pavilhão 3
                { id: 3001, name: "Cervejaria Heilige", category: "cervejaria", description: "A cerveja oficial da Oktoberfest", promo: "2 chopps pelo preço de 1", pavilhao: "Pavilhão 3", stand: "D1" },
                { id: 3002, name: "Padaria Alemã Brotzeit", category: "gastronomia", description: "Pães artesanais e bretzels", promo: "Bretzel + cerveja R$ 18", pavilhao: "Pavilhão 3", stand: "D2" },
                { id: 3003, name: "Joias & Bijuterias Schmuck", category: "artesanato", description: "Joias artesanais com design alemão", promo: "15% off na segunda peça", pavilhao: "Pavilhão 3", stand: "D3" },
                { id: 3004, name: "Café Colonial Oma", category: "gastronomia", description: "Café colonial completo", promo: "Café colonial R$ 49/pessoa", pavilhao: "Pavilhão 3", stand: "E1" },
                { id: 3005, name: "Chocolates Kopenhagen", category: "gastronomia", description: "Chocolates finos e trufas", promo: "Caixa de trufas por R$ 35", pavilhao: "Pavilhão 3", stand: "E2" },
                { id: 3006, name: "Brinquedos de Madeira Hans", category: "artesanato", description: "Brinquedos artesanais em madeira", promo: "Compre 2 leve 3", pavilhao: "Pavilhão 3", stand: "E3" },
                { id: 3007, name: "Cerâmica Kunst", category: "artesanato", description: "Cerâmica decorativa e utilitária", promo: "Frete grátis acima de R$ 150", pavilhao: "Pavilhão 3", stand: "F1" },
                
                // Pavilhão 4
                { id: 4001, name: "Destilaria Schnaps", category: "cervejaria", description: "Destilados e licores artesanais", promo: "Degustação de 3 licores grátis", pavilhao: "Pavilhão 4", stand: "G1" },
                { id: 4002, name: "Cosméticos Naturais Blume", category: "artesanato", description: "Cosméticos com ingredientes naturais", promo: "Kit sabonetes por R$ 30", pavilhao: "Pavilhão 4", stand: "G2" },
                { id: 4003, name: "Conservas da Colônia", category: "gastronomia", description: "Conservas, geleias e compotas", promo: "3 potes por R$ 40", pavilhao: "Pavilhão 4", stand: "G3" },
                { id: 4004, name: "Tecelagem Frau Weber", category: "artesanato", description: "Tecidos e bordados tradicionais", promo: "Toalha de mesa bordada R$ 89", pavilhao: "Pavilhão 4", stand: "H1" },
                { id: 4005, name: "Temperos & Especiarias", category: "gastronomia", description: "Temperos importados e nacionais", promo: "Kit temperos alemães R$ 25", pavilhao: "Pavilhão 4", stand: "H2" },
                { id: 4006, name: "Velas Artesanais Licht", category: "artesanato", description: "Velas decorativas e aromáticas", promo: "Vela grande + 2 pequenas R$ 45", pavilhao: "Pavilhão 4", stand: "H3" },
                { id: 4007, name: "Erva-Mate Chimarrão Sul", category: "gastronomia", description: "Erva-mate premium e cuias", promo: "Cuia + bomba + erva R$ 65", pavilhao: "Pavilhão 4", stand: "I1" },
                { id: 4008, name: "Quadros & Molduras Rahmen", category: "artesanato", description: "Quadros decorativos temáticos", promo: "Moldura grátis na compra do quadro", pavilhao: "Pavilhão 4", stand: "I2" }
            ],

            // ========== SUBMAPAS DOS PAVILHÕES (FEIRASUL) ==========
            submaps: {
                pavilhao2: {
                    id: "pavilhao2",
                    name: "Pavilhão 2 – Feirasul",
                    image: "pavilhao2.png",
                    aspectRatio: "4/3",
                    exhibitors: [
                        { id: 2001, name: "Cervejaria Opa Bier", category: "expositor", coordinates: { x: 10, y: 20 }, description: "Cerveja artesanal premium de Santa Cruz do Sul", stand: "A1", icon: "fa-beer", promo: "Degustação grátis na compra de 2 canecas" },
                        { id: 2002, name: "Doces da Vovó Gertrudes", category: "expositor", coordinates: { x: 25, y: 20 }, description: "Doces coloniais tradicionais alemães", stand: "A2", icon: "fa-cookie", promo: "Cuca artesanal por R$ 15" },
                        { id: 2003, name: "Artesanato Colonial", category: "expositor", coordinates: { x: 40, y: 20 }, description: "Peças artesanais em madeira e cerâmica", stand: "A3", icon: "fa-paint-brush", promo: "10% off acima de R$ 100" },
                        { id: 2004, name: "Embutidos Fritz", category: "expositor", coordinates: { x: 10, y: 50 }, description: "Linguiças, salsichas e defumados artesanais", stand: "B1", icon: "fa-bacon", promo: "Kit degustação por R$ 25" },
                        { id: 2005, name: "Vinhos Vale dos Vinhedos", category: "expositor", coordinates: { x: 25, y: 50 }, description: "Vinhos e espumantes da Serra Gaúcha", stand: "B2", icon: "fa-wine-bottle", promo: "Taça de espumante grátis" },
                        { id: 2006, name: "Moda Germânica", category: "expositor", coordinates: { x: 40, y: 50 }, description: "Trajes típicos e acessórios alemães", stand: "B3", icon: "fa-tshirt", promo: "Chapéu grátis na compra do traje" },
                        { id: 2007, name: "Queijos Colônia", category: "expositor", coordinates: { x: 60, y: 35 }, description: "Queijos artesanais da região", stand: "C1", icon: "fa-cheese", promo: "Prove antes de comprar" },
                        { id: 2008, name: "Mel Puro Abelha Rainha", category: "expositor", coordinates: { x: 75, y: 35 }, description: "Mel e produtos apícolas", stand: "C2", icon: "fa-jar", promo: "Mel com nozes por R$ 20" },
                        { id: 2009, name: "Souvenirs Oktoberfest", category: "expositor", coordinates: { x: 90, y: 35 }, description: "Lembranças oficiais da festa", stand: "C3", icon: "fa-gift", promo: "Caneca oficial + chaveiro R$ 45" },
                        { id: 2010, name: "Banheiro", category: "wc", coordinates: { x: 95, y: 90 }, description: "Banheiro do pavilhão", stand: "", icon: "fa-restroom" },
                        { id: 2011, name: "Entrada", category: "gate", coordinates: { x: 50, y: 95 }, description: "Entrada do pavilhão", stand: "", icon: "fa-door-open" }
                    ]
                },
                pavilhao3: {
                    id: "pavilhao3",
                    name: "Pavilhão 3 – Feirasul",
                    image: "pavilhao3.png",
                    aspectRatio: "4/3",
                    exhibitors: [
                        { id: 3001, name: "Cervejaria Heilige", category: "expositor", coordinates: { x: 15, y: 25 }, description: "A cerveja oficial da Oktoberfest", stand: "D1", icon: "fa-beer", promo: "2 chopps pelo preço de 1" },
                        { id: 3002, name: "Padaria Alemã Brotzeit", category: "expositor", coordinates: { x: 35, y: 25 }, description: "Pães artesanais e bretzels", stand: "D2", icon: "fa-bread-slice", promo: "Bretzel + cerveja R$ 18" },
                        { id: 3003, name: "Joias & Bijuterias Schmuck", category: "expositor", coordinates: { x: 55, y: 25 }, description: "Joias artesanais com design alemão", stand: "D3", icon: "fa-gem", promo: "15% off na segunda peça" },
                        { id: 3004, name: "Café Colonial Oma", category: "expositor", coordinates: { x: 15, y: 55 }, description: "Café colonial completo", stand: "E1", icon: "fa-coffee", promo: "Café colonial R$ 49/pessoa" },
                        { id: 3005, name: "Chocolates Kopenhagen", category: "expositor", coordinates: { x: 35, y: 55 }, description: "Chocolates finos e trufas", stand: "E2", icon: "fa-candy-cane", promo: "Caixa de trufas por R$ 35" },
                        { id: 3006, name: "Brinquedos de Madeira Hans", category: "expositor", coordinates: { x: 55, y: 55 }, description: "Brinquedos artesanais em madeira", stand: "E3", icon: "fa-puzzle-piece", promo: "Compre 2 leve 3" },
                        { id: 3007, name: "Cerâmica Kunst", category: "expositor", coordinates: { x: 75, y: 40 }, description: "Cerâmica decorativa e utilitária", stand: "F1", icon: "fa-vase", promo: "Frete grátis acima de R$ 150" },
                        { id: 3008, name: "Banheiro", category: "wc", coordinates: { x: 90, y: 85 }, description: "Banheiro do pavilhão", stand: "", icon: "fa-restroom" },
                        { id: 3009, name: "Entrada", category: "gate", coordinates: { x: 50, y: 95 }, description: "Entrada do pavilhão", stand: "", icon: "fa-door-open" }
                    ]
                },
                pavilhao4: {
                    id: "pavilhao4",
                    name: "Pavilhão 4 – Feirasul",
                    image: "pavilhao4.png",
                    aspectRatio: "4/3",
                    exhibitors: [
                        { id: 4001, name: "Destilaria Schnaps", category: "expositor", coordinates: { x: 12, y: 30 }, description: "Destilados e licores artesanais", stand: "G1", icon: "fa-wine-glass", promo: "Degustação de 3 licores grátis" },
                        { id: 4002, name: "Cosméticos Naturais Blume", category: "expositor", coordinates: { x: 30, y: 30 }, description: "Cosméticos com ingredientes naturais", stand: "G2", icon: "fa-leaf", promo: "Kit sabonetes por R$ 30" },
                        { id: 4003, name: "Conservas da Colônia", category: "expositor", coordinates: { x: 48, y: 30 }, description: "Conservas, geleias e compotas", stand: "G3", icon: "fa-jar", promo: "3 potes por R$ 40" },
                        { id: 4004, name: "Tecelagem Frau Weber", category: "expositor", coordinates: { x: 12, y: 60 }, description: "Tecidos e bordados tradicionais", stand: "H1", icon: "fa-scroll", promo: "Toalha de mesa bordada R$ 89" },
                        { id: 4005, name: "Temperos & Especiarias", category: "expositor", coordinates: { x: 30, y: 60 }, description: "Temperos importados e nacionais", stand: "H2", icon: "fa-pepper-hot", promo: "Kit temperos alemães R$ 25" },
                        { id: 4006, name: "Velas Artesanais Licht", category: "expositor", coordinates: { x: 48, y: 60 }, description: "Velas decorativas e aromáticas", stand: "H3", icon: "fa-fire", promo: "Vela grande + 2 pequenas R$ 45" },
                        { id: 4007, name: "Erva-Mate Chimarrão Sul", category: "expositor", coordinates: { x: 70, y: 45 }, description: "Erva-mate premium e cuias", stand: "I1", icon: "fa-mug-hot", promo: "Cuia + bomba + erva R$ 65" },
                        { id: 4008, name: "Quadros & Molduras Rahmen", category: "expositor", coordinates: { x: 88, y: 45 }, description: "Quadros decorativos temáticos", stand: "I2", icon: "fa-image", promo: "Moldura grátis na compra do quadro" },
                        { id: 4009, name: "Banheiro", category: "wc", coordinates: { x: 92, y: 88 }, description: "Banheiro do pavilhão", stand: "", icon: "fa-restroom" },
                        { id: 4010, name: "Entrada", category: "gate", coordinates: { x: 50, y: 95 }, description: "Entrada do pavilhão", stand: "", icon: "fa-door-open" }
                    ]
                }
            },

            // ========== SISTEMA DE NAVEGAÇÃO COM CAMINHOS ==========
            
            // Caminhos do parque - Atualizado em 02/12/2025, 05:17:40
            // Total: 9 caminhos, 55 pontos
            parkPaths: [
                // Caminho 1 (14 pontos)
                [
                    { x: 62.1, y: 74.3 },
                    { x: 61.9, y: 68.5 },
                    { x: 57.4, y: 64.3 },
                    { x: 52.7, y: 67 },
                    { x: 51.6, y: 58.6 },
                    { x: 51.8, y: 38.8 },
                    { x: 59.2, y: 41.9 },
                    { x: 66.6, y: 40.3 },
                    { x: 67.3, y: 57.5 },
                    { x: 70.6, y: 56.9 },
                    { x: 71.3, y: 65.9 },
                    { x: 66.8, y: 65.6 },
                    { x: 67.2, y: 71.8 },
                    { x: 83.2, y: 71.5 }
                ],
                // Caminho 2 (6 pontos)
                [
                    { x: 40.8, y: 75.4 },
                    { x: 46.8, y: 72.8 },
                    { x: 48.9, y: 70.8 },
                    { x: 48.4, y: 63.8 },
                    { x: 47.8, y: 57.8 },
                    { x: 51.7, y: 57.1 }
                ],
                // Caminho 3 (4 pontos)
                [
                    { x: 47.5, y: 56.4 },
                    { x: 43, y: 57.1 },
                    { x: 43.6, y: 37.9 },
                    { x: 32.7, y: 37.8 }
                ],
                // Caminho 4 (5 pontos)
                [
                    { x: 52.3, y: 39.4 },
                    { x: 51.2, y: 36.2 },
                    { x: 47.9, y: 30.2 },
                    { x: 50.1, y: 23.3 },
                    { x: 49.4, y: 15 }
                ],
                // Caminho 5 (11 pontos)
                [
                    { x: 51.1, y: 35.9 },
                    { x: 43.8, y: 35.1 },
                    { x: 43.6, y: 28 },
                    { x: 34.5, y: 28.6 },
                    { x: 34.2, y: 23.6 },
                    { x: 24.4, y: 20.2 },
                    { x: 34, y: 21 },
                    { x: 36.5, y: 20.4 },
                    { x: 40.2, y: 18.4 },
                    { x: 44.9, y: 14.8 },
                    { x: 52.2, y: 4.9 }
                ],
                // Caminho 6 (3 pontos)
                [
                    { x: 47.9, y: 30.2 },
                    { x: 50.4, y: 27.4 },
                    { x: 54.5, y: 27.6 }
                ],
                // Caminho 7 (7 pontos)
                [
                    { x: 66.8, y: 40.8 },
                    { x: 70.3, y: 38.1 },
                    { x: 85.5, y: 44.1 },
                    { x: 87, y: 52.8 },
                    { x: 81.1, y: 57.2 },
                    { x: 76.7, y: 55.3 },
                    { x: 72.6, y: 50.6 }
                ],
                // Caminho 8 (3 pontos)
                [
                    { x: 82.8, y: 64.9 },
                    { x: 82.2, y: 59.6 }
                ],
                // Caminho 9 (2 pontos)
                [
                    { x: 56.9, y: 73.1 },
                    { x: 67.7, y: 73.8 }
                ]
            ],

            // Nós do grafo de navegação (todos os pontos únicos dos caminhos)
            navNodes: [],
            
            // Arestas do grafo (conexões entre nós)
            navEdges: [],

            // Inicializa o grafo de navegação a partir dos caminhos
            initNavigationGraph() {
                const self = this;
                self.navNodes = [];
                self.navEdges = [];
                
                const nodeMap = new Map(); // Para evitar duplicatas
                const MERGE_THRESHOLD = 5; // Pontos a menos de 5% são considerados o mesmo nó
                
                // Função auxiliar para calcular distância
                const calcDist = (p1, p2) => {
                    return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
                };
                
                // Função para adicionar aresta (evitando duplicatas)
                const addEdge = (node1, node2) => {
                    if (node1.id === node2.id) return;
                    const exists = self.navEdges.some(e => 
                        (e.from === node1.id && e.to === node2.id) ||
                        (e.from === node2.id && e.to === node1.id)
                    );
                    if (!exists) {
                        self.navEdges.push({
                            from: node1.id,
                            to: node2.id,
                            distance: calcDist(node1, node2)
                        });
                    }
                };
                
                // Função para encontrar ou criar nó
                const getOrCreateNode = (x, y) => {
                    // Procura nó existente próximo
                    for (const [key, node] of nodeMap) {
                        if (calcDist(node, { x, y }) < MERGE_THRESHOLD) {
                            return node;
                        }
                    }
                    // Cria novo nó
                    const id = `n${nodeMap.size + 1}`;
                    const node = { id, x, y };
                    nodeMap.set(id, node);
                    self.navNodes.push(node);
                    return node;
                };
                
                // Processa cada caminho
                self.parkPaths.forEach((path, pathIndex) => {
                    let prevNode = null;
                    
                    path.forEach((point, pointIndex) => {
                        const node = getOrCreateNode(point.x, point.y);
                        
                        // Cria aresta com o ponto anterior do mesmo caminho
                        if (prevNode) {
                            addEdge(prevNode, node);
                        }
                        prevNode = node;
                    });
                });
                
                // IMPORTANTE: Conectar nós próximos de caminhos diferentes
                // Isso garante que os caminhos formem um grafo conectado
                const CONNECT_THRESHOLD = 8; // Conecta nós a menos de 8% de distância
                for (let i = 0; i < self.navNodes.length; i++) {
                    for (let j = i + 1; j < self.navNodes.length; j++) {
                        const dist = calcDist(self.navNodes[i], self.navNodes[j]);
                        if (dist < CONNECT_THRESHOLD) {
                            addEdge(self.navNodes[i], self.navNodes[j]);
                        }
                    }
                }
                
                console.log(`[Navigation] Graph initialized: ${self.navNodes.length} nodes, ${self.navEdges.length} edges`);
                
                // Debug: verificar conectividade
                const connectivity = self.checkConnectivity();
                console.log(`[Navigation] Graph connectivity: ${connectivity.connected ? 'CONNECTED' : 'DISCONNECTED'}`);
                if (!connectivity.connected) {
                    console.warn('[Navigation] Disconnected components:', connectivity.components);
                }
            },
            
            // Verifica se o grafo está conectado (BFS)
            checkConnectivity() {
                if (this.navNodes.length === 0) return { connected: true, components: 0 };
                
                const visited = new Set();
                const components = [];
                
                for (const startNode of this.navNodes) {
                    if (visited.has(startNode.id)) continue;
                    
                    // BFS a partir deste nó
                    const component = [];
                    const queue = [startNode.id];
                    visited.add(startNode.id);
                    
                    while (queue.length > 0) {
                        const current = queue.shift();
                        component.push(current);
                        
                        for (const neighbor of this.getNeighbors(current)) {
                            if (!visited.has(neighbor.id)) {
                                visited.add(neighbor.id);
                                queue.push(neighbor.id);
                            }
                        }
                    }
                    components.push(component);
                }
                
                return {
                    connected: components.length === 1,
                    components: components.length,
                    sizes: components.map(c => c.length)
                };
            },

            // Calcula distância entre dois pontos
            calculateDistance(p1, p2) {
                return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
            },

            // Encontra o nó mais próximo de uma coordenada
            findNearestNode(x, y) {
                let nearest = null;
                let minDist = Infinity;
                
                for (const node of this.navNodes) {
                    const dist = this.calculateDistance({ x, y }, node);
                    if (dist < minDist) {
                        minDist = dist;
                        nearest = node;
                    }
                }
                return nearest;
            },

            // Encontra o ponto mais próximo em qualquer segmento de caminho
            findNearestPointOnPath(x, y) {
                let bestPoint = null;
                let minDist = Infinity;
                let bestSegment = null;
                
                for (const path of this.parkPaths) {
                    for (let i = 0; i < path.length - 1; i++) {
                        const p1 = path[i];
                        const p2 = path[i + 1];
                        
                        // Projeta o ponto no segmento
                        const projected = this.projectPointOnSegment(x, y, p1, p2);
                        const dist = this.calculateDistance({ x, y }, projected);
                        
                        if (dist < minDist) {
                            minDist = dist;
                            bestPoint = projected;
                            bestSegment = { p1, p2 };
                        }
                    }
                }
                
                return { point: bestPoint, distance: minDist, segment: bestSegment };
            },

            // Projeta um ponto em um segmento de reta
            projectPointOnSegment(px, py, p1, p2) {
                const dx = p2.x - p1.x;
                const dy = p2.y - p1.y;
                const len2 = dx * dx + dy * dy;
                
                if (len2 === 0) return { x: p1.x, y: p1.y };
                
                let t = ((px - p1.x) * dx + (py - p1.y) * dy) / len2;
                t = Math.max(0, Math.min(1, t));
                
                return {
                    x: p1.x + t * dx,
                    y: p1.y + t * dy
                };
            },

            // Obtém nó por ID
            getNode(id) {
                return this.navNodes.find(n => n.id === id);
            },

            // Obtém vizinhos de um nó
            getNeighbors(nodeId) {
                const neighbors = [];
                for (const edge of this.navEdges) {
                    if (edge.from === nodeId) {
                        neighbors.push({ id: edge.to, distance: edge.distance });
                    } else if (edge.to === nodeId) {
                        neighbors.push({ id: edge.from, distance: edge.distance });
                    }
                }
                return neighbors;
            },

            // Algoritmo A* para encontrar caminho
            findPath(startId, endId) {
                console.log('[Navigation] findPath called:', startId, '->', endId);
                
                const start = this.getNode(startId);
                const end = this.getNode(endId);
                if (!start || !end) {
                    console.warn('[Navigation] Start or end node not found:', startId, endId);
                    return null;
                }

                // Debug: mostrar vizinhos do nó inicial
                const startNeighbors = this.getNeighbors(startId);
                console.log('[Navigation] Start node neighbors:', startNeighbors);

                // Usar objeto para melhor performance
                const openSet = {};
                openSet[startId] = true;
                const closedSet = {};
                const cameFrom = {};
                
                const gScore = {};
                gScore[startId] = 0;
                
                const fScore = {};
                fScore[startId] = this.calculateDistance(start, end);

                let iterations = 0;
                const maxIterations = 500;

                const getOpenSetSize = () => Object.keys(openSet).length;

                while (getOpenSetSize() > 0 && iterations < maxIterations) {
                    iterations++;
                    
                    // Encontra nó com menor fScore no openSet
                    let current = null;
                    let lowestF = Infinity;
                    for (const id in openSet) {
                        const f = fScore[id] !== undefined ? fScore[id] : Infinity;
                        if (f < lowestF) {
                            lowestF = f;
                            current = id;
                        }
                    }

                    if (!current) {
                        console.warn('[Navigation] No current node found');
                        break;
                    }

                    if (current === endId) {
                        // Reconstrói o caminho
                        const path = [current];
                        while (cameFrom[current]) {
                            current = cameFrom[current];
                            path.unshift(current);
                        }
                        console.log(`[Navigation] Path found in ${iterations} iterations:`, path);
                        return path.map(id => this.getNode(id));
                    }

                    // Move current do openSet para closedSet
                    delete openSet[current];
                    closedSet[current] = true;
                    
                    const neighbors = this.getNeighbors(current);
                    for (const neighbor of neighbors) {
                        // Ignora vizinhos já processados
                        if (closedSet[neighbor.id]) continue;
                        
                        const tentativeG = (gScore[current] || 0) + neighbor.distance;
                        
                        // Se não está no openSet, adiciona
                        if (!openSet[neighbor.id]) {
                            openSet[neighbor.id] = true;
                        } else if (tentativeG >= (gScore[neighbor.id] || Infinity)) {
                            // Não é um caminho melhor
                            continue;
                        }

                        // Este é o melhor caminho até agora
                        cameFrom[neighbor.id] = current;
                        gScore[neighbor.id] = tentativeG;
                        const neighborNode = this.getNode(neighbor.id);
                        if (neighborNode) {
                            fScore[neighbor.id] = tentativeG + this.calculateDistance(neighborNode, end);
                        }
                    }
                }

                console.warn(`[Navigation] No path found after ${iterations} iterations. OpenSet size: ${getOpenSetSize()}`);
                // Debug: mostrar estado final
                console.log('[Navigation] Closed set size:', Object.keys(closedSet).length);
                return null;
            },

            // Calcula distância total de um caminho
            calculatePathDistance(path) {
                if (!path || path.length < 2) return 0;
                let total = 0;
                for (let i = 0; i < path.length - 1; i++) {
                    total += this.calculateDistance(path[i], path[i + 1]);
                }
                return total;
            },

            // Converte distância do mapa para metros (estimativa)
            distanceToMeters(mapDistance) {
                // Estimativa: o parque tem aproximadamente 400m de comprimento
                // 100% do mapa = ~400m, então 1% = 4m
                return Math.round(mapDistance * 4);
            },

            // Estima tempo de caminhada (em minutos)
            estimateWalkTime(meters) {
                // Velocidade média de caminhada: 80m/min (4.8 km/h)
                return Math.max(1, Math.ceil(meters / 80));
            }
        };

// Inicializa grafo de navegação
DataService.initNavigationGraph();

// App State
const AppState = {
            currentScreen: 'map',
            currentFilter: 'all',
            currentDate: '23/10',
            currentStageFilter: 'all',
            currentCategoryFilter: 'all',
            searchQuery: '',
            mapSearchQuery: '', // Filtro de busca do mapa
            favorites: new Set(),
            darkMode: false, // Dark mode state
            // Submapa (pavilhões)
            currentSubmap: null, // null = mapa principal, 'pavilhao2', 'pavilhao3', 'pavilhao4'
            // Zoom and pan state
            zoom: 0.7,
            minZoom: 0.5,
            maxZoom: 4,
            panX: 0,
            panY: 0,
            isPanning: false,
            startX: 0,
            startY: 0,
            lastPanX: 0,
            lastPanY: 0,
            // Drag detection
            wasDragging: false,
            dragStartX: 0,
            dragStartY: 0,
            dragThreshold: 5, // pixels mínimos para considerar arraste
            // Debug mode para desenhar caminhos
            debugMode: false,
            debugPaths: [], // Array de caminhos: [{points: [{x, y}, {x, y}, ...]}, ...]
            debugCurrentPath: null, // Caminho sendo desenhado atualmente
            debugLastPoint: null, // Último ponto clicado
            // Navigation state
            isNavigating: false,
            navigationPath: null,
            navigationDestination: null,
            userPosition: { x: 61.8, y: 76 } // Posição inicial: entrada principal
        };

// UI Controller
const UIController = {
    _initialized: false,
    init(root = document) {
        if (this._initialized) return;
        this._initialized = true;
        this.root = root || document;
        this.cacheElements(this.root);
        // debug: report found elements
        try {
            console.info('[OktoberMap] init - checking DOM elements');
            const elNames = Object.keys(this.elements || {});
            elNames.forEach(name => {
                const el = this.elements[name];
                console.debug(`[OktoberMap] element ${name}:`, el ? 'FOUND' : 'MISSING', el || '');
            });
        } catch (err) {
            console.warn('[OktoberMap] init - debug check failed', err);
        }
        this.bindEvents();
        this.hideLoading();
        this.render();
    },

    cacheElements(root) {
        // prefer scoped queries inside the provided root element; fallback to document
        const q = (sel) => (root && root.querySelector(sel)) || document.querySelector(sel);
        this.elements = {
            loading: q('#loading'),
            mainContent: q('#main-content'),
            mapContainer: q('#map-container'),
            mapViewport: q('#map-viewport'),
            scheduleContainer: q('#schedule-container'),
            exhibitorsContainer: q('#exhibitors-container'),
            favoritesContainer: q('#favorites-container'),
            favoritesList: q('#favorites-list'),
            favoritesCount: q('#favorites-count'),
            favoritesEmpty: q('#favorites-empty'),
            locationModal: q('#location-modal'),
            map: q('#oktober-map'),
            eventsList: q('#events-list'),
            dateFilters: q('#date-filters'),
            exhibitorsGrid: q('#exhibitors-grid'),
            searchExhibitors: q('#search-exhibitors'),
            stageFilter: q('#stage-filter'),
            // locateBtn: q('#locate-btn'),
            zoomInBtn: q('#zoom-in-btn'),
            zoomOutBtn: q('#zoom-out-btn'),
            zoomResetBtn: q('#zoom-reset-btn'),
            debugModeBtn: q('#debug-mode-btn'),
            darkModeBtn: q('#dark-mode-btn'),
            // Map search elements
            mapSearchBtn: q('#map-search-btn'),
            mapSearchOverlay: q('#map-search-overlay'),
            mapSearchInput: q('#map-search-input'),
            mapSearchResults: q('#map-search-results')
        };
    },

            bindEvents() {
                // Navigation buttons (scoped)
                (this.root || document).querySelectorAll('.nav-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const screen = e.currentTarget.dataset.screen;
                        this.switchScreen(screen);
                    });
                });

                // Filter buttons (scoped)
                (this.root || document).querySelectorAll('.filter-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const filter = e.currentTarget.dataset.filter;
                        this.setFilter(filter);
                    });
                });

                // Category buttons (scoped)
                (this.root || document).querySelectorAll('.cat-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        (this.root || document).querySelectorAll('.cat-btn').forEach(b => {
                            b.classList.remove('active', 'bg-oktober-primary', 'text-white');
                            b.classList.add('bg-gray-100', 'text-gray-700');
                        });
                        e.currentTarget.classList.add('active', 'bg-oktober-primary', 'text-white');
                        e.currentTarget.classList.remove('bg-gray-100', 'text-gray-700');
                        AppState.currentCategoryFilter = e.currentTarget.dataset.category || 'all';
                        this.renderExhibitors();
                    });
                });

                // Date buttons (delegation)
                const dateFilters = this.elements.dateFilters;
                if (dateFilters) {
                    dateFilters.addEventListener('click', (e) => {
                        const btn = e.target.closest('.date-btn');
                        if (!btn) return;
                        
                        // Update UI classes
                        dateFilters.querySelectorAll('.date-btn').forEach(b => {
                            b.classList.remove('active', 'bg-oktober-primary', 'text-white');
                            b.classList.add('bg-gray-100', 'text-gray-700');
                        });
                        
                        btn.classList.add('active', 'bg-oktober-primary', 'text-white');
                        btn.classList.remove('bg-gray-100', 'text-gray-700');
                        
                        AppState.currentDate = btn.dataset.date;
                        this.renderSchedule();
                    });
                }

                // Search
                if (this.elements.searchExhibitors) {
                    this.elements.searchExhibitors.addEventListener('input', (e) => {
                        AppState.searchQuery = e.target.value.toLowerCase();
                        this.renderExhibitors();
                    });
                }

                // Stage filter
                if (this.elements.stageFilter) {
                    this.elements.stageFilter.addEventListener('change', (e) => {
                        AppState.currentStageFilter = e.target.value;
                        this.renderSchedule();
                    });
                }

                // Locate button
                if (this.elements.locateBtn) {
                    this.elements.locateBtn.addEventListener('click', () => {
                        this.showNotification('Localização ativada!');
                    });
                }

                // Favorite button in modal (scoped)
                const favBtn = (this.root || document).querySelector('.favorite-btn');
                // Zoom controls
                if (this.elements.zoomInBtn) {
                    this.elements.zoomInBtn.addEventListener('click', () => this.zoomIn());
                }
                if (this.elements.zoomOutBtn) {
                    this.elements.zoomOutBtn.addEventListener('click', () => this.zoomOut());
                }
                if (this.elements.zoomResetBtn) {
                    this.elements.zoomResetBtn.addEventListener('click', () => this.zoomReset());
                }

                // Map search
                if (this.elements.mapSearchBtn) {
                    this.elements.mapSearchBtn.addEventListener('click', () => this.openMapSearch());
                }
                if (this.elements.mapSearchInput) {
                    this.elements.mapSearchInput.addEventListener('input', (e) => {
                        this.searchMap(e.target.value);
                    });
                    // Enter aplica o filtro no mapa
                    this.elements.mapSearchInput.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter') {
                            const query = e.target.value.trim();
                            if (query) {
                                this.applyMapSearchFilter(query);
                            }
                        } else if (e.key === 'Escape') {
                            this.closeMapSearch();
                        }
                    });
                }

                // Debug mode button
                if (this.elements.debugModeBtn) {
                    this.elements.debugModeBtn.addEventListener('click', () => this.toggleDebugMode());
                }

                // Dark mode button
                if (this.elements.darkModeBtn) {
                    this.elements.darkModeBtn.addEventListener('click', () => this.toggleDarkMode());
                }
                // Init dark mode from localStorage
                this.initDarkMode();

                // Setup pan and zoom
                if (this.elements.mapViewport) {
                    this.setupPanZoom();
                }
            },

            setupPanZoom() {
                const viewport = this.elements.mapViewport;
                if (!viewport) return;

                // Estado do pan/zoom
                let isPanning = false;
                let startX = 0;
                let startY = 0;
                let lastPanX = 0;
                let lastPanY = 0;
                
                // Para pinch zoom
                let initialDistance = 0;
                let initialZoom = 1;
                const pointers = new Map();

                // Mouse wheel zoom
                viewport.addEventListener('wheel', (e) => {
                    e.preventDefault();
                    const zoomAmount = e.deltaY < 0 ? 0.2 : -0.2;
                    if (zoomAmount > 0) {
                        this.zoomIn(0.2);
                    } else {
                        this.zoomOut(0.2);
                    }
                }, { passive: false });

                // Pointer events (unifica mouse e touch)
                viewport.addEventListener('pointerdown', (e) => {
                    // Ignora se clicou em pin
                    if (e.target.closest('.pin')) {
                        return;
                    }
                    
                    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
                    
                    if (pointers.size === 1) {
                        // Início do pan com 1 dedo/mouse
                        isPanning = true;
                        startX = e.clientX;
                        startY = e.clientY;
                        lastPanX = AppState.panX;
                        lastPanY = AppState.panY;
                        // Só captura se não for em pin
                        viewport.setPointerCapture(e.pointerId);
                        if (this.elements.map) {
                            this.elements.map.style.cursor = 'grabbing';
                        }
                    } else if (pointers.size === 2) {
                        // Início do pinch zoom com 2 dedos
                        isPanning = false;
                        const pts = Array.from(pointers.values());
                        initialDistance = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
                        initialZoom = AppState.zoom;
                    }
                }, { capture: false });

                viewport.addEventListener('pointermove', (e) => {
                    if (!pointers.has(e.pointerId)) return;
                    
                    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
                    
                    if (pointers.size === 1 && isPanning) {
                        // Pan com 1 dedo/mouse
                        const deltaX = e.clientX - startX;
                        const deltaY = e.clientY - startY;
                        
                        AppState.panX = lastPanX + deltaX;
                        AppState.panY = lastPanY + deltaY;
                        this.constrainPan();
                        this.applyTransform();
                    } else if (pointers.size === 2) {
                        // Pinch zoom com 2 dedos
                        const pts = Array.from(pointers.values());
                        const currentDistance = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
                        
                        if (initialDistance > 0) {
                            const scale = currentDistance / initialDistance;
                            AppState.zoom = Math.max(AppState.minZoom, Math.min(AppState.maxZoom, initialZoom * scale));
                            this.constrainPan();
                            this.applyTransform();
                        }
                    }
                });

                const endPointer = (e) => {
                    pointers.delete(e.pointerId);
                    
                    if (pointers.size === 0) {
                        isPanning = false;
                        if (this.elements.map) {
                            this.elements.map.style.cursor = 'grab';
                        }
                    } else if (pointers.size === 1) {
                        // Voltou para 1 dedo, reinicia o pan
                        const remaining = Array.from(pointers.entries())[0];
                        isPanning = true;
                        startX = remaining[1].x;
                        startY = remaining[1].y;
                        lastPanX = AppState.panX;
                        lastPanY = AppState.panY;
                    }
                    
                    initialDistance = 0;
                };

                viewport.addEventListener('pointerup', endPointer);
                viewport.addEventListener('pointercancel', endPointer);
                viewport.addEventListener('pointerleave', (e) => {
                    if (pointers.has(e.pointerId)) {
                        endPointer(e);
                    }
                });

                // Previne comportamentos padrão do touch
                viewport.style.touchAction = 'none';
            },

            switchScreen(screen) {
                AppState.currentScreen = screen;
                
                // Update navigation buttons
                (this.root || document).querySelectorAll('.nav-btn').forEach(btn => {
                    btn.classList.remove('active', 'text-oktober-primary', 'bg-oktober-primary/10');
                    btn.classList.add('text-oktober-brown');
                });
                
                const activeBtn = (this.root || document).querySelector(`[data-screen="${screen}"]`);
                if (activeBtn) {
                    activeBtn.classList.add('active', 'text-oktober-primary', 'bg-oktober-primary/10');
                    activeBtn.classList.remove('text-oktober-brown');
                }
                
                // Hide all screens
                if (this.elements.mapContainer) this.elements.mapContainer.classList.add('hidden');
                if (this.elements.scheduleContainer) this.elements.scheduleContainer.classList.add('hidden');
                if (this.elements.exhibitorsContainer) this.elements.exhibitorsContainer.classList.add('hidden');
                if (this.elements.favoritesContainer) this.elements.favoritesContainer.classList.add('hidden');
                
                // Show current screen
                switch(screen) {
                    case 'map':
                        if (this.elements.mapContainer) this.elements.mapContainer.classList.remove('hidden');
                        this.renderMap();
                        break;
                    case 'schedule':
                        if (this.elements.scheduleContainer) this.elements.scheduleContainer.classList.remove('hidden');
                        this.renderSchedule();
                        break;
                    case 'exhibitors':
                        if (this.elements.exhibitorsContainer) this.elements.exhibitorsContainer.classList.remove('hidden');
                        this.renderExhibitors();
                        break;
                    case 'favorites':
                        if (this.elements.favoritesContainer) this.elements.favoritesContainer.classList.remove('hidden');
                        this.renderFavorites();
                        break;
                }
            },

            setFilter(filter) {
                AppState.currentFilter = filter;
                
                // Update filter buttons
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active', 'bg-gradient-to-r', 'from-oktober-primary', 'to-oktober-accent', 'text-white', 'shadow-sm');
                    btn.classList.add('bg-white', 'text-gray-700');
                });
                
                const activeBtn = document.querySelector(`[data-filter="${filter}"]`);
                if (activeBtn) {
                    activeBtn.classList.add('active', 'bg-gradient-to-r', 'from-oktober-primary', 'to-oktober-accent', 'text-white', 'shadow-sm');
                    activeBtn.classList.remove('bg-white', 'text-gray-700');
                }
                
                this.renderMap();
            },

            render() {
                console.debug('[OktoberMap] render - AppState snapshot:', AppState);
                this.renderMap();
                this.renderSchedule();
                this.renderExhibitors();
                // Define zoom inicial baseado no dispositivo (mobile = 1, desktop = 0.7)
                const isMobile = window.innerWidth <= 768;
                AppState.zoom = isMobile ? 1 : 0.7;
                // Aplica o zoom inicial
                this.applyTransform();
                this.updatePinSizes();
            },

            renderMap() {
                // Decide se renderiza mapa principal ou submapa
                if (AppState.currentSubmap) {
                    this.renderSubmap(AppState.currentSubmap);
                } else {
                    this.renderMainMap();
                }
            },

            renderMainMap() {
                try {
                    const map = this.elements.map;
                    console.debug('[OktoberMap] renderMainMap - map element:', map);
                    if (!map) {
                        console.warn('[OktoberMap] renderMainMap - map element missing, aborting');
                        return;
                    }
                    map.innerHTML = '';

                    // Restaura imagem do mapa principal
                    map.style.backgroundImage = "url('mapa-oktoberfest2.png')";
                    map.style.aspectRatio = "950/471";
                    // Cor de fundo baseada no tema (claro/escuro)
                    map.style.backgroundColor = AppState.darkMode ? "#141C2F" : "#FBF7F0";
                    map.classList.remove('submap-grid');

                    // Esconde botão de voltar
                    this.hideBackButton();

                    // Mostra filtros e top bar do mapa principal
                    const filterBar = document.getElementById('filter-bar');
                    if (filterBar) filterBar.classList.remove('hidden');
                    
                    const topNav = this.elements.mapContainer?.querySelector('nav');
                    if (topNav) topNav.classList.remove('hidden');

                    if (!Array.isArray(DataService.locations)) {
                        console.warn('[OktoberMap] renderMainMap - DataService.locations is not an array', DataService.locations);
                    }

                    // Primeiro filtra por categoria
                    let filteredLocations = AppState.currentFilter === 'all'
                        ? (DataService.locations || [])
                        : (DataService.locations || []).filter(loc => loc.category === AppState.currentFilter);

                    // Depois filtra por busca textual (se houver)
                    if (AppState.mapSearchQuery) {
                        const query = AppState.mapSearchQuery.toLowerCase();
                        filteredLocations = filteredLocations.filter(loc => 
                            loc.name.toLowerCase().includes(query) ||
                            (loc.subtitle && loc.subtitle.toLowerCase().includes(query)) ||
                            (loc.description && loc.description.toLowerCase().includes(query)) ||
                            (loc.address && loc.address.toLowerCase().includes(query))
                        );
                    }

                    let pinCount = 0;
                    filteredLocations.forEach(location => {
                        const pin = document.createElement('div');
                        pin.className = 'pin';
                        pin.style.left = `${location.coordinates.x}%`;
                        pin.style.top = `${location.coordinates.y}%`;
                        pin.dataset.locationId = location.id;

                        const icon = document.createElement('div');
                        icon.className = `pin-icon pin-${location.category}`;
                        // Adiciona indicador visual para pins com submapa
                        if (location.hasSubmap) {
                            icon.classList.add('has-submap');
                        }
                        icon.innerHTML = `<i class="fas ${location.icon}"></i>`;

                        pin.appendChild(icon);
                        
                        // Click no pin
                        pin.addEventListener('click', (e) => {
                            e.stopPropagation();
                            if (location.hasSubmap) {
                                // Mostra modal com opções: Como Chegar ou Entrar
                                this.showPavilionModal(location);
                            } else {
                                this.showLocationModal(location);
                            }
                        });

                        map.appendChild(pin);
                        pinCount++;
                    });

                    console.info('[OktoberMap] renderMainMap - pins added:', pinCount);
                    this.updatePinSizes();
                } catch (err) {
                    console.error('[OktoberMap] renderMainMap error', err);
                }
            },

            openSubmap(submapId) {
                const submap = DataService.submaps[submapId];
                if (!submap) {
                    console.warn('[OktoberMap] openSubmap - submap not found:', submapId);
                    return;
                }

                // Reset zoom/pan para o submapa
                AppState.zoom = 1;
                AppState.panX = 0;
                AppState.panY = 0;
                this.applyTransform();

                // Define submapa atual
                AppState.currentSubmap = submapId;
                this.renderSubmap(submapId);
            },

            renderSubmap(submapId) {
                try {
                    const submap = DataService.submaps[submapId];
                    if (!submap) return;

                    const map = this.elements.map;
                    if (!map) return;
                    map.innerHTML = '';

                    // Atualiza imagem do mapa para o pavilhão
                    // Se não tiver imagem, usa um fundo baseado no tema
                    map.style.backgroundImage = `url('${submap.image}')`;
                    map.style.aspectRatio = submap.aspectRatio || "4/3";
                    map.style.backgroundColor = AppState.darkMode ? "#141C2F" : "#FBF7F0";
                    map.classList.add('submap-grid');

                    // Esconde filtros e top bar do mapa principal
                    const filterBar = document.getElementById('filter-bar');
                    if (filterBar) filterBar.classList.add('hidden');
                    
                    const topNav = this.elements.mapContainer?.querySelector('nav');
                    if (topNav) topNav.classList.add('hidden');

                    // Mostra botão de voltar
                    this.showBackButton(submap.name);

                    // Renderiza expositores do pavilhão
                    let pinCount = 0;
                    (submap.exhibitors || []).forEach(exhibitor => {
                        const pin = document.createElement('div');
                        pin.className = 'pin';
                        pin.style.left = `${exhibitor.coordinates.x}%`;
                        pin.style.top = `${exhibitor.coordinates.y}%`;
                        pin.dataset.exhibitorId = exhibitor.id;

                        const icon = document.createElement('div');
                        icon.className = `pin-icon pin-${exhibitor.category}`;
                        icon.innerHTML = `<i class="fas ${exhibitor.icon}"></i>`;

                        // Label do stand
                        if (exhibitor.stand) {
                            const label = document.createElement('div');
                            label.className = 'pin-label';
                            label.textContent = exhibitor.stand;
                            pin.appendChild(label);
                        }

                        pin.appendChild(icon);
                        
                        // Click no expositor
                        pin.addEventListener('click', (e) => {
                            e.stopPropagation();
                            this.showExhibitorModal(exhibitor, submap.name);
                        });

                        map.appendChild(pin);
                        pinCount++;
                    });

                    console.info('[OktoberMap] renderSubmap - exhibitors added:', pinCount);
                    this.updatePinSizes();
                } catch (err) {
                    console.error('[OktoberMap] renderSubmap error', err);
                }
            },

            exitSubmap() {
                // Reset zoom/pan
                AppState.zoom = 1;
                AppState.panX = 0;
                AppState.panY = 0;
                this.applyTransform();

                // Volta ao mapa principal
                AppState.currentSubmap = null;
                this.renderMap();
            },

            showBackButton(title) {
                let backBar = document.getElementById('submap-back-bar');
                if (!backBar) {
                    // Cria a barra de voltar
                    backBar = document.createElement('div');
                    backBar.id = 'submap-back-bar';
                    backBar.className = 'absolute top-4 left-4 right-4 z-30';
                    backBar.innerHTML = `
                        <div class="glass-effect rounded-2xl p-3 shadow-card flex items-center space-x-3">
                            <button id="back-to-main-map" class="p-2 bg-oktober-primary text-white rounded-xl hover:bg-orange-600 transition-colors">
                                <i class="fas fa-arrow-left"></i>
                            </button>
                            <div>
                                <h2 id="submap-title" class="font-bold text-gray-800 text-lg"></h2>
                                <p class="text-gray-600 text-xs">Toque em um stand para mais informações</p>
                            </div>
                        </div>
                    `;
                    this.elements.mapContainer.appendChild(backBar);

                    // Bind evento de voltar
                    document.getElementById('back-to-main-map').addEventListener('click', () => {
                        this.exitSubmap();
                    });
                }

                document.getElementById('submap-title').textContent = title;
                backBar.classList.remove('hidden');
            },

            hideBackButton() {
                const backBar = document.getElementById('submap-back-bar');
                if (backBar) {
                    backBar.classList.add('hidden');
                }
            },

            showExhibitorModal(exhibitor, pavilhaoName) {
                const modal = this.elements.locationModal;
                
                const titleEl = document.getElementById('modal-title');
                const subtitleEl = document.getElementById('modal-subtitle');
                const descEl = document.getElementById('modal-description');
                const hoursEl = document.getElementById('modal-hours');
                const addressEl = document.getElementById('modal-address');
                const categoryBadge = document.getElementById('modal-category');
                const navigateBtn = document.getElementById('navigate-btn');

                if (titleEl) titleEl.textContent = exhibitor.name;
                if (subtitleEl) subtitleEl.textContent = exhibitor.stand ? `Stand ${exhibitor.stand}` : 'Expositor';
                
                // Mostra descrição e promoção
                let description = exhibitor.description || 'Expositor da Feirasul';
                if (exhibitor.promo) {
                    description += `\n\n🎉 Promoção: ${exhibitor.promo}`;
                }
                if (descEl) descEl.textContent = description;
                
                if (hoursEl) hoursEl.textContent = 'Conforme programação do parque';
                if (addressEl) addressEl.textContent = `${pavilhaoName} • Stand ${exhibitor.stand}`;

                if (categoryBadge) {
                    categoryBadge.className = 'bg-purple-500 px-3 py-1 rounded-full text-white text-xs font-medium';
                    categoryBadge.textContent = 'Expositor';
                }

                // Esconde o botão "Como Chegar" para expositores dentro do submapa
                if (navigateBtn) {
                    navigateBtn.classList.add('hidden');
                }

                if (modal) modal.classList.remove('hidden');
            },

            renderSchedule() {
                try {
                    const eventsList = this.elements.eventsList;
                    if (!eventsList) return;
                    eventsList.innerHTML = '';

                    // Render date filters if needed
                    const dateFilters = this.elements.dateFilters;
                    if (dateFilters && dateFilters.children.length === 0) {
                        // Get unique dates and sort them
                        const dates = [...new Set((DataService.events || []).map(e => e.date))].sort();
                        dates.forEach(date => {
                            const btn = document.createElement('button');
                            const isActive = date === AppState.currentDate;
                            btn.className = `date-btn px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${isActive ? 'active bg-oktober-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`;
                            btn.dataset.date = date;
                            btn.textContent = date;
                            dateFilters.appendChild(btn);
                        });
                    }

                    // Filter events by stage AND date
                    let filteredEvents = DataService.events || [];
                    
                    // Filter by Date
                    if (AppState.currentDate && AppState.currentDate !== 'all') {
                        filteredEvents = filteredEvents.filter(event => event.date === AppState.currentDate);
                    }

                    // Filter by Stage
                    if (AppState.currentStageFilter !== 'all') {
                        filteredEvents = filteredEvents.filter(event => event.stage === AppState.currentStageFilter);
                    }

                    if (filteredEvents.length === 0) {
                        eventsList.innerHTML = `
                            <div class="text-center py-8 text-gray-500">
                                <i class="fas fa-calendar-times text-4xl mb-3 opacity-50"></i>
                                <p>Nenhum evento encontrado para este filtro.</p>
                            </div>
                        `;
                    } else {
                        filteredEvents.forEach(event => {
                            const eventElement = document.createElement('div');
                            eventElement.className = 'glass-effect rounded-2xl p-4 shadow-card cursor-pointer hover:shadow-lg transition-shadow';
                            // Use default duration if missing
                            const duration = event.duration || ''; 
                            const durationHtml = duration ? `<span class="text-gray-500 text-sm ml-2">• ${duration}</span>` : '';
                            
                            eventElement.innerHTML = `
                                <div class="flex items-start justify-between mb-2">
                                    <div>
                                        <span class="text-oktober-primary font-bold">${event.time}</span>
                                        ${durationHtml}
                                    </div>
                                    <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                                        ${event.type}
                                    </span>
                                </div>
                                <h4 class="font-bold text-gray-800 mb-1">${event.name}</h4>
                                <div class="flex items-center text-gray-600 text-sm">
                                    <i class="fas fa-map-marker-alt mr-2"></i>
                                    <span>${event.stage}</span>
                                </div>
                            `;

                            // Click para abrir modal com detalhes do evento
                            eventElement.addEventListener('click', () => {
                                this.showEventDetailModal(event);
                            });

                            eventsList.appendChild(eventElement);
                        });
                    }

                    // Update stage filter options (defensive: ensure events exists)
                    const stageFilter = this.elements.stageFilter;
                    if (stageFilter && stageFilter.options.length <= 1) {
                        const stages = [...new Set((DataService.events || []).map(event => event.stage))].sort();
                        stages.forEach(stage => {
                            const option = document.createElement('option');
                            option.value = stage;
                            option.textContent = stage;
                            stageFilter.appendChild(option);
                        });
                    }
                } catch (err) {
                    console.error('[OktoberMap] renderSchedule error', err);
                    try { console.error('DataService.events:', DataService && DataService.events); } catch(e){}
                }
            },

            renderExhibitors() {
                const exhibitorsGrid = this.elements.exhibitorsGrid;
                if (!exhibitorsGrid) return;
                exhibitorsGrid.innerHTML = '';
                
                let filteredExhibitors = DataService.exhibitors || [];
                
                // Apply category filter
                if (AppState.currentCategoryFilter !== 'all' && AppState.currentCategoryFilter !== 'todos') {
                    filteredExhibitors = filteredExhibitors.filter(ex => 
                        ex.category === AppState.currentCategoryFilter
                    );
                }
                
                // Apply search filter
                if (AppState.searchQuery) {
                    filteredExhibitors = filteredExhibitors.filter(ex =>
                        ex.name.toLowerCase().includes(AppState.searchQuery) ||
                        ex.description.toLowerCase().includes(AppState.searchQuery) ||
                        (ex.pavilhao && ex.pavilhao.toLowerCase().includes(AppState.searchQuery)) ||
                        (ex.stand && ex.stand.toLowerCase().includes(AppState.searchQuery))
                    );
                }

                if (filteredExhibitors.length === 0) {
                    exhibitorsGrid.innerHTML = `
                        <div class="col-span-2 text-center py-8 text-gray-500">
                            <i class="fas fa-store-slash text-4xl mb-3 opacity-50"></i>
                            <p>Nenhum expositor encontrado.</p>
                        </div>
                    `;
                    return;
                }
                
                // Category icons mapping
                const categoryIcons = {
                    'cervejaria': 'fa-beer',
                    'gastronomia': 'fa-utensils',
                    'artesanato': 'fa-paint-brush',
                    'vestuario': 'fa-tshirt'
                };

                // Category colors
                const categoryColors = {
                    'cervejaria': 'bg-amber-500',
                    'gastronomia': 'bg-green-500',
                    'artesanato': 'bg-purple-500',
                    'vestuario': 'bg-pink-500'
                };
                
                filteredExhibitors.forEach(exhibitor => {
                    const card = document.createElement('div');
                    card.className = 'glass-effect rounded-2xl p-4 shadow-card cursor-pointer hover:scale-[1.02] transition-transform';
                    
                    const icon = categoryIcons[exhibitor.category] || 'fa-store';
                    const bgColor = categoryColors[exhibitor.category] || 'bg-oktober-primary';
                    
                    card.innerHTML = `
                        <div class="flex items-center justify-between mb-3">
                            <div class="w-10 h-10 ${bgColor} rounded-xl flex items-center justify-center">
                                <i class="fas ${icon} text-white"></i>
                            </div>
                            ${exhibitor.promo ? `<span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-lg font-medium">PROMO</span>` : ''}
                        </div>
                        <h4 class="font-bold text-gray-800 mb-1 text-sm leading-tight">${exhibitor.name}</h4>
                        <p class="text-gray-600 text-xs mb-2 line-clamp-2">${exhibitor.description}</p>
                        <div class="flex items-center justify-between">
                            <span class="text-gray-500 text-xs">
                                <i class="fas fa-map-marker-alt mr-1"></i>${exhibitor.pavilhao} • ${exhibitor.stand}
                            </span>
                        </div>
                        ${exhibitor.promo ? `<p class="text-oktober-primary text-xs font-medium mt-2 truncate">${exhibitor.promo}</p>` : ''}
                    `;

                    // Click para abrir modal com detalhes
                    card.addEventListener('click', () => {
                        this.showExhibitorDetailModal(exhibitor);
                    });
                    
                    exhibitorsGrid.appendChild(card);
                });
            },

            // ========== FAVORITES ==========
            toggleFavorite(type, id) {
                const key = `${type}_${id}`;
                if (AppState.favorites.has(key)) {
                    AppState.favorites.delete(key);
                    this.showNotification('Removido dos favoritos');
                    return false;
                } else {
                    AppState.favorites.add(key);
                    this.showNotification('Adicionado aos favoritos!');
                    return true;
                }
            },

            isFavorite(type, id) {
                return AppState.favorites.has(`${type}_${id}`);
            },

            renderFavorites() {
                const list = this.elements.favoritesList;
                const countEl = this.elements.favoritesCount;
                const emptyEl = this.elements.favoritesEmpty;
                
                if (!list) return;
                list.innerHTML = '';

                const favorites = Array.from(AppState.favorites);
                
                if (countEl) {
                    countEl.textContent = `${favorites.length} ${favorites.length === 1 ? 'item salvo' : 'itens salvos'}`;
                }

                if (favorites.length === 0) {
                    if (emptyEl) emptyEl.classList.remove('hidden');
                    return;
                }

                if (emptyEl) emptyEl.classList.add('hidden');

                favorites.forEach(key => {
                    const [type, id] = key.split('_');
                    let item = null;
                    let icon = 'fa-star';
                    let color = 'bg-gray-500';

                    if (type === 'location') {
                        item = DataService.locations.find(l => l.id === parseInt(id));
                        if (item) {
                            const iconMap = { stage: 'fa-music', food: 'fa-utensils', wc: 'fa-restroom', shop: 'fa-credit-card', gate: 'fa-door-open', service: 'fa-shield-alt' };
                            const colorMap = { stage: 'bg-orange-500', food: 'bg-green-500', wc: 'bg-blue-500', shop: 'bg-purple-500', gate: 'bg-red-500', service: 'bg-yellow-500' };
                            icon = iconMap[item.category] || 'fa-map-marker-alt';
                            color = colorMap[item.category] || 'bg-gray-500';
                        }
                    } else if (type === 'event') {
                        item = DataService.events.find(e => e.id === parseInt(id));
                        if (item) {
                            icon = 'fa-calendar';
                            color = 'bg-oktober-primary';
                        }
                    } else if (type === 'exhibitor') {
                        item = DataService.exhibitors.find(e => e.id === parseInt(id));
                        if (item) {
                            icon = 'fa-store';
                            color = 'bg-purple-500';
                        }
                    }

                    if (!item) return;

                    const card = document.createElement('div');
                    card.className = 'glass-effect rounded-2xl p-4 shadow-card flex items-center space-x-4';
                    card.innerHTML = `
                        <div class="w-12 h-12 ${color} rounded-xl flex items-center justify-center flex-shrink-0">
                            <i class="fas ${icon} text-white"></i>
                        </div>
                        <div class="flex-1 min-w-0">
                            <h4 class="font-bold text-gray-800 truncate">${item.name}</h4>
                            <p class="text-gray-500 text-sm truncate">${type === 'event' ? `${item.date} • ${item.time}` : (item.subtitle || item.pavilhao || item.address || '')}</p>
                        </div>
                        <button class="remove-fav p-2 hover:bg-red-50 rounded-lg transition-colors" data-key="${key}">
                            <i class="fas fa-heart text-red-500"></i>
                        </button>
                    `;

                    card.querySelector('.remove-fav').addEventListener('click', (e) => {
                        e.stopPropagation();
                        AppState.favorites.delete(key);
                        this.renderFavorites();
                        this.showNotification('Removido dos favoritos');
                    });

                    card.addEventListener('click', () => {
                        if (type === 'location') {
                            this.showLocationModal(item);
                        } else if (type === 'event') {
                            this.showEventDetailModal(item);
                        } else if (type === 'exhibitor') {
                            this.showExhibitorDetailModal(item);
                        }
                    });

                    list.appendChild(card);
                });
            },

            showExhibitorDetailModal(exhibitor) {
                const modal = this.elements.locationModal;
                
                const titleEl = document.getElementById('modal-title');
                const subtitleEl = document.getElementById('modal-subtitle');
                const descEl = document.getElementById('modal-description');
                const hoursEl = document.getElementById('modal-hours');
                const addressEl = document.getElementById('modal-address');
                const categoryBadge = document.getElementById('modal-category');
                const navigateBtn = document.getElementById('navigate-btn');
                const favBtn = modal?.querySelector('.favorite-btn');

                if (titleEl) titleEl.textContent = exhibitor.name;
                if (subtitleEl) subtitleEl.textContent = `Stand ${exhibitor.stand}`;
                if (descEl) descEl.textContent = exhibitor.promo ? `${exhibitor.description}\n\n🎉 Promoção: ${exhibitor.promo}` : exhibitor.description;
                if (hoursEl) hoursEl.textContent = 'Conforme programação do parque';
                if (addressEl) addressEl.textContent = `${exhibitor.pavilhao} • Stand ${exhibitor.stand}`;

                const categoryColors = {
                    'cervejaria': 'bg-amber-500',
                    'gastronomia': 'bg-green-500',
                    'artesanato': 'bg-purple-500',
                    'vestuario': 'bg-pink-500'
                };

                const categoryLabels = {
                    'cervejaria': 'Cervejaria',
                    'gastronomia': 'Gastronomia',
                    'artesanato': 'Artesanato',
                    'vestuario': 'Vestuário'
                };

                if (categoryBadge) {
                    categoryBadge.className = `${categoryColors[exhibitor.category] || 'bg-purple-500'} px-3 py-1 rounded-full text-white text-xs font-medium`;
                    categoryBadge.textContent = categoryLabels[exhibitor.category] || 'Expositor';
                }

                // Configura botão de navegação para o pavilhão do expositor
                if (navigateBtn) {
                    const pavilionMap = { 'Pavilhão 2': 103, 'Pavilhão 3': 104, 'Pavilhão 4': 105 };
                    const pavilionLocationId = pavilionMap[exhibitor.pavilhao];
                    
                    if (pavilionLocationId) {
                        navigateBtn.style.display = '';
                        const newBtn = navigateBtn.cloneNode(true);
                        navigateBtn.parentNode.replaceChild(newBtn, navigateBtn);
                        newBtn.addEventListener('click', () => {
                            this.navigateToExhibitorPavilion(exhibitor, pavilionLocationId);
                        });
                    } else {
                        navigateBtn.style.display = 'none';
                    }
                }

                // Configura botão de favorito
                if (favBtn) {
                    const isFav = this.isFavorite('exhibitor', exhibitor.id);
                    const icon = favBtn.querySelector('i');
                    if (icon) icon.className = isFav ? 'fas fa-heart text-red-500' : 'far fa-heart';
                    const newFavBtn = favBtn.cloneNode(true);
                    favBtn.parentNode.replaceChild(newFavBtn, favBtn);
                    newFavBtn.addEventListener('click', () => {
                        const nowFav = this.toggleFavorite('exhibitor', exhibitor.id);
                        const ic = newFavBtn.querySelector('i');
                        if (ic) ic.className = nowFav ? 'fas fa-heart text-red-500' : 'far fa-heart';
                    });
                }

                if (modal) modal.classList.remove('hidden');
            },

            // Navega até o pavilhão do expositor
            navigateToExhibitorPavilion(exhibitor, pavilionLocationId) {
                // Fecha o modal
                if (this.elements.locationModal) {
                    this.elements.locationModal.classList.add('hidden');
                }
                
                // Muda para a tela do mapa
                AppState.currentScreen = 'map';
                this.switchScreen('map');
                
                // Inicia a navegação até o pavilhão
                this.startNavigation(pavilionLocationId);
            },

            // Mostra modal com detalhes do evento
            showEventDetailModal(event) {
                const modal = this.elements.locationModal;
                
                const titleEl = document.getElementById('modal-title');
                const subtitleEl = document.getElementById('modal-subtitle');
                const descEl = document.getElementById('modal-description');
                const hoursEl = document.getElementById('modal-hours');
                const addressEl = document.getElementById('modal-address');
                const categoryBadge = document.getElementById('modal-category');
                const navigateBtn = document.getElementById('navigate-btn');
                const favBtn = modal?.querySelector('.favorite-btn');

                if (titleEl) titleEl.textContent = event.name;
                if (subtitleEl) subtitleEl.textContent = `${event.date} às ${event.time}`;
                if (descEl) descEl.textContent = `Apresentação no ${event.stage}`;
                if (hoursEl) hoursEl.textContent = `${event.date} - ${event.time}`;
                if (addressEl) addressEl.textContent = event.stage;

                const typeColors = { 'show': 'bg-oktober-primary', 'cultural': 'bg-purple-500', 'especial': 'bg-amber-500' };

                if (categoryBadge) {
                    categoryBadge.className = `${typeColors[event.type] || 'bg-oktober-primary'} px-3 py-1 rounded-full text-white text-xs font-medium`;
                    categoryBadge.textContent = event.type.charAt(0).toUpperCase() + event.type.slice(1);
                }

                // Configura botão de navegação
                if (navigateBtn) {
                    const stageMap = { 'Palco Oktober': 111, 'Palco Mostra Cultural': 101, 'Palco Gazeta': 102, 'Pavilhão Central': 102, 'Palco Arauto': 106, 'Centro Cervejeiro': 106, 'Palco Prosit': 109, 'Arena de Shows': 108 };
                    const stageLocationId = stageMap[event.stage];
                    
                    if (stageLocationId) {
                        navigateBtn.style.display = '';
                        const newBtn = navigateBtn.cloneNode(true);
                        navigateBtn.parentNode.replaceChild(newBtn, navigateBtn);
                        newBtn.addEventListener('click', () => {
                            this.navigateToEventStage(event, stageLocationId);
                        });
                    } else {
                        navigateBtn.style.display = 'none';
                    }
                }

                // Configura botão de favorito
                if (favBtn) {
                    const isFav = this.isFavorite('event', event.id);
                    const icon = favBtn.querySelector('i');
                    if (icon) icon.className = isFav ? 'fas fa-heart text-red-500' : 'far fa-heart';
                    const newFavBtn = favBtn.cloneNode(true);
                    favBtn.parentNode.replaceChild(newFavBtn, favBtn);
                    newFavBtn.addEventListener('click', () => {
                        const nowFav = this.toggleFavorite('event', event.id);
                        const ic = newFavBtn.querySelector('i');
                        if (ic) ic.className = nowFav ? 'fas fa-heart text-red-500' : 'far fa-heart';
                    });
                }

                if (modal) modal.classList.remove('hidden');
            },

            // Navega até o palco do evento
            navigateToEventStage(event, stageLocationId) {
                // Fecha o modal
                if (this.elements.locationModal) {
                    this.elements.locationModal.classList.add('hidden');
                }
                
                // Muda para a tela do mapa
                AppState.currentScreen = 'map';
                this.switchScreen('map');
                
                // Inicia a navegação até o palco
                this.startNavigation(stageLocationId);
            },

            showLocationModal(location) {
                const modal = this.elements.locationModal;
                const categoryColors = {
                    stage: 'bg-category-stage',
                    food: 'bg-category-food',
                    wc: 'bg-category-wc',
                    shop: 'bg-category-shop',
                    gate: 'bg-red-500'
                };
                
                const titleEl = document.getElementById('modal-title');
                const subtitleEl = document.getElementById('modal-subtitle');
                const descEl = document.getElementById('modal-description');
                const hoursEl = document.getElementById('modal-hours');
                const addressEl = document.getElementById('modal-address');
                const categoryBadge = document.getElementById('modal-category');
                const navigateBtn = document.getElementById('navigate-btn');
                const favBtn = modal?.querySelector('.favorite-btn');

                if (titleEl) titleEl.textContent = location.name;
                if (subtitleEl) subtitleEl.textContent = location.subtitle;
                if (descEl) descEl.textContent = location.description;
                if (hoursEl) hoursEl.textContent = location.hours;
                if (addressEl) addressEl.textContent = location.address;

                if (categoryBadge) {
                    categoryBadge.className = `${categoryColors[location.category]} px-3 py-1 rounded-full text-white text-xs font-medium`;
                    categoryBadge.textContent = this.getCategoryLabel(location.category);
                }

                // Configura botão de navegação
                if (navigateBtn) {
                    // Garante que o botão está visível (pode ter sido escondido pelo showExhibitorModal)
                    navigateBtn.classList.remove('hidden');
                    const newBtn = navigateBtn.cloneNode(true);
                    navigateBtn.parentNode.replaceChild(newBtn, navigateBtn);
                    newBtn.addEventListener('click', () => {
                        // Fecha o modal
                        if (this.elements.locationModal) {
                            this.elements.locationModal.classList.add('hidden');
                        }
                        // Muda para a tela do mapa
                        AppState.currentScreen = 'map';
                        this.switchScreen('map');
                        // Inicia navegação
                        this.startNavigation(location.id);
                    });
                }

                // Configura botão de favorito
                if (favBtn) {
                    const isFav = this.isFavorite('location', location.id);
                    const icon = favBtn.querySelector('i');
                    if (icon) {
                        icon.className = isFav ? 'fas fa-heart text-red-500' : 'far fa-heart';
                    }
                    const newFavBtn = favBtn.cloneNode(true);
                    favBtn.parentNode.replaceChild(newFavBtn, favBtn);
                    newFavBtn.addEventListener('click', () => {
                        const nowFav = this.toggleFavorite('location', location.id);
                        const ic = newFavBtn.querySelector('i');
                        if (ic) ic.className = nowFav ? 'fas fa-heart text-red-500' : 'far fa-heart';
                    });
                }

                if (modal) modal.classList.remove('hidden');
            },

            showPavilionModal(location) {
                // Cria ou reutiliza modal de pavilhão com opções
                let pavilionModal = document.getElementById('pavilion-modal');
                if (!pavilionModal) {
                    pavilionModal = document.createElement('div');
                    pavilionModal.id = 'pavilion-modal';
                    pavilionModal.className = 'fixed inset-0 bg-black/50 z-50 flex items-end justify-center hidden';
                    pavilionModal.innerHTML = `
                        <div class="bg-white dark:bg-slate-800 rounded-t-3xl w-full max-w-lg p-6 pb-8 slide-up">
                            <div class="w-12 h-1 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto mb-4"></div>
                            <div class="flex items-center space-x-4 mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-oktober-primary to-oktober-accent rounded-2xl flex items-center justify-center shadow-lg">
                                    <i class="fas fa-store text-white text-xl"></i>
                                </div>
                                <div>
                                    <h3 id="pavilion-modal-title" class="font-bold text-xl text-gray-800 dark:text-gray-100"></h3>
                                    <p id="pavilion-modal-subtitle" class="text-gray-500 dark:text-gray-400 text-sm"></p>
                                </div>
                            </div>
                            <div class="space-y-3">
                                <button id="pavilion-enter-btn" class="w-full py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-3">
                                    <i class="fas fa-door-open"></i>
                                    <span>Entrar no Pavilhão</span>
                                </button>
                                <button id="pavilion-navigate-btn" class="w-full py-4 bg-gradient-to-r from-oktober-primary to-oktober-accent text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-3">
                                    <i class="fas fa-route"></i>
                                    <span>Como Chegar</span>
                                </button>
                                <button id="pavilion-close-btn" class="w-full py-3 bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors">
                                    Cancelar
                                </button>
                            </div>
                        </div>
                    `;
                    document.body.appendChild(pavilionModal);
                    
                    // Fecha ao clicar fora
                    pavilionModal.addEventListener('click', (e) => {
                        if (e.target === pavilionModal) {
                            pavilionModal.classList.add('hidden');
                        }
                    });
                }

                // Atualiza conteúdo
                const titleEl = pavilionModal.querySelector('#pavilion-modal-title');
                const subtitleEl = pavilionModal.querySelector('#pavilion-modal-subtitle');
                if (titleEl) titleEl.textContent = location.name;
                if (subtitleEl) subtitleEl.textContent = location.description || 'Pavilhão de exposições';

                // Configura botões
                const enterBtn = pavilionModal.querySelector('#pavilion-enter-btn');
                const navigateBtn = pavilionModal.querySelector('#pavilion-navigate-btn');
                const closeBtn = pavilionModal.querySelector('#pavilion-close-btn');

                // Remove listeners antigos
                const newEnterBtn = enterBtn.cloneNode(true);
                const newNavigateBtn = navigateBtn.cloneNode(true);
                const newCloseBtn = closeBtn.cloneNode(true);
                enterBtn.parentNode.replaceChild(newEnterBtn, enterBtn);
                navigateBtn.parentNode.replaceChild(newNavigateBtn, navigateBtn);
                closeBtn.parentNode.replaceChild(newCloseBtn, closeBtn);

                // Entrar no pavilhão
                newEnterBtn.addEventListener('click', () => {
                    pavilionModal.classList.add('hidden');
                    this.openSubmap(location.submapId);
                });

                // Como chegar
                newNavigateBtn.addEventListener('click', () => {
                    pavilionModal.classList.add('hidden');
                    this.startNavigation(location.id);
                });

                // Cancelar
                newCloseBtn.addEventListener('click', () => {
                    pavilionModal.classList.add('hidden');
                });

                pavilionModal.classList.remove('hidden');
            },

            getCategoryLabel(category) {
                const labels = {
                    stage: 'Espaço',
                    food: 'Alimentação',
                    wc: 'Bem-estar',
                    shop: 'Oktober Karte',
                    gate: 'Portão',
                    service: 'Serviços'
                };
                return labels[category] || 'Local';
            },

            hideLoading() {
                setTimeout(() => {
                    if (this.elements.loading) this.elements.loading.classList.add('hidden');
                    if (this.elements.mainContent) this.elements.mainContent.classList.remove('hidden');
                }, 800);
            },

            // Dark Mode functions
            initDarkMode() {
                const savedMode = localStorage.getItem('oktobermap-darkmode');
                if (savedMode === 'true') {
                    AppState.darkMode = true;
                    document.documentElement.classList.add('dark');
                    this.updateDarkModeIcon();
                }
            },

            toggleDarkMode() {
                AppState.darkMode = !AppState.darkMode;
                if (AppState.darkMode) {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
                localStorage.setItem('oktobermap-darkmode', AppState.darkMode);
                this.updateDarkModeIcon();
                this.updateMapBackground();
            },

            updateMapBackground() {
                const map = this.elements.map;
                if (!map) return;
                // Atualiza cor de fundo do mapa baseado no tema
                if (AppState.currentSubmap) {
                    map.style.backgroundColor = AppState.darkMode ? "#141C2F" : "#FBF7F0";
                } else {
                    map.style.backgroundColor = AppState.darkMode ? "#141C2F" : "#FBF7F0";
                }
            },

            updateDarkModeIcon() {
                const btn = this.elements.darkModeBtn;
                if (!btn) return;
                const darkIcon = btn.querySelector('.dark-icon');
                const lightIcon = btn.querySelector('.light-icon');
                if (AppState.darkMode) {
                    darkIcon?.classList.add('hidden');
                    lightIcon?.classList.remove('hidden');
                } else {
                    darkIcon?.classList.remove('hidden');
                    lightIcon?.classList.add('hidden');
                }
            },

            // Zoom and Pan functions
            zoomIn(amount = 0.5) {
                AppState.zoom = Math.min(AppState.maxZoom, AppState.zoom + amount);
                this.applyTransform();
            },

            zoomOut(amount = 0.5) {
                AppState.zoom = Math.max(AppState.minZoom, AppState.zoom - amount);
                // Constrain pan when zooming out
                this.constrainPan();
                this.applyTransform();
            },

            zoomReset() {
                const isMobile = window.innerWidth <= 768;
                AppState.zoom = isMobile ? 1 : 0.7;
                AppState.panX = 0;
                AppState.panY = 0;
                this.applyTransform();
                this.updatePinSizes();
            },

            // Map Search functions
            openMapSearch() {
                if (this.elements.mapSearchOverlay) {
                    this.elements.mapSearchOverlay.classList.remove('hidden');
                    this.elements.mapSearchInput?.focus();
                    // Mostra todos os locais inicialmente
                    this.searchMap('');
                }
            },

            closeMapSearch() {
                if (this.elements.mapSearchOverlay) {
                    this.elements.mapSearchOverlay.classList.add('hidden');
                    if (this.elements.mapSearchInput) {
                        this.elements.mapSearchInput.value = '';
                    }
                    if (this.elements.mapSearchResults) {
                        this.elements.mapSearchResults.innerHTML = '';
                    }
                }
            },

            clearMapSearchFilter() {
                AppState.mapSearchQuery = '';
                this.closeMapSearch();
                this.renderMap();
                // Esconde o indicador de filtro ativo
                const filterIndicator = document.getElementById('search-filter-indicator');
                if (filterIndicator) filterIndicator.classList.add('hidden');
            },

            applyMapSearchFilter(query) {
                AppState.mapSearchQuery = query.toLowerCase().trim();
                this.closeMapSearch();
                this.renderMap();
                
                // Mostra indicador de filtro ativo
                this.showSearchFilterIndicator(query);
            },

            showSearchFilterIndicator(query) {
                let indicator = document.getElementById('search-filter-indicator');
                if (!indicator) {
                    indicator = document.createElement('div');
                    indicator.id = 'search-filter-indicator';
                    indicator.className = 'absolute top-[130px] left-1/2 -translate-x-1/2 z-20 glass-effect rounded-full px-3 py-1.5 shadow-card flex items-center gap-2';
                    this.elements.mapContainer?.appendChild(indicator);
                }
                
                indicator.innerHTML = `
                    <i class="fas fa-filter text-oktober-primary text-xs"></i>
                    <span class="text-xs text-gray-700 font-medium">Filtro: "${query}"</span>
                    <button onclick="UIController.clearMapSearchFilter()" class="ml-1 p-0.5 hover:bg-gray-200 rounded-full">
                        <i class="fas fa-times text-gray-500 text-xs"></i>
                    </button>
                `;
                indicator.classList.remove('hidden');
            },

            searchMap(query) {
                const resultsContainer = this.elements.mapSearchResults;
                if (!resultsContainer) return;

                const normalizedQuery = query.toLowerCase().trim();
                
                // Se não houver texto, mostra mensagem inicial
                if (!normalizedQuery) {
                    resultsContainer.innerHTML = `
                        <div class="text-center text-gray-500 py-4">
                            <i class="fas fa-keyboard text-2xl mb-2 opacity-50"></i>
                            <p class="text-sm">Digite para buscar locais</p>
                        </div>
                    `;
                    return;
                }
                
                // Filtra locais baseado na busca
                let results = (DataService.locations || []).filter(loc => 
                    loc.name.toLowerCase().includes(normalizedQuery) ||
                    (loc.subtitle && loc.subtitle.toLowerCase().includes(normalizedQuery)) ||
                    (loc.description && loc.description.toLowerCase().includes(normalizedQuery)) ||
                    (loc.address && loc.address.toLowerCase().includes(normalizedQuery))
                );

                // Limita a 10 resultados para a lista
                const displayResults = results.slice(0, 10);
                const totalResults = results.length;

                if (results.length === 0) {
                    resultsContainer.innerHTML = `
                        <div class="text-center text-gray-500 py-4">
                            <i class="fas fa-search text-2xl mb-2 opacity-50"></i>
                            <p class="text-sm">Nenhum local encontrado para "<strong>${query}</strong>"</p>
                        </div>
                    `;
                    return;
                }

                // Renderiza resultados
                const categoryColors = {
                    gate: 'bg-red-500',
                    stage: 'bg-orange-500',
                    food: 'bg-green-500',
                    service: 'bg-yellow-500',
                    shop: 'bg-purple-500',
                    wc: 'bg-blue-500'
                };

                const categoryNames = {
                    gate: 'Portão',
                    stage: 'Espaço',
                    food: 'Alimentação',
                    service: 'Serviço',
                    shop: 'Oktober Karte',
                    wc: 'Bem-estar'
                };

                // Botão para mostrar apenas esses no mapa
                const filterButton = `
                    <button id="apply-search-filter-btn" class="w-full mb-3 py-2 px-3 bg-oktober-primary text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors">
                        <i class="fas fa-filter"></i>
                        Mostrar apenas estes no mapa (${totalResults})
                    </button>
                `;

                resultsContainer.innerHTML = filterButton + displayResults.map(loc => `
                    <div class="search-result-item flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors"
                         data-location-id="${loc.id}">
                        <div class="w-8 h-8 ${categoryColors[loc.category] || 'bg-gray-500'} rounded-full flex items-center justify-center flex-shrink-0">
                            <i class="fas ${loc.icon || 'fa-map-marker-alt'} text-white text-xs"></i>
                        </div>
                        <div class="flex-1 min-w-0">
                            <p class="font-medium text-gray-800 text-sm truncate">${loc.name}</p>
                            <p class="text-xs text-gray-500">${categoryNames[loc.category] || loc.category}</p>
                        </div>
                        <i class="fas fa-chevron-right text-gray-400 text-xs"></i>
                    </div>
                `).join('');

                // Evento do botão de filtrar
                const filterBtn = resultsContainer.querySelector('#apply-search-filter-btn');
                if (filterBtn) {
                    filterBtn.addEventListener('click', () => {
                        this.applyMapSearchFilter(query);
                    });
                }

                // Adiciona eventos de clique nos itens
                resultsContainer.querySelectorAll('.search-result-item').forEach(item => {
                    item.addEventListener('click', () => {
                        const locationId = parseInt(item.dataset.locationId);
                        this.goToLocation(locationId);
                    });
                });
            },

            goToLocation(locationId) {
                const location = DataService.locations.find(loc => loc.id === locationId);
                if (!location) return;

                // Fecha a busca
                this.closeMapSearch();

                // Se estiver em um submapa, volta para o mapa principal
                if (AppState.currentSubmap) {
                    this.exitSubmap();
                }

                // Reseta filtro para "todos" ou para a categoria do local
                AppState.currentFilter = 'all';
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active', 'bg-oktober-primary', 'text-white');
                    btn.classList.add('bg-gray-100', 'text-gray-700');
                });
                const allBtn = document.querySelector('[data-filter="all"]');
                if (allBtn) {
                    allBtn.classList.add('active', 'bg-oktober-primary', 'text-white');
                    allBtn.classList.remove('bg-gray-100', 'text-gray-700');
                }
                
                this.renderMap();

                // Calcula a posição para centralizar o pin
                setTimeout(() => {
                    // Zoom in para ver melhor
                    AppState.zoom = 1.5;
                    
                    // Calcula pan para centralizar o pin
                    const mapRect = this.elements.map?.getBoundingClientRect();
                    const viewportRect = this.elements.mapViewport?.getBoundingClientRect();
                    
                    if (mapRect && viewportRect) {
                        // Posição do pin em pixels relativos ao mapa
                        const pinX = (location.coordinates.x / 100) * this.elements.map.offsetWidth;
                        const pinY = (location.coordinates.y / 100) * this.elements.map.offsetHeight;
                        
                        // Centraliza o pin no viewport
                        const centerX = viewportRect.width / 2;
                        const centerY = viewportRect.height / 2;
                        
                        AppState.panX = centerX - (pinX * AppState.zoom);
                        AppState.panY = centerY - (pinY * AppState.zoom);
                    }
                    
                    this.constrainPan();
                    this.applyTransform();

                    // Destaca o pin
                    const pin = this.elements.map?.querySelector(`[data-location-id="${locationId}"]`);
                    if (pin) {
                        pin.classList.add('highlight-pin');
                        // Mostra o modal
                        setTimeout(() => {
                            this.showLocationModal(location);
                            pin.classList.remove('highlight-pin');
                        }, 500);
                    }
                }, 100);
            },

            constrainPan() {
                if (!this.elements.map || !this.elements.mapViewport) return;
                
                const viewport = this.elements.mapViewport.getBoundingClientRect();
                const mapWidth = this.elements.map.offsetWidth * AppState.zoom;
                const mapHeight = this.elements.map.offsetHeight * AppState.zoom;
                
                // Margem extra para permitir mover além das bordas do mapa
                const extraMargin = 150; // pixels extras além do limite normal
                
                const maxPanX = Math.max(0, (mapWidth - viewport.width) / 2) + extraMargin;
                const maxPanY = Math.max(0, (mapHeight - viewport.height) / 2) + extraMargin * 2; // Mais margem vertical
                
                AppState.panX = Math.max(-maxPanX, Math.min(maxPanX, AppState.panX));
                AppState.panY = Math.max(-maxPanY, Math.min(maxPanY, AppState.panY));
            },

            applyTransform() {
                if (!this.elements.map) return;
                this.elements.map.style.transform = `translate(${AppState.panX}px, ${AppState.panY}px) scale(${AppState.zoom})`;
                
                // Ajusta tamanho dos pins inversamente ao zoom
                this.updatePinSizes();
            },

            updatePinSizes() {
                const pins = this.elements.map?.querySelectorAll('.pin-icon');
                if (!pins) return;
                
                // Calcula o fator de escala inverso (quanto maior o zoom, menores os pins)
                const scaleFactor = 1 / AppState.zoom;
                
                // Tamanhos base (mobile vs desktop)
                const isMobile = window.innerWidth <= 640;
                const isTablet = window.innerWidth > 640 && window.innerWidth <= 1024;
                
                let baseSize, baseFontSize;
                if (isMobile) {
                    baseSize = 14;
                    baseFontSize = 7;
                } else if (isTablet) {
                    baseSize = 16;
                    baseFontSize = 8;
                } else {
                    // Desktop: pins um pouco maiores para compensar zoom menor
                    baseSize = 20;
                    baseFontSize = 10;
                }
                
                // Aplica o tamanho escalado (mínimo 10px, máximo baseSize)
                const newSize = Math.max(10, Math.min(baseSize * 1.2, baseSize * scaleFactor));
                const newFontSize = Math.max(5, Math.min(baseFontSize * 1.2, baseFontSize * scaleFactor));
                
                pins.forEach(pin => {
                    pin.style.setProperty('--pin-size', `${newSize}px`);
                    pin.style.setProperty('--pin-font-size', `${newFontSize}px`);
                });
            },

            showNotification(message) {
                // Create notification element
                const notification = document.createElement('div');
                notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-xl shadow-float z-50 flex items-center space-x-2 fade-in';
                notification.innerHTML = `
                    <i class="fas fa-check-circle"></i>
                    <span>${message}</span>
                `;
                
                document.body.appendChild(notification);
                
                // Remove after 3 seconds
                setTimeout(() => {
                    notification.classList.add('opacity-0', 'transition-opacity', 'duration-300');
                    setTimeout(() => notification.remove(), 300);
                }, 3000);
            },

            // ========== DEBUG MODE - EDITOR DE CAMINHOS ==========
            toggleDebugMode() {
                AppState.debugMode = !AppState.debugMode;
                
                if (AppState.debugMode) {
                    // Carrega caminhos existentes do DataService
                    AppState.debugPaths = JSON.parse(JSON.stringify(DataService.parkPaths));
                    AppState.debugCurrentPath = null;
                    AppState.debugSelectedPath = null;
                    AppState.debugSelectedPoint = null;
                    AppState.debugDragging = false;
                    this.showDebugUI();
                    this.showNotification('🐛 Editor de Caminhos ATIVADO');
                } else {
                    this.hideDebugUI();
                    this.showNotification('Editor de Caminhos desativado');
                }
            },

            showDebugUI() {
                // Cria painel de debug
                let debugPanel = document.getElementById('debug-panel');
                if (!debugPanel) {
                    debugPanel = document.createElement('div');
                    debugPanel.id = 'debug-panel';
                    debugPanel.className = 'fixed bottom-32 left-4 right-4 z-50 glass-effect rounded-2xl p-4 shadow-float max-h-80 overflow-y-auto';
                    document.body.appendChild(debugPanel);
                }
                
                debugPanel.innerHTML = `
                    <div class="flex items-center justify-between mb-3">
                        <h3 class="font-bold text-gray-800 flex items-center gap-2">
                            <i class="fas fa-route text-oktober-primary"></i>
                            Editor de Caminhos
                        </h3>
                        <button id="debug-close-btn" class="px-3 py-1 bg-gray-500 text-white rounded-lg text-xs font-medium hover:bg-gray-600">
                            <i class="fas fa-times mr-1"></i>Fechar
                        </button>
                    </div>
                    
                    <div class="text-xs text-gray-600 mb-3 bg-blue-50 rounded-lg p-2">
                        <div class="font-bold text-blue-700 mb-1"><i class="fas fa-info-circle mr-1"></i>Instruções:</div>
                        <ul class="list-disc list-inside space-y-1">
                            <li><b>Selecionar:</b> Clique em um ponto para selecioná-lo</li>
                            <li><b>Mover:</b> Arraste um ponto selecionado</li>
                            <li><b>Adicionar:</b> Selecione um caminho e clique no mapa</li>
                            <li><b>Inserir entre:</b> Clique em uma linha do caminho</li>
                            <li><b>Deletar:</b> Selecione um ponto e clique "Deletar Ponto"</li>
                        </ul>
                    </div>
                    
                    <div class="flex flex-wrap gap-2 mb-3">
                        <button id="debug-new-path-btn" class="px-3 py-2 bg-green-500 text-white rounded-lg text-xs font-medium hover:bg-green-600">
                            <i class="fas fa-plus mr-1"></i>Novo Caminho
                        </button>
                        <button id="debug-add-point-btn" class="px-3 py-2 bg-blue-500 text-white rounded-lg text-xs font-medium hover:bg-blue-600 opacity-50" disabled>
                            <i class="fas fa-map-marker-alt mr-1"></i>Modo Adicionar
                        </button>
                        <button id="debug-delete-point-btn" class="px-3 py-2 bg-red-500 text-white rounded-lg text-xs font-medium hover:bg-red-600 opacity-50" disabled>
                            <i class="fas fa-trash mr-1"></i>Deletar Ponto
                        </button>
                        <button id="debug-delete-path-btn" class="px-3 py-2 bg-red-700 text-white rounded-lg text-xs font-medium hover:bg-red-800 opacity-50" disabled>
                            <i class="fas fa-trash-alt mr-1"></i>Deletar Caminho
                        </button>
                    </div>
                    
                    <div class="flex flex-wrap gap-2 mb-3">
                        <button id="debug-copy-btn" class="px-3 py-2 bg-purple-500 text-white rounded-lg text-xs font-medium hover:bg-purple-600">
                            <i class="fas fa-copy mr-1"></i>Copiar Código
                        </button>
                        <button id="debug-apply-btn" class="px-3 py-2 bg-teal-500 text-white rounded-lg text-xs font-medium hover:bg-teal-600">
                            <i class="fas fa-save mr-1"></i>Aplicar Mudanças
                        </button>
                        <button id="debug-reset-btn" class="px-3 py-2 bg-gray-500 text-white rounded-lg text-xs font-medium hover:bg-gray-600">
                            <i class="fas fa-undo mr-1"></i>Resetar
                        </button>
                    </div>
                    
                    <div id="debug-status" class="text-sm font-medium text-gray-700 mb-2 p-2 bg-gray-100 rounded-lg">
                        <span class="text-gray-500">Selecione um caminho ou ponto para editar</span>
                    </div>
                    
                    <div id="debug-paths-list" class="space-y-1 text-xs bg-gray-50 rounded-lg p-2 max-h-32 overflow-y-auto">
                    </div>
                `;

                // Bind eventos dos botões
                document.getElementById('debug-new-path-btn').addEventListener('click', () => this.debugStartNewPath());
                document.getElementById('debug-add-point-btn').addEventListener('click', () => this.debugToggleAddMode());
                document.getElementById('debug-delete-point-btn').addEventListener('click', () => this.debugDeleteSelectedPoint());
                document.getElementById('debug-delete-path-btn').addEventListener('click', () => this.debugDeleteSelectedPath());
                document.getElementById('debug-copy-btn').addEventListener('click', () => this.debugCopyPaths());
                document.getElementById('debug-apply-btn').addEventListener('click', () => this.debugApplyChanges());
                document.getElementById('debug-reset-btn').addEventListener('click', () => this.debugReset());
                document.getElementById('debug-close-btn').addEventListener('click', () => this.toggleDebugMode());
                
                debugPanel.classList.remove('hidden');

                // Inicializa estado
                AppState.debugAddMode = false;
                
                // Renderiza e habilita interação
                this.debugRenderPaths();
                this.debugUpdateUI();
                this.debugEnableInteraction();
            },

            hideDebugUI() {
                const debugPanel = document.getElementById('debug-panel');
                if (debugPanel) {
                    debugPanel.classList.add('hidden');
                }
                this.debugDisableInteraction();
                this.debugRemoveGraphics();
            },

            debugStartNewPath() {
                // Cria novo caminho vazio
                AppState.debugPaths.push([]);
                const newIndex = AppState.debugPaths.length - 1;
                
                // Seleciona o novo caminho
                AppState.debugSelectedPath = newIndex;
                AppState.debugSelectedPoint = null;
                AppState.debugAddMode = true;
                
                this.debugUpdateStatus(`Novo caminho ${newIndex + 1} criado. Clique no mapa para adicionar pontos.`, 'green');
                this.debugUpdateUI();
                this.debugRenderPaths();
                
                // Atualiza botão
                const addBtn = document.getElementById('debug-add-point-btn');
                if (addBtn) {
                    addBtn.classList.add('ring-2', 'ring-yellow-400');
                    addBtn.disabled = false;
                    addBtn.classList.remove('opacity-50');
                }
            },

            debugToggleAddMode() {
                if (AppState.debugSelectedPath === null) {
                    this.showNotification('Selecione um caminho primeiro');
                    return;
                }
                
                AppState.debugAddMode = !AppState.debugAddMode;
                
                const addBtn = document.getElementById('debug-add-point-btn');
                if (AppState.debugAddMode) {
                    addBtn.classList.add('ring-2', 'ring-yellow-400');
                    this.debugUpdateStatus(`Modo adicionar ATIVO - Clique no mapa para adicionar pontos ao caminho ${AppState.debugSelectedPath + 1}`, 'green');
                } else {
                    addBtn.classList.remove('ring-2', 'ring-yellow-400');
                    this.debugUpdateStatus('Modo adicionar desativado', 'gray');
                }
            },

            debugDeleteSelectedPoint() {
                if (AppState.debugSelectedPath === null || AppState.debugSelectedPoint === null) {
                    this.showNotification('Selecione um ponto primeiro');
                    return;
                }
                
                const path = AppState.debugPaths[AppState.debugSelectedPath];
                if (path.length <= 2) {
                    this.showNotification('O caminho precisa ter pelo menos 2 pontos');
                    return;
                }
                
                path.splice(AppState.debugSelectedPoint, 1);
                AppState.debugSelectedPoint = null;
                
                this.debugUpdateStatus(`Ponto removido do caminho ${AppState.debugSelectedPath + 1}`, 'red');
                this.debugUpdateUI();
                this.debugRenderPaths();
            },

            debugDeleteSelectedPath() {
                if (AppState.debugSelectedPath === null) {
                    this.showNotification('Selecione um caminho primeiro');
                    return;
                }
                
                if (!confirm(`Tem certeza que deseja deletar o Caminho ${AppState.debugSelectedPath + 1}?`)) {
                    return;
                }
                
                AppState.debugPaths.splice(AppState.debugSelectedPath, 1);
                AppState.debugSelectedPath = null;
                AppState.debugSelectedPoint = null;
                
                this.debugUpdateStatus('Caminho removido', 'red');
                this.debugUpdateUI();
                this.debugRenderPaths();
            },

            debugCopyPaths() {
                const paths = AppState.debugPaths.filter(p => p.length >= 2);
                
                if (paths.length === 0) {
                    this.showNotification('Nenhum caminho válido para copiar');
                    return;
                }

                const code = `// Caminhos do parque - Atualizado em ${new Date().toLocaleString('pt-BR')}
// Total: ${paths.length} caminhos, ${paths.reduce((s, p) => s + p.length, 0)} pontos

parkPaths: [
${paths.map((path, i) => `    // Caminho ${i + 1} (${path.length} pontos)
    [
${path.map(p => `        { x: ${p.x}, y: ${p.y} }`).join(',\n')}
    ]`).join(',\n')}
],`;

                navigator.clipboard.writeText(code).then(() => {
                    this.showNotification(`${paths.length} caminhos copiados!`);
                }).catch(() => {
                    alert(code);
                });
            },

            debugApplyChanges() {
                // Atualiza os caminhos no DataService
                DataService.parkPaths = JSON.parse(JSON.stringify(AppState.debugPaths));
                
                // Reinicializa o grafo de navegação
                DataService.initNavigationGraph();
                
                this.showNotification('Mudanças aplicadas! Navegação atualizada.');
                this.debugUpdateStatus('Mudanças aplicadas ao sistema de navegação', 'teal');
            },

            debugReset() {
                if (!confirm('Resetar todos os caminhos para o estado original?')) {
                    return;
                }
                
                AppState.debugPaths = JSON.parse(JSON.stringify(DataService.parkPaths));
                AppState.debugSelectedPath = null;
                AppState.debugSelectedPoint = null;
                AppState.debugAddMode = false;
                
                this.debugUpdateStatus('Caminhos resetados para o estado original', 'gray');
                this.debugUpdateUI();
                this.debugRenderPaths();
            },

            debugUpdateStatus(message, color = 'gray') {
                const status = document.getElementById('debug-status');
                if (status) {
                    const colorClass = {
                        'gray': 'text-gray-600',
                        'green': 'text-green-600',
                        'blue': 'text-blue-600',
                        'red': 'text-red-600',
                        'teal': 'text-teal-600',
                        'orange': 'text-orange-600'
                    }[color] || 'text-gray-600';
                    
                    status.innerHTML = `<span class="${colorClass}">${message}</span>`;
                }
            },

            debugUpdateUI() {
                const list = document.getElementById('debug-paths-list');
                if (!list) return;

                const totalPaths = AppState.debugPaths.length;
                const totalPoints = AppState.debugPaths.reduce((sum, path) => sum + path.length, 0);

                if (totalPaths === 0) {
                    list.innerHTML = '<p class="text-gray-400 italic">Nenhum caminho. Clique em "Novo Caminho" para criar.</p>';
                } else {
                    const colors = ['bg-green-100', 'bg-blue-100', 'bg-yellow-100', 'bg-red-100', 'bg-purple-100', 'bg-pink-100', 'bg-cyan-100', 'bg-lime-100'];
                    
                    list.innerHTML = `
                        <div class="text-gray-700 font-bold mb-2">${totalPaths} caminho(s) • ${totalPoints} pontos</div>
                        ${AppState.debugPaths.map((path, i) => {
                            const isSelected = AppState.debugSelectedPath === i;
                            const colorBg = colors[i % colors.length];
                            return `
                                <div class="flex justify-between items-center ${colorBg} rounded px-2 py-1 cursor-pointer ${isSelected ? 'ring-2 ring-blue-500' : ''}" 
                                     onclick="UIController.debugSelectPath(${i})">
                                    <span class="font-bold">Caminho ${i + 1}</span>
                                    <span>${path.length} pts</span>
                                    ${isSelected ? '<i class="fas fa-check text-blue-500"></i>' : ''}
                                </div>
                            `;
                        }).join('')}
                    `;
                }

                // Atualiza estado dos botões
                const hasSelection = AppState.debugSelectedPath !== null;
                const hasPointSelection = AppState.debugSelectedPoint !== null;
                
                const addBtn = document.getElementById('debug-add-point-btn');
                const delPointBtn = document.getElementById('debug-delete-point-btn');
                const delPathBtn = document.getElementById('debug-delete-path-btn');
                
                if (addBtn) {
                    addBtn.disabled = !hasSelection;
                    addBtn.classList.toggle('opacity-50', !hasSelection);
                }
                if (delPointBtn) {
                    delPointBtn.disabled = !hasPointSelection;
                    delPointBtn.classList.toggle('opacity-50', !hasPointSelection);
                }
                if (delPathBtn) {
                    delPathBtn.disabled = !hasSelection;
                    delPathBtn.classList.toggle('opacity-50', !hasSelection);
                }
            },

            debugSelectPath(index) {
                AppState.debugSelectedPath = index;
                AppState.debugSelectedPoint = null;
                
                this.debugUpdateStatus(`Caminho ${index + 1} selecionado (${AppState.debugPaths[index].length} pontos)`, 'blue');
                this.debugUpdateUI();
                this.debugRenderPaths();
            },

            debugSelectPoint(pathIndex, pointIndex) {
                AppState.debugSelectedPath = pathIndex;
                AppState.debugSelectedPoint = pointIndex;
                
                const point = AppState.debugPaths[pathIndex][pointIndex];
                this.debugUpdateStatus(`Ponto ${pointIndex + 1} selecionado (${point.x}%, ${point.y}%)`, 'orange');
                this.debugUpdateUI();
                this.debugRenderPaths();
            },

            debugEnableInteraction() {
                const viewport = this.elements.mapViewport;
                const map = this.elements.map;
                if (!viewport || !map) return;

                let dragStart = null;
                let isDragging = false;
                let draggedPoint = null;
                let clickedOnPoint = false;

                // Clique no mapa
                this._debugClickHandler = (e) => {
                    // Se estava arrastando, ignora
                    if (isDragging) {
                        e.stopPropagation();
                        return;
                    }
                    
                    // Se clicou em ponto, ignora (já tratado no mousedown/mouseup)
                    if (clickedOnPoint) {
                        clickedOnPoint = false;
                        e.stopPropagation();
                        return;
                    }
                    
                    const target = e.target;
                    
                    // Ignorar cliques no painel
                    if (target.closest('#debug-panel')) return;
                    if (target.closest('button')) return;
                    
                    // Clique em ponto existente - já tratado via mouseup
                    if (target.classList.contains('debug-point-marker')) {
                        e.stopPropagation();
                        return;
                    }
                    
                    // Clique em linha do caminho (para inserir ponto)
                    if (target.classList.contains('debug-path-line')) {
                        const pathIdx = parseInt(target.dataset.pathIndex);
                        const segmentIdx = parseInt(target.dataset.segmentIndex);
                        this.debugInsertPointOnSegment(pathIdx, segmentIdx, e);
                        e.stopPropagation();
                        return;
                    }
                    
                    // Clique no mapa em modo adicionar (só se não clicou em nada especial)
                    if (AppState.debugAddMode && AppState.debugSelectedPath !== null) {
                        const mapRect = map.getBoundingClientRect();
                        const x = ((e.clientX - mapRect.left) / mapRect.width) * 100;
                        const y = ((e.clientY - mapRect.top) / mapRect.height) * 100;
                        
                        const roundedX = Math.round(x * 10) / 10;
                        const roundedY = Math.round(y * 10) / 10;
                        
                        if (roundedX >= 0 && roundedX <= 100 && roundedY >= 0 && roundedY <= 100) {
                            AppState.debugPaths[AppState.debugSelectedPath].push({ x: roundedX, y: roundedY });
                            this.debugUpdateStatus(`Ponto adicionado ao caminho ${AppState.debugSelectedPath + 1}`, 'green');
                            this.debugUpdateUI();
                            this.debugRenderPaths();
                        }
                    }
                };

                // Início do arraste
                this._debugMouseDownHandler = (e) => {
                    const target = e.target;
                    if (target.classList.contains('debug-point-marker')) {
                        dragStart = { x: e.clientX, y: e.clientY };
                        draggedPoint = {
                            pathIndex: parseInt(target.dataset.pathIndex),
                            pointIndex: parseInt(target.dataset.pointIndex)
                        };
                        clickedOnPoint = true;
                        
                        // IMPORTANTE: Bloqueia propagação para não mover o mapa
                        e.preventDefault();
                        e.stopPropagation();
                        
                        // Desabilita temporariamente o pan do mapa
                        if (this.elements.mapViewport) {
                            this.elements.mapViewport.style.pointerEvents = 'none';
                        }
                        if (this.elements.map) {
                            this.elements.map.style.cursor = 'grabbing';
                        }
                    }
                };

                // Durante o arraste
                this._debugMouseMoveHandler = (e) => {
                    if (!dragStart || !draggedPoint) return;
                    
                    const dx = Math.abs(e.clientX - dragStart.x);
                    const dy = Math.abs(e.clientY - dragStart.y);
                    
                    if (dx > 3 || dy > 3) {
                        isDragging = true;
                        
                        const mapRect = map.getBoundingClientRect();
                        const x = ((e.clientX - mapRect.left) / mapRect.width) * 100;
                        const y = ((e.clientY - mapRect.top) / mapRect.height) * 100;
                        
                        const roundedX = Math.max(0, Math.min(100, Math.round(x * 10) / 10));
                        const roundedY = Math.max(0, Math.min(100, Math.round(y * 10) / 10));
                        
                        // Atualiza posição do ponto
                        const path = AppState.debugPaths[draggedPoint.pathIndex];
                        if (path && path[draggedPoint.pointIndex]) {
                            path[draggedPoint.pointIndex].x = roundedX;
                            path[draggedPoint.pointIndex].y = roundedY;
                            this.debugRenderPaths();
                        }
                        
                        e.preventDefault();
                    }
                };

                // Fim do arraste
                this._debugMouseUpHandler = (e) => {
                    // Reabilita o pan do mapa
                    if (this.elements.mapViewport) {
                        this.elements.mapViewport.style.pointerEvents = '';
                    }
                    if (this.elements.map) {
                        this.elements.map.style.cursor = '';
                    }
                    
                    if (isDragging && draggedPoint) {
                        // Foi um arraste - atualiza posição
                        const path = AppState.debugPaths[draggedPoint.pathIndex];
                        const point = path[draggedPoint.pointIndex];
                        this.debugUpdateStatus(`Ponto movido para (${point.x}%, ${point.y}%)`, 'blue');
                        this.debugSelectPoint(draggedPoint.pathIndex, draggedPoint.pointIndex);
                    } else if (clickedOnPoint && draggedPoint) {
                        // Foi um clique simples - seleciona o ponto
                        this.debugSelectPoint(draggedPoint.pathIndex, draggedPoint.pointIndex);
                    }
                    
                    dragStart = null;
                    draggedPoint = null;
                    
                    // Delay para resetar flags
                    setTimeout(() => { 
                        isDragging = false;
                        clickedOnPoint = false;
                    }, 50);
                };

                // Adiciona capture: true para pegar eventos antes do mapa
                viewport.addEventListener('click', this._debugClickHandler, true);
                viewport.addEventListener('mousedown', this._debugMouseDownHandler, true);
                document.addEventListener('mousemove', this._debugMouseMoveHandler);
                document.addEventListener('mouseup', this._debugMouseUpHandler);
            },

            debugDisableInteraction() {
                const viewport = this.elements.mapViewport;
                if (viewport && this._debugClickHandler) {
                    viewport.removeEventListener('click', this._debugClickHandler, true);
                }
                if (viewport && this._debugMouseDownHandler) {
                    viewport.removeEventListener('mousedown', this._debugMouseDownHandler, true);
                }
                if (this._debugMouseMoveHandler) {
                    document.removeEventListener('mousemove', this._debugMouseMoveHandler);
                }
                if (this._debugMouseUpHandler) {
                    document.removeEventListener('mouseup', this._debugMouseUpHandler);
                }
                
                // Garante que o pan volta ao normal
                if (this.elements.mapViewport) {
                    this.elements.mapViewport.style.pointerEvents = '';
                }
            },

            debugInsertPointOnSegment(pathIndex, segmentIndex, event) {
                const map = this.elements.map;
                const mapRect = map.getBoundingClientRect();
                const x = ((event.clientX - mapRect.left) / mapRect.width) * 100;
                const y = ((event.clientY - mapRect.top) / mapRect.height) * 100;
                
                const roundedX = Math.round(x * 10) / 10;
                const roundedY = Math.round(y * 10) / 10;
                
                // Insere o ponto após o segmentIndex
                AppState.debugPaths[pathIndex].splice(segmentIndex + 1, 0, { x: roundedX, y: roundedY });
                
                this.debugUpdateStatus(`Ponto inserido no caminho ${pathIndex + 1}`, 'green');
                this.debugSelectPoint(pathIndex, segmentIndex + 1);
                this.debugUpdateUI();
                this.debugRenderPaths();
            },

            debugRenderPaths() {
                const map = this.elements.map;
                if (!map) return;

                // Remove gráficos anteriores
                this.debugRemoveGraphics();

                // Container para elementos interativos
                const container = document.createElement('div');
                container.id = 'debug-paths-container';
                container.style.cssText = `
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    pointer-events: none;
                    z-index: 998;
                `;

                // SVG para linhas
                const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                svg.id = 'debug-paths-svg';
                svg.style.cssText = `
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: 998;
                `;
                svg.setAttribute('viewBox', '0 0 100 100');
                svg.setAttribute('preserveAspectRatio', 'none');

                const colors = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];

                // Desenha cada caminho
                AppState.debugPaths.forEach((path, pathIndex) => {
                    if (path.length === 0) return;
                    
                    const color = colors[pathIndex % colors.length];
                    const isSelected = AppState.debugSelectedPath === pathIndex;
                    
                    // Desenha linhas clicáveis entre pontos
                    for (let i = 0; i < path.length - 1; i++) {
                        const p1 = path[i];
                        const p2 = path[i + 1];
                        
                        // Linha de fundo (mais grossa para clique)
                        const hitLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                        hitLine.setAttribute('x1', p1.x);
                        hitLine.setAttribute('y1', p1.y);
                        hitLine.setAttribute('x2', p2.x);
                        hitLine.setAttribute('y2', p2.y);
                        hitLine.setAttribute('stroke', 'transparent');
                        hitLine.setAttribute('stroke-width', '2');
                        hitLine.style.pointerEvents = 'stroke';
                        hitLine.style.cursor = 'crosshair';
                        hitLine.classList.add('debug-path-line');
                        hitLine.dataset.pathIndex = pathIndex;
                        hitLine.dataset.segmentIndex = i;
                        svg.appendChild(hitLine);
                        
                        // Linha visível
                        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                        line.setAttribute('x1', p1.x);
                        line.setAttribute('y1', p1.y);
                        line.setAttribute('x2', p2.x);
                        line.setAttribute('y2', p2.y);
                        line.setAttribute('stroke', color);
                        line.setAttribute('stroke-width', isSelected ? '0.8' : '0.5');
                        line.setAttribute('stroke-linecap', 'round');
                        line.setAttribute('opacity', isSelected ? '1' : '0.6');
                        line.style.pointerEvents = 'none';
                        svg.appendChild(line);
                    }
                    
                    // Desenha pontos (como elementos HTML para melhor interação)
                    path.forEach((point, pointIndex) => {
                        const isPointSelected = isSelected && AppState.debugSelectedPoint === pointIndex;
                        const size = isPointSelected ? 14 : 10;
                        
                        const marker = document.createElement('div');
                        marker.className = 'debug-point-marker';
                        marker.dataset.pathIndex = pathIndex;
                        marker.dataset.pointIndex = pointIndex;
                        marker.style.cssText = `
                            position: absolute;
                            left: ${point.x}%;
                            top: ${point.y}%;
                            transform: translate(-50%, -50%);
                            width: ${size}px;
                            height: ${size}px;
                            background: ${color};
                            border: 2px solid ${isPointSelected ? '#000' : '#fff'};
                            border-radius: 50%;
                            cursor: ${isPointSelected ? 'grab' : 'pointer'};
                            pointer-events: auto;
                            z-index: 1000;
                            box-shadow: 0 1px 3px rgba(0,0,0,0.3);
                            ${isPointSelected ? 'box-shadow: 0 0 0 3px rgba(0,0,0,0.2), 0 2px 4px rgba(0,0,0,0.3);' : ''}
                        `;
                        marker.title = `Caminho ${pathIndex + 1}, Ponto ${pointIndex + 1}\n(${point.x}%, ${point.y}%)`;
                        
                        container.appendChild(marker);
                    });
                });

                map.appendChild(svg);
                map.appendChild(container);
            },

            debugRemoveGraphics() {
                const svg = document.getElementById('debug-paths-svg');
                const container = document.getElementById('debug-paths-container');
                if (svg) svg.remove();
                if (container) container.remove();
            },

            // ========== SISTEMA DE NAVEGAÇÃO ==========
            
            startNavigation(locationId) {
                const location = DataService.locations.find(loc => loc.id === locationId);
                if (!location) {
                    this.showNotification('Local não encontrado');
                    return;
                }

                console.log('[Navigation] Starting navigation to:', location.name);
                console.log('[Navigation] User position:', AppState.userPosition);
                console.log('[Navigation] Destination coords:', location.coordinates);
                console.log('[Navigation] Available nodes:', DataService.navNodes.length);
                console.log('[Navigation] Available edges:', DataService.navEdges.length);

                // Encontra nós mais próximos da origem e destino
                const userNode = DataService.findNearestNode(AppState.userPosition.x, AppState.userPosition.y);
                const destNode = DataService.findNearestNode(location.coordinates.x, location.coordinates.y);

                console.log('[Navigation] User node found:', userNode);
                console.log('[Navigation] Dest node found:', destNode);

                if (!userNode || !destNode) {
                    this.showNotification('Não foi possível calcular a rota');
                    return;
                }

                // Calcula caminho
                const path = DataService.findPath(userNode.id, destNode.id);
                console.log('[Navigation] Path result:', path);
                
                if (!path || path.length === 0) {
                    this.showNotification('Caminho não encontrado');
                    return;
                }

                // Adiciona ponto de origem (posição do usuário) no início
                const fullPath = [
                    { x: AppState.userPosition.x, y: AppState.userPosition.y, id: 'start' },
                    ...path,
                    { x: location.coordinates.x, y: location.coordinates.y, id: 'dest' }
                ];

                // Atualiza estado
                AppState.isNavigating = true;
                AppState.navigationPath = fullPath;
                AppState.navigationDestination = location;

                // Fecha modal
                hideModal();

                // Renderiza rota no mapa
                this.renderNavigationRoute();
                this.showNavigationPanel(location, fullPath);
            },

            cancelNavigation() {
                AppState.isNavigating = false;
                AppState.navigationPath = null;
                AppState.navigationDestination = null;

                // Remove elementos de navegação
                this.removeNavigationRoute();
                this.hideNavigationPanel();
                
                this.showNotification('Navegação cancelada');
            },

            renderNavigationRoute() {
                const map = this.elements.map;
                if (!map || !AppState.navigationPath) return;

                // Remove rota anterior
                this.removeNavigationRoute();

                const path = AppState.navigationPath;
                
                // Cria SVG para desenhar a rota
                const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                svg.id = 'navigation-route';
                svg.style.cssText = `
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    pointer-events: none;
                    z-index: 5;
                `;

                // Cria path da rota
                let pathD = `M ${path[0].x} ${path[0].y}`;
                for (let i = 1; i < path.length; i++) {
                    pathD += ` L ${path[i].x} ${path[i].y}`;
                }

                // Linha de fundo (borda)
                const bgLine = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                bgLine.setAttribute('d', pathD);
                bgLine.setAttribute('fill', 'none');
                bgLine.setAttribute('stroke', '#1e40af');
                bgLine.setAttribute('stroke-width', '1.2');
                bgLine.setAttribute('stroke-linecap', 'round');
                bgLine.setAttribute('stroke-linejoin', 'round');

                // Linha principal (animada)
                const mainLine = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                mainLine.setAttribute('d', pathD);
                mainLine.setAttribute('fill', 'none');
                mainLine.setAttribute('stroke', '#3b82f6');
                mainLine.setAttribute('stroke-width', '0.8');
                mainLine.setAttribute('stroke-linecap', 'round');
                mainLine.setAttribute('stroke-linejoin', 'round');
                mainLine.setAttribute('stroke-dasharray', '2 1');
                mainLine.style.animation = 'route-dash 1s linear infinite';

                svg.setAttribute('viewBox', '0 0 100 100');
                svg.setAttribute('preserveAspectRatio', 'none');
                svg.appendChild(bgLine);
                svg.appendChild(mainLine);
                map.appendChild(svg);

                // Adiciona marcador de posição do usuário
                const userMarker = document.createElement('div');
                userMarker.id = 'user-position-marker';
                userMarker.className = 'user-marker';
                userMarker.style.cssText = `
                    position: absolute;
                    left: ${AppState.userPosition.x}%;
                    top: ${AppState.userPosition.y}%;
                    transform: translate(-50%, -50%);
                    width: 16px;
                    height: 16px;
                    background: #3b82f6;
                    border: 3px solid white;
                    border-radius: 50%;
                    z-index: 15;
                    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.3), 0 2px 8px rgba(0,0,0,0.3);
                    animation: pulse-user 2s infinite;
                `;
                map.appendChild(userMarker);

                // Adiciona marcador de destino
                const destMarker = document.createElement('div');
                destMarker.id = 'destination-marker';
                destMarker.style.cssText = `
                    position: absolute;
                    left: ${AppState.navigationDestination.coordinates.x}%;
                    top: ${AppState.navigationDestination.coordinates.y}%;
                    transform: translate(-50%, -100%);
                    z-index: 15;
                `;
                destMarker.innerHTML = `
                    <div style="
                        width: 24px;
                        height: 24px;
                        background: #ef4444;
                        border-radius: 50% 50% 50% 0;
                        transform: rotate(-45deg);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                    ">
                        <i class="fas fa-flag" style="transform: rotate(45deg); color: white; font-size: 10px;"></i>
                    </div>
                `;
                map.appendChild(destMarker);
            },

            removeNavigationRoute() {
                const route = document.getElementById('navigation-route');
                const userMarker = document.getElementById('user-position-marker');
                const destMarker = document.getElementById('destination-marker');
                
                if (route) route.remove();
                if (userMarker) userMarker.remove();
                if (destMarker) destMarker.remove();
            },

            showNavigationPanel(location, path) {
                // Calcula distância e tempo
                const pathDistance = DataService.calculatePathDistance(path);
                const meters = DataService.distanceToMeters(pathDistance);
                const minutes = DataService.estimateWalkTime(meters);

                let panel = document.getElementById('navigation-panel');
                if (!panel) {
                    panel = document.createElement('div');
                    panel.id = 'navigation-panel';
                    panel.className = 'fixed bottom-28 left-4 right-4 z-40 glass-effect rounded-2xl p-4 shadow-float';
                    document.body.appendChild(panel);
                }

                panel.innerHTML = `
                    <div class="flex items-center justify-between mb-3">
                        <div class="flex items-center space-x-3">
                            <div class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                                <i class="fas fa-route text-white"></i>
                            </div>
                            <div>
                                <h4 class="font-bold text-gray-800 text-sm">Navegando para</h4>
                                <p class="text-gray-600 text-xs truncate max-w-[180px]">${location.name}</p>
                            </div>
                        </div>
                        <button onclick="UIController.cancelNavigation()" class="p-2 bg-red-100 hover:bg-red-200 rounded-full transition-colors">
                            <i class="fas fa-times text-red-500"></i>
                        </button>
                    </div>
                    <div class="flex items-center justify-around bg-gray-50 rounded-xl p-3">
                        <div class="text-center">
                            <p class="text-lg font-bold text-blue-600">${meters}m</p>
                            <p class="text-xs text-gray-500">Distância</p>
                        </div>
                        <div class="w-px h-8 bg-gray-300"></div>
                        <div class="text-center">
                            <p class="text-lg font-bold text-blue-600">${minutes} min</p>
                            <p class="text-xs text-gray-500">Caminhando</p>
                        </div>
                        <div class="w-px h-8 bg-gray-300"></div>
                        <div class="text-center">
                            <p class="text-lg font-bold text-green-600"><i class="fas fa-walking"></i></p>
                            <p class="text-xs text-gray-500">A pé</p>
                        </div>
                    </div>
                `;

                panel.classList.remove('hidden');
            },

            hideNavigationPanel() {
                const panel = document.getElementById('navigation-panel');
                if (panel) panel.classList.add('hidden');
            }
        };

// Global functions
function hideModal() {
    const modal = document.getElementById('location-modal');
    if (modal) modal.classList.add('hidden');
}

// expose hideModal globally for inline onclick handlers in the HTML
if (typeof window !== 'undefined') {
    window.hideModal = hideModal;
    // Expose UIController for search overlay onclick
    window.UIController = UIController;
}

// exportable mount function for embedding in other apps
export function mountOktoberMap(root = document) {
    try {
        console.info('[OktoberMap] mountOktoberMap called with root:', root && (root.id || root.tagName));
        try {
            const sampleMapEl = (root && root.querySelector && root.querySelector('#oktober-map')) || document.querySelector('#oktober-map');
            console.debug('[OktoberMap] mount - map element present?', !!sampleMapEl);
        } catch (e) { console.debug('[OktoberMap] mount - map element check failed', e); }
        console.debug('[OktoberMap] mount - DataService.locations length:', Array.isArray(DataService.locations) ? DataService.locations.length : 'not-array');
        console.debug('[OktoberMap] mount - DataService.events length:', Array.isArray(DataService.events) ? DataService.events.length : 'not-array');
        UIController.init(root);
        if (typeof window !== 'undefined') window.__oktober_map_initialized = true;
        return { UIController, DataService, AppState };
    } catch (err) {
        console.error('[OktoberMap] mountOktoberMap failed', err);
        try { console.error('AppState:', AppState); console.error('DataService.events:', DataService && DataService.events); } catch(e){}
        throw err;
    }
}

// Auto-initialize when loaded directly in the browser (keeps backward compatibility)
if (typeof window !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        if (!window.__oktober_map_initialized) {
            UIController.init(document);
            window.__oktober_map_initialized = true;
        }
    });
}

// Global error handlers to capture runtime issues and print helpful state
if (typeof window !== 'undefined') {
    window.addEventListener('error', function (e) {
        try {
            console.error('[OktoberMap] Uncaught error:', e.message, e.filename + ':' + e.lineno + ':' + e.colno, e.error || e);
            console.error('[OktoberMap] AppState snapshot:', AppState);
            console.error('[OktoberMap] DataService.events snapshot:', DataService && DataService.events);
            console.error('[OktoberMap] DataService.locations snapshot:', DataService && DataService.locations);
        } catch (err) {
            console.error('[OktoberMap] error handler failed', err);
        }
    });

    window.addEventListener('unhandledrejection', function (e) {
        try {
            console.error('[OktoberMap] UnhandledRejection:', e.reason);
        } catch (err) {
            console.error('[OktoberMap] rejection handler failed', err);
        }
    });
}