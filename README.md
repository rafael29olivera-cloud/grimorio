# Grimório

Biblioteca independente de magias para D&D 5ª edição — regras de referência de 2014.

## Estado do projeto

O repositório começa pela estrutura da aplicação. O catálogo de truques (0º círculo) foi iniciado com 46 magias. Os demais círculos permanecem vazios e serão preenchidos em etapas, com conferência de listas e regras.

## Estrutura

- `index.html`: página principal.
- `styles.css`: identidade visual e layout responsivo.
- `app.js`: pesquisa, filtros, agrupamento e página individual de magia.
- `data/classes.json`: classes que podem ser usadas nos filtros.
- `data/subclasses.json`: catálogo de subclasses, separado das classes.
- `data/sources.json`: fontes bibliográficas.
- `data/access.json`: relações entre magias, classes, subclasses e tipos de acesso.
- `data/conditions.json`: glossário de condições.
- `data/spells/circle-0.json` a `circle-9.json`: registros separados por círculo.

## Filtros e navegação

A página apresenta o catálogo completo quando nenhum filtro está ativo. A pesquisa textual localiza magias pelo nome e pelos resumos. Os filtros podem ser combinados: classe, subclasse, círculo e fonte. Ao escolher apenas uma classe, entram também as magias que ela recebe por subclasses; ao selecionar uma subclasse, permanecem as opções gerais da classe e as específicas daquela subclasse. O botão **Ver grimório completo** remove todos os filtros.

O seletor de subclasses foi preenchido com as 117 subclasses/especializações já catalogadas no Compêndio de Personagens. Os projetos continuam independentes: os dados foram copiados para este repositório e serão mantidos aqui.

## Primeiro catálogo: truques

O arquivo `data/spells/circle-0.json` contém 46 truques publicados, reunindo Livro do Jogador, Elemental Evil Player's Companion, Sword Coast Adventurer's Guide, Guildmasters' Guide to Ravnica, Xanathar, Tasha e Explorer's Guide to Wildemount. Conteúdo de Unearthed Arcana/playtest não foi incluído como regra oficial.

As descrições são resumos originais em português. A disponibilidade por classe e acesso de subclasse está separada em `data/access.json`. A página individual mostra dano, tipo de ataque/teste, progressão por nível e condições aplicadas.

## Modelo previsto para cada magia

Cada registro de magia poderá conter:

- Identificador estável, nome, círculo e escola.
- Tempo de conjuração, alcance, componentes e duração.
- Indicação de concentração e ritual.
- Resumo e explicação original do efeito.
- Testes de resistência, condições aplicadas e limitações.
- Progressão quando conjurada em círculos superiores.
- Fonte bibliográfica e página.

O formato de cada registro está documentado em `data/spell-schema.json`. As permissões de acesso ficam em `data/access.json`, e não duplicadas dentro do cadastro da magia. Tipos previstos: `class_list`, `expanded_list`, `always_prepared`, `additional_known` e `special_access`. Uma relação pode ter `subclass_id` para representar uma concessão específica de subclasse.

## Desenvolvimento

1. Construir e revisar a interface.
2. Truques (0º círculo): 46 registros iniciais, em revisão e auditoria de listas e acessos especiais.
3. Seguir círculo por círculo, do 1º ao 9º.
4. Revisar magias especiais, condições, progressões e fontes.

O projeto não copia textos integrais de livros. As descrições serão redigidas de forma original e as fontes serão identificadas.
