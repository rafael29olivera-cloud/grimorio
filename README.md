# Grimório

Biblioteca independente de magias para D&D 5ª edição — regras de referência de 2014.

## Estado do projeto

O catálogo contém 46 truques (0º círculo), 79 magias de 1º círculo, 88 magias de 2º círculo, 75 magias de 3º círculo, 52 magias de 4º círculo, 62 magias de 5º círculo, 48 magias de 6º círculo, 28 magias de 7º círculo, 24 magias de 8º círculo e 22 magias de 9º círculo — 524 registros ao todo.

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

## Truques (0º círculo)

O arquivo `data/spells/circle-0.json` contém 46 truques publicados, reunindo Livro do Jogador, Elemental Evil Player's Companion, Sword Coast Adventurer's Guide, Guildmasters' Guide to Ravnica, Xanathar, Tasha e Explorer's Guide to Wildemount. Conteúdo de Unearthed Arcana/playtest não foi incluído como regra oficial.

## Catálogo de 1º círculo

Foram cadastradas 79 magias únicas, com descrições originais em português, dados de conjuração, alcance, componentes, duração, concentração, ritual, dano ou cura, testes, condições e progressão quando aplicável. As fontes incluem Livro do Jogador, Xanathar, Tasha, Explorer's Guide to Wildemount, Icewind Dale, Acquisitions Incorporated, Guildmasters' Guide to Ravnica e Strixhaven. Reimpressões são referenciadas sem duplicar a magia.

## Catálogo de 2º círculo

Foram cadastradas 88 magias únicas, cobrindo o Livro do Jogador, Xanathar, Tasha, Wildemount, Strixhaven, Fizban, Acquisitions Incorporated e suplementos/aventuras oficiais como Lost Laboratory of Kwalish, Spelljammer, Planescape e The Book of Many Things. As descrições são resumos originais em português. O arquivo registra tempo de conjuração, alcance, componentes, duração, concentração, ritual, efeitos, dano/cura, testes, condições e progressão quando aplicável. Reimpressões não são duplicadas.

A disponibilidade por classe e subclasse fica separada em `data/access.json`, com listas normais, listas expandidas, magias sempre preparadas, magias adicionais conhecidas e acessos especiais. Conteúdo de playtest/Unearthed Arcana não é tratado como regra oficial.

## Catálogo de 3º círculo

Foram cadastradas 75 magias únicas de 3º círculo, reunindo Livro do Jogador, Guia de Xanathar para Tudo, Caldeirão de Tudo de Tasha, Explorer's Guide to Wildemount, Acquisitions Incorporated, Adventures in the Forgotten Realms: A Verdant Tomb, The Book of Many Things, Fizban's Treasury of Dragons e Lost Laboratory of Kwalish. Reimpressões oficiais de Elemental Evil, Volo's Guide to Monsters e Mordenkainen Presents: Monsters of the Multiverse aparecem como fontes adicionais, sem duplicar registros. As descrições foram redigidas em português e os acessos por classe/subclasse distinguem magias de lista, sempre preparadas, expandidas e opções especiais.

## Catálogo de 4º círculo

Foram cadastradas 52 magias únicas de 4º círculo, reunindo Livro do Jogador, Guia de Xanathar para Tudo, Caldeirão de Tudo de Tasha, Explorer's Guide to Wildemount, Fizban's Treasury of Dragons, The Book of Many Things e Lost Laboratory of Kwalish. Cada registro inclui descrição original em português, tempo, alcance, componentes materiais, duração, concentração, dano, testes, condições, progressão e página de referência. As listas de classe e subclasses distinguem magias normais, sempre preparadas, adicionais conhecidas, listas expandidas e acessos especiais.

## Catálogo de 5º círculo

Foram cadastradas 62 magias únicas de 5º círculo, reunindo Livro do Jogador, Guia de Xanathar para Tudo, Caldeirão de Tudo de Tasha, Explorer's Guide to Wildemount, Fizban's Treasury of Dragons e o guia de Spelljammer. Cada registro inclui descrição original em português, tempo, alcance, componentes materiais, duração, concentração, dano ou cura, testes, condições, progressão e página de referência. As listas de classe e subclasses distinguem magias normais, sempre preparadas, adicionais conhecidas, listas expandidas e acessos especiais.

## Catálogo de 6º círculo

Foram cadastradas 48 magias únicas de 6º círculo, reunindo Livro do Jogador, Guia de Xanathar para Tudo, Caldeirão de Tudo de Tasha, Explorer's Guide to Wildemount e Fizban's Treasury of Dragons. Os registros incluem descrições originais em português, tempo, alcance, componentes, duração, concentração, efeitos, testes, dano ou cura, progressão e páginas de referência. Os acessos especiais incluem Segredos Mágicos do Bardo, Magia Divina, Maestria Arcana do Domínio da Arcana e Dunamancia.


## Catálogo de 7º círculo

Foram cadastradas 28 magias únicas de 7º círculo: Livro do Jogador (20), Guia de Xanathar para Tudo (4), Caldeirão de Tudo de Tasha (1), Explorer's Guide to Wildemount (1), Fizban's Treasury of Dragons (1) e Icewind Dale: Rime of the Frostmaiden (1). Os registros incluem descrições originais em português, tempos e alcances, componentes materiais e custos, duração, concentração, dano, cura, testes, condições e progressão quando aplicável.

Os acessos por classe e subclasse distinguem listas normais, magias adicionais opcionais de Tasha, Segredos Mágicos do Bardo (14º nível), Magia Divina da Alma Divina (13º nível), Maestria Arcana do Domínio da Arcana (17º nível) e as magias de Dunamancia para Cronurgia/Gravituria (13º nível, com permissão do Mestre). Nenhuma magia de 7º círculo foi atribuída a Artífice, Paladino, Patrulheiro ou subclasses marciais sem progressão para esse círculo.


## Catálogo de 8º círculo

Foram cadastradas 24 magias únicas de 8º círculo: Livro do Jogador (18), Guia de Xanathar para Tudo (4) e Explorer's Guide to Wildemount (2). Os registros possuem descrições originais em português, tempo de conjuração, alcance, componentes e custos materiais, duração, concentração, dano, cura, testes, condições e efeitos especiais.

Os acessos distinguem listas normais, magias adicionais opcionais de Tasha, Segredos Mágicos do Bardo (18º nível), Magia Divina da Alma Divina (15º nível), Maestria Arcana do Domínio da Arcana (17º nível) e as opções de Dunamancia para Cronurgia/Gravituria (15º nível, com permissão do Mestre). As magias de Dunamancia não são tratadas como parte da lista comum de Mago.


## Catálogo de 9º círculo

Foram cadastradas 22 magias de 9º círculo: Livro do Jogador (16), Guia de Xanathar para Tudo (3), Caldeirão de Tudo de Tasha (1) e Explorer's Guide to Wildemount (2). Os registros incluem descrições mecânicas em português, tempo de conjuração, alcance, componentes e custos materiais, duração, concentração, dano, cura, testes de resistência, condições e efeitos especiais.

Os acessos distinguem listas de classe, magias adicionais opcionais de Tasha, Arcano Místico do Bruxo (17º nível), Segredos Mágicos do Bardo (18º nível), Magia Divina da Alma Divina (17º nível), Maestria Arcana do Domínio da Arcana (17º nível) e opções de Dunamancia para Cronurgia/Gravituria (17º nível, com permissão do Mestre). O acesso a Desejo não é concedido ao Patrono Gênio apenas pela característica Desejo Limitado, que não equivale a aprender ou conjurar a magia Desejo.

## Modelo de dados

Cada registro usa identificador estável, nome, círculo, escola, tempo de conjuração, alcance, componentes, duração, concentração, ritual, resumo, explicação original, testes, condições, progressão e referência bibliográfica. O formato está documentado em `data/spell-schema.json`.

Os tipos de acesso em `data/access.json` são `class_list`, `expanded_list`, `always_prepared`, `additional_known`, `subclass_option` e `special_access`. Uma relação pode ter `subclass_id` para representar uma concessão específica de subclasse.

## Desenvolvimento

1. Interface e filtros.
2. Truques: 46 registros.
3. 1º círculo: 79 registros e acessos revisados.
4. 2º círculo: 88 registros; acessos de classe/subclasse em revisão.
5. 7º e 8º círculos: 28 e 24 registros, com acessos revisados.\n6. Seguir para o 9º círculo.
7. Revisar magias especiais, condições, progressões e fontes.

O projeto não copia textos integrais de livros. As descrições são redigidas de forma original e as fontes são identificadas.
