-- ============================================
-- REUSOFÁCIL — seed.sql
-- Dados iniciais para testar o projeto
-- Rode: mysql -u root -p reusofacil < database/seed.sql
-- ============================================

USE reusofacil;

-- Categorias
INSERT INTO categorias (nome, icone, cor) VALUES
  ('Roupas',      '👕', '#E8F8EF'),
  ('Alimentos',   '🥦', '#EAF3DE'),
  ('Eletrônicos', '💻', '#EEEDFE'),
  ('Embalagens',  '📦', '#FAEEDA');

-- Dicas
INSERT INTO dicas (categoria_id, titulo, descricao) VALUES
  (1, 'Regra dos 30 usos',        'Antes de comprar, pergunte: vou usar isso mais de 30 vezes?'),
  (1, 'Doe antes de descartar',   'Doe roupas em bom estado para brechós antes de jogar fora.'),
  (1, 'Reutilize camisetas',      'Transforme camisetas velhas em panos de limpeza ou bolsas.'),
  (1, 'Pontos de coleta',         'Pesquise pontos de coleta de roupas na sua cidade.'),
  (2, 'Planeje as refeições',     'Planeje a semana antes de comprar — evita desperdício.'),
  (2, 'Use cascas e talos',       'Cascas e talos de legumes servem para caldos nutritivos.'),
  (2, 'Congele frutas maduras',   'Congele frutas antes que estraguem para usar em vitaminas.'),
  (2, 'Faça compostagem',         'Restos orgânicos viram adubo para suas plantas.'),
  (3, 'Conserte antes de trocar', 'Veja se o eletrônico pode ser consertado antes de comprar novo.'),
  (3, 'Descarte correto',         'Nunca jogue pilha ou bateria no lixo comum.'),
  (3, 'Doe eletrônicos usados',   'Eletrônicos em bom estado podem ser doados para escolas.'),
  (3, 'Lojas devem receber',      'Redes de varejo são obrigadas por lei a receber eletrônicos velhos.'),
  (4, 'Potes de vidro',           'Use potes de vidro de conservas como porta-mantimentos.'),
  (4, 'Sacolas reutilizáveis',    'Substitua sacolinhas plásticas por sacolas reutilizáveis.'),
  (4, 'Caixas de papelão',        'Caixas de papelão podem virar organizadores ou brinquedos.'),
  (4, 'Prefira refil',            'Prefira produtos com embalagem menor ou refil.');