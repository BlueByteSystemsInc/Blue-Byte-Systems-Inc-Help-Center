---
title: Planificação | Configurações de chapa metálica
description: Exporte o contorno planificado, as linhas de dobra e outros detalhes de fabricação.
ms.topic: how-to
---

# Planificação

[Configurações de chapa metálica](export-sheet-metal-flat-pattern-dxf.md) → Planificação

![Geometria e linhas de dobra selecionadas](/images/pdmpublisher/screenshots/task-metal-flat.png)

Escolha Flat pattern para planificar a peça. No exemplo, Flat pattern geometry inclui o perímetro e os recortes. Bend lines indica as dobras. Desmarque essa opção se precisar apenas das linhas de corte.

Hidden edges inclui arestas ocultas e Sketches inclui esboços. Merge coplanar faces remove divisões entre faces adjacentes no mesmo plano. Library features e Forming tools incluem recursos de biblioteca e ferramentas de conformação. Bounding box desenha um retângulo para estimar o material necessário.

Para furos escareados compatíveis do Assistente de Perfuração, a primeira caixa abaixo da linha mantém apenas o diâmetro menor. A segunda acrescenta `-FlatPattern` ao nome do arquivo para evitar conflitos com desenhos.

Single file reúne os corpos. Separate file for each body cria um arquivo por corpo. Use essa opção com Face ou Loops quando houver várias planificações.

OK mantém as alterações, Cancel descarta as alterações e Reset defaults restaura os valores iniciais. Salve a tarefa.
