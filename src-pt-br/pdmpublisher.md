---
title: Visão geral da tarefa PDM
description: O PDMPublisher PDM Task publica automaticamente arquivos do SOLIDWORKS pelo SOLIDWORKS PDM em PDF, STEP, DXF e outros formatos. Você pode adicionar anotações, aplicar condições, mesclar PDFs e agendar a publicação.
ms.date: 12/18/2026
ms.topic: overview
---

# PDMPublisher PDM Task

O PDMPublisher PDM Task publica automaticamente arquivos do SOLIDWORKS pelo SOLIDWORKS PDM em PDF, STEP, DXF e outros formatos. Você pode adicionar anotações, aplicar condições, mesclar PDFs e agendar a publicação.

![Configurações de publicação na Administração do PDM](/images/pdmpublisher/screenshots/task-publish-output.png)

[Ver a demonstração](pdmpublisherdemo.md) · [PDMPublisher para SOLIDWORKS](pdmpublishersolidworks.md)

## Primeiros passos

### 1. Requisitos

Use o SOLIDWORKS PDM Professional 2018 SP0 ou posterior. Em cada computador de execução, instale a versão do SOLIDWORKS escolhida para os arquivos do SOLIDWORKS, Word ou Excel para os respectivos arquivos do Office e Autodesk Inventor para arquivos do Inventor. A exportação HTML requer o eDrawings Professional.

Verifique se a conta da tarefa pode abrir os arquivos de origem e adicionar ou editar arquivos na pasta de saída. Se os registros estiverem ativos, verifique também o acesso à pasta de registros.

### 2. Instalação

Instale o PDMPublisher no cofre com o [PDMDeploy](updateaddinswithcdpdm.md). Para uma [avaliação](pdmpublishertrial.md), siga as instruções do email de confirmação. Após a compra, o email do pedido também contém instruções.

Para a [instalação manual](installingpdmaddins.md), baixe o arquivo CEX, abra as propriedades no Windows e selecione Desbloquear se a opção aparecer. Clique em OK e importe o arquivo na Administração do PDM.

### 3. Ativar sua licença

Depois de adicionar o PDMPublisher ao cofre, clique com o botão direito em PDMPublisher na Administração do PDM e selecione Manage license. Digite a chave do pedido ou da avaliação e clique em Activate. [Gerenciamento de licenças](licensespdmpublisher.md).

### 4. Configurar sua primeira tarefa

1. Abra o cofre na Administração do PDM. Clique com o botão direito em Tarefas e escolha Nova tarefa.
2. Nomeie a tarefa, escolha PDMPublisher e selecione os computadores autorizados a executar a tarefa.
3. Em Publish, escolha os tipos de entrada, formatos de saída, pasta e nome do arquivo. Para montagens, confira o layout da lista de materiais.
4. Confira a tarefa com o [Assistant](pdmpublisher-assistant.md) antes de salvar.
5. Salve a tarefa e faça um teste com um arquivo de exemplo. Confira o resultado antes de agendar a publicação.

[Outros formatos](propertiespagepdmpublisher.md) · [Configurações de publicação na Administração do PDM](options.md)

## Formatos compatíveis

| Formato | Arquivos de origem | Requisitos e observações |
| --- | --- | --- |
| PDF (`.pdf`) | Desenhos, documentos do Word e pastas de trabalho do Excel | Escolha PDF para documentos comuns. |
| 3D PDF (`.pdf`) | Peças e montagens | Escolha 3D PDF para modelos interativos. |
| DXF (`.dxf`), DWG (`.dwg`) | Desenhos e peças de chapa metálica | Para peças, abra as [configurações de chapa metálica](pdmpublisher-options/export-sheet-metal-flat-pattern-dxf.md). |
| eDrawings (`.eprt`, `.easm`, `.edrw`) | Peças, montagens e desenhos | A extensão depende do tipo de origem. |
| STEP (`.step`), IGES (`.igs`), STL (`.stl`), Parasolid (`.x_t`, `.x_b`), ACIS (`.sat`) | Modelos | A disponibilidade depende da origem e dos conversores instalados. |
| HTML (`.html`) | Arquivos compatíveis do SOLIDWORKS | Requer o eDrawings Professional. |
| PNG (`.png`), JPEG (`.jpg`), TIFF (`.tif`), BMP (`.bmp`), XAML (`.xaml`), Illustrator (`.ai`), Photoshop (`.psd`) | Arquivos compatíveis do SOLIDWORKS | Confira os [formatos de arquivo](pdmpublisher-options/file-formats.md). |
| 3D XML (`.3dxml`), 3MF (`.3mf`), IFC (`.ifc`), Universal 3D (`.u3d`), VRML (`.wrl`), VDAFS (`.vda`), CATIA Graphics (`.cgr`), HCG (`.hcg`), HOOPS (`.hsf`) | Modelos | A disponibilidade depende da origem e dos conversores instalados. |

## Arquivos de entrada compatíveis

SOLIDWORKS (`.sldprt`, `.sldasm`, `.slddrw`). Peças, montagens e desenhos. Configure o processamento das referências.

Microsoft Office (`.doc`, `.docx`, `.xls`, `.xlsx`, `.xlsm`). Documentos do Word e pastas de trabalho do Excel para exportação em PDF.

Autodesk Inventor (`.ipt`, `.iam`, `.idw`, `.dwg`). Peças, montagens e desenhos. Ative o Inventor em cada computador e habilite os tipos de entrada correspondentes.

## Atualizar a tarefa

Na Administração do PDM, clique com o botão direito em PDMPublisher e escolha Update PDMPublisher. Siga as instruções e confira a versão instalada no cofre.

[Atualizar a tarefa do PDM](pdmpublisher-task-updater.md) · [PDMDeploy](updateaddinswithcdpdm.md) · [Notas de versão](pdmpublisher-task-release-notes.md)

Veja também · [Configurações do tema](pdmpublisher-theme-settings.md)

## Suporte

[Abrir chamado de suporte](https://support.bluebyte.biz/). Inclua a versão da tarefa, o tipo de arquivo de origem e as mensagens de erro no chamado.

[Suporte por email](mailto:support@bluebytesystemsinc.zohodesk.com) · [Solução de problemas e perguntas frequentes](pdmpublisherfaq.md)
