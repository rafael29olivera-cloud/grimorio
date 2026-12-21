# Grimório

Biblioteca independente de magias para D&D 5ª edição — regras de referência de 2014.

## Estado do projeto

O repositório começa pela estrutura da aplicação. O catálogo de magias ainda está vazio: os registros serão adicionados e conferidos por círculo, começando pelos truques.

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

## Modelo previsto para cada magia

Cada registro de magia poderá conter:

- Identificador estável, nome, círculo e escola.
- Tempo de conjuração, alcance, componentes e duração.
- Indicação de concentração e ritual.
- Resumo e explicação original do efeito.
- Testes de resistência, condições aplicadas e limitações.
- Progressão quando conjurada em círculos superiores.
- Fonte bibliográfica e página.

As permissões de acesso ficam em `data/access.json`, e não duplicadas dentro do cadastro da magia. Tipos previstos: `class_list`, `expanded_list`, `always_prepared`, `additional_known` e `special_access`. Uma relação pode ter `subclass_id` para representar uma concessão específica de subclasse.

## Desenvolvimento

1. Construir e revisar a interface.
2. Cadastrar todos os truques e auditar as listas de acesso.
3. Seguir círculo por círculo, até o 9º.
4. Revisar magias especiais, condições, progressões e fontes.

O projeto não copia textos integrais de livros. As descrições serão redigidas de forma original e as fontes serão identificadas.
