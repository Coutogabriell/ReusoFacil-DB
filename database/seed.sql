-- ============================================
-- REUSOFÁCIL — seed.sql
-- Dados iniciais do banco
-- Execute: mysql -u root -p reusofacil < database/seed.sql
-- Seguro para rodar múltiplas vezes (INSERT IGNORE)
-- ============================================

USE reusofacil;

-- ---- Categorias ----
INSERT IGNORE INTO categorias (id, nome, icone, cor) VALUES
  (1, 'Roupas',      '👕', '#E8F8EF'),
  (2, 'Alimentos',   '🥦', '#EAF3DE'),
  (3, 'Eletrônicos', '💻', '#EEEDFE'),
  (4, 'Embalagens',  '📦', '#FAEEDA'),
  (5, 'Reciclagem',  '♻️',  '#EAF3DE'),
  (6, 'Consumo',     '🛒', '#FAEEDA'),
  (7, 'Cidades',     '🌆', '#EAF3DE');

-- ---- Dicas rápidas (aba Categorias) ---- 
INSERT IGNORE INTO dicas (id, categoria_id, titulo, descricao, tempo_leitura, emoji, destaque) VALUES
  (1,  1, 'Regra dos 30 usos',        'Antes de comprar, pergunte: vou usar isso mais de 30 vezes?',                              NULL, '👕', 0),
  (2,  1, 'Doe antes de descartar',   'Doe roupas em bom estado para brechós antes de jogar fora.',                               NULL, '🎁', 0),
  (3,  1, 'Reutilize camisetas',      'Transforme camisetas velhas em panos de limpeza ou bolsas.',                               NULL, '✂️',  0),
  (4,  1, 'Pontos de coleta',         'Pesquise pontos de coleta de roupas na sua cidade.',                                       NULL, '📍', 0),
  (5,  2, 'Planeje as refeições',     'Planeje a semana antes de comprar — evita desperdício.',                                   NULL, '🗒️',  0),
  (6,  2, 'Use cascas e talos',       'Cascas e talos de legumes servem para caldos nutritivos.',                                  NULL, '🥗', 0),
  (7,  2, 'Congele frutas maduras',   'Congele frutas antes que estraguem para usar em vitaminas.',                               NULL, '🍌', 0),
  (8,  2, 'Faça compostagem',         'Restos orgânicos viram adubo para suas plantas.',                                          NULL, '🌱', 0),
  (9,  3, 'Conserte antes de trocar', 'Veja se o eletrônico pode ser consertado antes de comprar novo.',                         NULL, '🔧', 0),
  (10, 3, 'Descarte correto',         'Nunca jogue pilha ou bateria no lixo comum.',                                              NULL, '🔋', 0),
  (11, 3, 'Doe eletrônicos usados',   'Eletrônicos em bom estado podem ser doados para escolas.',                                 NULL, '🖥️',  0),
  (12, 3, 'Lojas devem receber',      'Redes de varejo são obrigadas por lei a receber eletrônicos velhos.',                      NULL, '🏪', 0),
  (13, 4, 'Potes de vidro',           'Use potes de vidro de conservas como porta-mantimentos.',                                  NULL, '🫙', 0),
  (14, 4, 'Sacolas reutilizáveis',    'Substitua sacolinhas plásticas por sacolas reutilizáveis.',                                NULL, '🛍️',  0),
  (15, 4, 'Caixas de papelão',        'Caixas de papelão podem virar organizadores ou brinquedos.',                               NULL, '📦', 0),
  (16, 4, 'Prefira refil',            'Prefira produtos com embalagem menor ou refil.',                                           NULL, '♻️',  0);

-- ---- Artigos (aba Educação) ----
INSERT IGNORE INTO dicas (id, categoria_id, titulo, descricao, tempo_leitura, emoji, destaque) VALUES
  (17, 7, 'Por que reciclar importa para sua cidade?',
   'Reciclar reduz o volume em aterros sanitários, gera renda para cooperativas e melhora a saúde urbana. Cidades que investem em coleta seletiva reduzem em até 30% os gastos com tratamento de resíduos e aumentam a qualidade do ar para seus moradores.',
   '5 min', '🌆', 1),

  (18, 6, 'O que acontece com o lixo eletrônico?',
   'Componentes valiosos como ouro, cobre e lítio viram matéria-prima quando descartados nos pontos certos. Apenas 20% do lixo eletrônico mundial é reciclado formalmente — o restante vai para aterros onde libera metais pesados no solo e na água.',
   '4 min', '💻', 0),

  (19, 7, 'Cidades mais sustentáveis do Brasil',
   'Curitiba, Florianópolis e Joinville lideram índices de coleta seletiva e mobilidade sustentável. Essas cidades investiram em infraestrutura verde, ciclovias e programas de educação ambiental que transformaram hábitos da população ao longo de décadas.',
   '6 min', '🌳', 0),

  (20, 6, 'Embalagens: o problema invisível',
   'A maior parte do plástico do oceano vem de embalagens descartáveis de uso único. Optar por produtos com embalagem reciclável ou refil pode reduzir em até 70% o volume de resíduos gerados por um domicílio ao longo de um ano.',
   '3 min', '📦', 0),

  (21, 5, 'Como começar uma composteira em casa',
   'Compostagem doméstica: o que pode entrar (frutas, legumes, borra de café), o que não pode (carnes, laticínios, gorduras) e como evitar mau cheiro mantendo a umidade correta. Com um balde simples, você transforma resíduo orgânico em adubo em 30 dias.',
   '7 min', '🪱', 0),

  (22, 6, 'Moda circular: o que é e como participar',
   'Aluguel, troca e brechó: maneiras de renovar o guarda-roupa sem produzir uma peça nova. A indústria da moda é responsável por 10% das emissões globais de CO₂ — escolher peças de segunda mão ou participar de eventos de troca pode fazer diferença real.',
   '5 min', '👗', 0),

  (23, 5, 'Como os símbolos de reciclagem funcionam',
   'Os números dentro do triângulo de reciclagem identificam o tipo de plástico: PET (1), PEAD (2), PVC (3), entre outros. Conhecer esses códigos ajuda a separar o lixo corretamente e aumenta as chances de o material ser reaproveitado na sua cidade.',
   '4 min', '♻️', 0),

  (24, 7, 'Coleta seletiva: como funciona na prática',
   'A coleta seletiva separa recicláveis (papel, plástico, metal e vidro) do lixo orgânico antes do caminhão coletar. Municípios com alta adesão reduzem em até 40% o volume enviado a aterros e geram empregos nas cooperativas de triagem.',
   '5 min', '🗑️', 0);
