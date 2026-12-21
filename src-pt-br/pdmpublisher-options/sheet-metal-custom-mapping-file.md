---
title: Arquivo de mapeamento personalizado | Configurações de chapa metálica
description: Mapeie entidades para camadas com um caminho fixo ou um marcador do cofre.
ms.topic: how-to
---

# Arquivo de mapeamento personalizado

[Configurações de chapa metálica](export-sheet-metal-flat-pattern-dxf.md) → [Configurações avançadas](sheet-metal-advanced-settings.md) → Arquivo de mapeamento personalizado

Marque Override SOLIDWORKS export preferences e Use a custom mapping file. Use Browse para escolher um caminho fixo ou a seta no campo para inserir os mesmos marcadores de Export Location e Filename.

![Pasta raiz do cofre seguida pelo caminho de Laser.map](/images/pdmpublisher/screenshots/task-metal-mapping.png)

Selecione Vault root folder e digite `\Standards\Laser.map` depois do marcador. A tarefa salva o seguinte modelo.

`(VaultRootFolder)\Standards\Laser.map`

A tarefa resolve o caminho para cada configuração no computador da tarefa. Se a raiz local do cofre for `C:\Projects`, o arquivo será `C:\Projects\Standards\Laser.map`. Em caso de erro, confira o caminho indicado e a permissão de leitura da conta da tarefa.

OK mantém as alterações, Cancel descarta as alterações e Reset defaults restaura os valores iniciais. Salve a tarefa.
