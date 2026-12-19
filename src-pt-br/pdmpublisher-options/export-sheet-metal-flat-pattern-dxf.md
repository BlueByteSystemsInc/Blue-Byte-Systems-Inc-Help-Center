---
title: Configurações de exportação de chapa metálica | PDMPublisher
description: Exportar peças de chapa metálica em DXF ou DWG
ms.date: 12/19/2026
ms.topic: reference
---

# Configurações de exportação de chapa metálica

Na Administração do PDM, abra a tarefa e selecione Publish. Em Specialized exports, ative Export sheet metal parts to DXF or DWG e abra Sheet Metal Settings. Escolha DXF ou DWG no canto superior direito.

Escolha DXF para exportar apenas os contornos externos ou internos ou para inverter um eixo. O formato DWG inclui todos os contornos sem espelhamento. Se o SOLIDWORKS indicar falha ao exportar em DWG, tente DXF.

## Planificação

![Geometria e linhas de dobra selecionadas](/images/pdmpublisher/screenshots/task-metal-flat.png)

Escolha Flat pattern para planificar a peça. No exemplo, Flat pattern geometry inclui o perímetro e os recortes. Bend lines indica as dobras. Desmarque essa opção se precisar apenas das linhas de corte.

Hidden edges inclui arestas ocultas e Sketches inclui esboços. Merge coplanar faces remove divisões entre faces adjacentes no mesmo plano. Library features e Forming tools incluem recursos de biblioteca e ferramentas de conformação. Bounding box desenha um retângulo para estimar o material necessário.

Para furos escareados compatíveis do Assistente de Perfuração, a primeira caixa abaixo da linha mantém apenas o diâmetro menor. A segunda acrescenta `-FlatPattern` ao nome do arquivo para evitar conflitos com desenhos.

Single file reúne os corpos. Separate file for each body cria um arquivo por corpo. Use essa opção com Face ou Loops quando houver várias planificações.

## Face

![Face nomeada com o campo de nome vazio](/images/pdmpublisher/screenshots/task-metal-face.png)

Face exporta uma face plana com os recortes. Flat pattern fixed face usa a face fixa da planificação. Largest planar face exige que uma única face plana tenha a maior área. Em caso de empate, escolha a face fixa ou Named face.

No campo Face name da imagem, digite o nome atribuído no SOLIDWORKS, por exemplo `LASER_FACE`. Se a regra não identificar uma única face, a tarefa ignora essa exportação e informa o arquivo e a configuração.

## Contornos

![Face fixa com dois furos e um rasgo](/images/pdmpublisher/screenshots/task-metal-loops.png)

Escolha Loops e use as mesmas regras de seleção da face. Outer loop only exporta apenas o perímetro e Inner loops only apenas os dois furos e o rasgo. Ambas as opções exigem DXF. All loops inclui o perímetro e os três recortes em DXF ou DWG.

## Vistas do modelo

![Vistas padrão e campo para uma vista personalizada](/images/pdmpublisher/screenshots/task-metal-views.png)

Em Model views, selecione pelo menos uma vista da configuração ativa. Para uma vista salva, digite o nome em Custom view name e clique em Add view. A vista deve existir em cada peça.

Also export a flat pattern for each body acrescenta as planificações. Single file agrupa as vistas. Separate file for each view cria um arquivo com o nome de cada vista.

## Configurações avançadas

![Campos desativados com as preferências originais](/images/pdmpublisher/screenshots/task-metal-advanced.png)

Expanda Advanced settings. Deixe Override SOLIDWORKS export preferences desmarcado para usar as preferências do computador da tarefa. Marque a opção para editar os campos desativados na imagem.

Escolha R2018, R2013, R2010 ou R2007 conforme o software de destino. Mantenha a orientação do modelo ou inverta X ou Y em DXF. Escolha fontes AutoCAD STANDARD ou TrueType e estilos de linha do AutoCAD ou SOLIDWORKS.

Ative Use a custom mapping file e clique em Browse para mapear entidades para camadas. O computador da tarefa precisa conseguir ler o arquivo.

Merge nearby endpoints une extremidades dentro de uma tolerância positiva em milímetros. Splines preserva curvas e Polylines cria segmentos retos.

### Arquivo de mapeamento personalizado

Marque Override SOLIDWORKS export preferences e Use a custom mapping file. Use Browse para escolher um caminho fixo ou a seta no campo para inserir os mesmos marcadores de Export Location e Filename.

![Pasta raiz do cofre seguida pelo caminho de Laser.map](/images/pdmpublisher/screenshots/task-metal-mapping.png)

Selecione Vault root folder e digite `\Standards\Laser.map` depois do marcador. A tarefa salva o seguinte modelo.

`(VaultRootFolder)\Standards\Laser.map`

A tarefa resolve o caminho para cada configuração no computador da tarefa. Se a raiz local do cofre for `C:\Projects`, o arquivo será `C:\Projects\Standards\Laser.map`. Em caso de erro, confira o caminho indicado e a permissão de leitura da conta da tarefa.

OK mantém as alterações, Cancel descarta as alterações e Reset defaults restaura os valores iniciais. Salve a tarefa.

No PDMPublisher para SOLIDWORKS, use Flat Pattern Settings para exportar a planificação em DXF.
