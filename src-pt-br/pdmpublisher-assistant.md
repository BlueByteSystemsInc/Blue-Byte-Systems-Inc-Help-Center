---
title: Verificar a tarefa com o Assistant
description: Confira as configurações e as permissões antes de publicar.
ms.date: 12/20/2026
ms.topic: how-to
---

# Verificar a tarefa com o Assistant

O Assistant lê as opções atuais de Publish, inclusive alterações ainda não salvas. A verificação não inicia a tarefa nem cria arquivos.

## Executar as verificações

1. No SOLIDWORKS PDM Administration, entre no cofre, expanda Tasks e abra a tarefa do PDMPublisher.
2. Configure Publish e abra Assistant. O usuário conectado aparece por padrão. Quem pode modificar tarefas pode selecionar outro usuário para teste. Se o comando estiver oculto no Explorador, o campo também ficará oculto.
3. Confira a conta de execução em Add-in > Execute task as user. Escolher outro usuário para iniciar a tarefa não altera essa conta.
4. Use Browse para selecionar arquivos do cofre e clique em Run checks. Sem arquivos, você ainda pode verificar as configurações.

![Exemplo de correção de PDF e aviso de DXF](https://pdmpublisher.com/help/images/pdmpublisher/screenshots/task-assistant.png)

[Ver resultados no modo escuro](https://pdmpublisher.com/help/images/pdmpublisher/screenshots/task-assistant.dark.png)

## Entender os resultados

Selecione uma linha para ler a explicação. As falhas se expandem automaticamente. A marca verde indica sucesso, o X vermelho indica falha e a exclamação laranja indica um aviso. O ícone cinza indica que faltam dados ou que é preciso verificar manualmente.

* Confira extensões de entrada, formatos de saída, nomes e pastas de destino por extensão. Uma lista de entrada vazia permite todas as extensões.
* Confira conteúdo, tamanho e folhas das anotações ativas. Nas condições ativas, confira a comparação, o valor e a variável quando necessária. A verificação não avalia a regra com os dados do arquivo.
* Em Permissions, confirme se o usuário ou seu grupo pode iniciar a tarefa. Se o comando estiver oculto, confira a transição ou o agendamento.
* Confira o acesso de leitura aos arquivos de origem. Para outras contas, confirme as permissões efetivas da pasta e do estado do fluxo de trabalho.
* Para montagens com referências ou PDF combinado, confira o [layout da lista de materiais](pdmpublisher-options/template.md) e as versões dos componentes.
* A conta de execução precisa adicionar arquivos à [pasta de registros](pdmpublisher-options/log-folder-vault-only.md) e criar ou atualizar os arquivos de saída. Fora do cofre, confira o acesso do Windows no computador de execução.

## Corrigir configurações

Para um sumário, Fix ativa Adobe PDF e Merge PDFs. Para peças de chapa metálica, Fix ativa a [planificação](pdmpublisher-options/export-sheet-metal-flat-pattern-dxf.md). Se precisar apenas de desenhos ou contornos, mantenha o método selecionado.

Confirme a correção, confira os novos resultados e salve a tarefa. Fix não altera permissões. Use Copy report para incluir as explicações em um [chamado de suporte](https://support.bluebyte.biz/).
