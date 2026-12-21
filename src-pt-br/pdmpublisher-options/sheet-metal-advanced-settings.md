---
title: Configurações avançadas | Configurações de chapa metálica
description: Ajuste a versão, a orientação, as fontes, os estilos de linha e as curvas.
ms.topic: how-to
---

# Configurações avançadas

[Configurações de chapa metálica](export-sheet-metal-flat-pattern-dxf.md) → Configurações avançadas

![Campos desativados com as preferências originais](/images/pdmpublisher/screenshots/task-metal-advanced.png)

Expanda Advanced settings. Deixe Override SOLIDWORKS export preferences desmarcado para usar as preferências do computador da tarefa. Marque a opção para editar os campos desativados na imagem.

Escolha R2018, R2013, R2010 ou R2007 conforme o software de destino. Mantenha a orientação do modelo ou inverta X ou Y em DXF. Escolha fontes AutoCAD STANDARD ou TrueType e estilos de linha do AutoCAD ou SOLIDWORKS.

Ative [Use a custom mapping file](sheet-metal-custom-mapping-file.md) e clique em Browse para mapear entidades para camadas. O computador da tarefa precisa conseguir ler o arquivo.

Merge nearby endpoints une extremidades dentro de uma tolerância positiva em milímetros. Splines preserva curvas e Polylines cria segmentos retos.

OK mantém as alterações, Cancel descarta as alterações e Reset defaults restaura os valores iniciais. Salve a tarefa.
