# Grimório

Biblioteca independente de magias para **D&D 5ª edição**, usando as regras de referência de **2014**. O projeto é estático e pode ser publicado pelo GitHub Pages.

## Estado atual do catálogo

O catálogo contém **524 magias**, distribuídas pelos dez círculos:

| Círculo | Registros |
|---|---:|
| Truques (0º) | 46 |
| 1º | 79 |
| 2º | 88 |
| 3º | 75 |
| 4º | 52 |
| 5º | 62 |
| 6º | 48 |
| 7º | 28 |
| 8º | 24 |
| 9º | 22 |
| **Total** | **524** |

O conjunto de dados também contém 13 classes, 117 subclasses/especializações, 3.606 relações de acesso e 15 condições oficiais. Os registros estão separados por círculo e não são duplicados por reimpressões; as fontes adicionais ficam indicadas em cada magia.

## Interface

A página inicial permite pesquisar por nome original ou traduzido, descrição, resumo, efeito, escola, componentes, dano, cura, condição, duração, fonte e categorias. Os filtros podem ser combinados: classe, subclasse, círculo e fonte.

Ao selecionar uma classe, o catálogo considera também os acessos concedidos por suas subclasses. Ao selecionar uma subclasse, as opções gerais da classe continuam disponíveis, junto com as opções específicas daquela subclasse. O botão **Ver grimório completo** limpa os filtros.

Cada cartão apresenta escola e, quando aplicável, os indicadores de concentração e ritual. Ao abrir uma magia, a ficha individual reúne seus dados de conjuração, descrição, componentes, progressão, acesso por classe/subclasse, metadados de dano e cura, condições e referências bibliográficas.

A consulta por condições distingue quatro situações:
- `conditions`: condições aplicadas pela magia;
- `conditions_removed`: condições encerradas ou que podem ser encerradas pelo efeito;
- `conditions_suppressed`: condições temporariamente suprimidas;
- `conditions_immunities`: condições às quais a magia concede imunidade.

## Estrutura do repositório

- `index.html`: página principal e estrutura da interface.
- `styles.css`: identidade visual e layout responsivo.
- `app.js`: carregamento dos dados, pesquisa, filtros, cartões e fichas de magia.
- `data/classes.json`: as 13 classes utilizadas nos filtros.
- `data/subclasses.json`: catálogo de 117 subclasses/especializações.
- `data/sources.json`: fontes bibliográficas e identificadores.
- `data/access.json`: relações entre magias, classes, subclasses e tipos de acesso.
- `data/conditions.json`: glossário das 15 condições.
- `data/spell-schema.json`: esquema dos campos de cada registro de magia.
- `data/spells/circle-0.json` a `circle-9.json`: magias, separadas por círculo.

## Modelo de dados

Cada magia possui um identificador estável, nome em português, nome original, círculo, escola, tempo de conjuração, alcance, componentes, duração, concentração, ritual, resumo, descrição original em português, fontes e metadados mecânicos quando aplicáveis.

Os campos estruturados mais importantes incluem:

| Campo | Conteúdo |
|---|---|
| `damage` | Fórmula, tipo e aplicação do dano. |
| `healing` | Resumo do efeito de cura. |
| `saving_throw` | Teste de resistência exigido, quando houver. |
| `attack_type` | Tipo de ataque ou resolução do efeito, quando aplicável. |
| `conditions` | Condições aplicadas. |
| `conditions_removed` | Condições removidas ou encerradas. |
| `conditions_suppressed` | Condições suprimidas temporariamente. |
| `conditions_immunities` | Imunidades concedidas. |
| `upcast` | Efeito ao usar um espaço de círculo superior. |
| `scaling` | Progressão de truques por nível de personagem. |
| `source_id` | Fonte principal da entrada. |
| `source_ids` | Fontes adicionais e reimpressões. |
| `source_page` | Página da fonte, quando identificada. |

Os componentes usam `V` (verbal), `S` (somático), `M` (material) e `R` (royalties específicos de determinadas magias de cenário).

Os tipos de acesso em `data/access.json` são `class_list`, `expanded_list`, `always_prepared`, `additional_known`, `subclass_option` e `special_access`. Uma relação pode incluir `subclass_id`, `feature_name`, `minimum_level`, `source_id` e uma nota explicativa.

## Fontes e critérios

O catálogo reúne magias de livros e suplementos oficiais compatíveis com a referência de regras de 2014, incluindo Livro do Jogador, Sword Coast Adventurer's Guide, Elemental Evil Player's Companion, Xanathar, Eberron, Wildemount, Tasha, Fizban, Icewind Dale, Ravnica, Strixhaven, Acquisitions Incorporated, Spelljammer, Planescape e outros materiais identificados em `data/sources.json`.

As descrições são redigidas em português como resumos mecânicos originais; o projeto não reproduz textos integrais dos livros. Playtests/Unearthed Arcana não são tratados como regras oficiais.

## Auditorias concluídas

1. **Componentes e concentração:** revisão dos componentes materiais, custos específicos e sinalização de concentração.
2. **Acessos:** revisão das listas de classe, opções de subclasse, listas expandidas, magias sempre preparadas e acessos especiais.
3. **Condições e metadados:** glossário completo, IDs padronizados e separação entre aplicação, remoção, supressão e imunidade.
4. **Apresentação e documentação:** ficha individual atualizada para exibir os campos estruturados, pesquisa ampliada e este README revisado.

A auditoria estrutural mais recente confirmou 524 magias com referências de condição válidas e relações de acesso associadas. Há 15 entradas sem número de página confirmado; essas páginas foram deixadas sem valor em vez de receberem uma referência presumida.

## Publicação

O site é estático: basta publicar a raiz do repositório pelo GitHub Pages. Não há servidor de aplicação nem banco de dados. As atualizações são feitas diretamente nos arquivos JSON e nos arquivos da interface.
