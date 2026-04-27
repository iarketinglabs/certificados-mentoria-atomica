# Publicar no GitHub Pages

## 1. Criar repositório no GitHub

1. Acesse github.com → **New repository**
2. Dê um nome (ex: `certificados-mentoria-atomica`)
3. Deixe **Public** (necessário para GitHub Pages gratuito)
4. Clique em **Create repository**

## 2. Fazer upload dos ficheiros

No terminal, dentro da pasta `/home/claude/repo/`:

```bash
git init
git add .
git commit -m "Certificados Mentoria Atômica"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/certificados-mentoria-atomica.git
git push -u origin main
```

> Substitua `SEU-USUARIO` pelo seu nome de utilizador do GitHub.

## 3. Ativar GitHub Pages

1. No repositório, clique em **Settings**
2. Menu lateral → **Pages**
3. Em *Branch*, selecione **main** e pasta **/ (root)**
4. Clique em **Save**

Aguarde 1-2 minutos. O site ficará disponível em:

```
https://SEU-USUARIO.github.io/certificados-mentoria-atomica/
```

## 4. Links individuais de cada certificado

| Aluno(a)          | URL                                                  |
|-------------------|------------------------------------------------------|
| Adriano Morais    | `.../certificados/adriano-morais.html`    |
| Dimas Teixeira    | `.../certificados/dimas-teixeira.html`    |
| Aida Almeida      | `.../certificados/aida-almeida.html`      |
| Eva de Matos      | `.../certificados/eva-de-matos.html`      |
| Simone Beja       | `.../certificados/simone-beja.html`       |
| Fernando Darcie   | `.../certificados/fernando-darcie.html`   |
| Rafael Stremel    | `.../certificados/rafael-stremel.html`    |
| Beatriz Fonseca   | `.../certificados/beatriz-fonseca.html`   |
| Mauriza Santana   | `.../certificados/mauriza-santana.html`   |
| Franklin Brandão  | `.../certificados/franklin-brandao.html`  |
| Daniele Wall      | `.../certificados/daniele-wall.html`      |
| Jéssica Costa     | `.../certificados/jessica-costa.html`     |
| Samara Lopes      | `.../certificados/samara-lopes.html`      |
| Thalia Mendonça   | `.../certificados/thalia-mendonca.html`   |

## 5. Como partilhar no LinkedIn (fluxo do aluno)

1. Abrir o link individual do certificado
2. Clicar em **Compartilhar no LinkedIn**
3. A imagem PNG é baixada automaticamente
4. O LinkedIn abre com o texto do post já preenchido
5. Clicar no ícone de **clipe / documento** e anexar a imagem baixada
6. Publicar
