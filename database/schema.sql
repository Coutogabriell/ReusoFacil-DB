-- ============================================
-- REUSOFÁCIL — schema.sql
-- Criação das tabelas do banco de dados
-- Rode no terminal do vscode: node backend/server.js
-- ============================================

CREATE DATABASE IF NOT EXISTS reusofacil CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE reusofacil;

-- Tabela de usuários
CREATE TABLE IF NOT EXISTS usuarios (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  nome      VARCHAR(100) NOT NULL,
  email     VARCHAR(150) NOT NULL UNIQUE,
  senha     VARCHAR(255) NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de categorias
CREATE TABLE IF NOT EXISTS categorias (
  id    INT AUTO_INCREMENT PRIMARY KEY,
  nome  VARCHAR(50) NOT NULL,
  icone VARCHAR(10),
  cor   VARCHAR(20)
);

-- Tabela de dicas
CREATE TABLE IF NOT EXISTS dicas (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  categoria_id INT NOT NULL,
  titulo       VARCHAR(200) NOT NULL,
  descricao    TEXT,
  criado_em    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE CASCADE
);

-- Tabela de favoritos
CREATE TABLE IF NOT EXISTS favoritos (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  dica_id    INT NOT NULL,
  criado_em  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  FOREIGN KEY (dica_id)    REFERENCES dicas(id)    ON DELETE CASCADE,
  UNIQUE KEY uq_favorito (usuario_id, dica_id)
);

-- Tabela de progresso (gamificação)
CREATE TABLE IF NOT EXISTS progresso (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id      INT NOT NULL UNIQUE,
  pontos          INT DEFAULT 0,
  dicas_lidas     INT DEFAULT 0,
  cats_exploradas INT DEFAULT 0,
  atualizado_em   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);
