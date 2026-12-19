---
title: Atualizar a tarefa do PDM | PDMPublisher
ms.topic: how-to
ms.date: 12/19/2026
---

# Atualizar a tarefa do PDM

Você pode atualizar o PDMPublisher diretamente na Administração do PDM sem esperar um aviso. A atualização mantém as configurações da tarefa. Você precisa de permissão para editar suplementos no cofre.

1. Salve as alterações no PDM, aguarde o término das tarefas locais e feche o SOLIDWORKS.
2. Na Administração do PDM, expanda o cofre desejado e a lista de suplementos.
3. Clique com o botão direito em PDMPublisher e escolha Update PDMPublisher.

![Menu do PDMPublisher com os dois comandos de atualização](/images/pdmpublisher/screenshots/task-update-menu.png)

Use Update Settings… para escolher os usuários e grupos que receberão avisos. Para instalar a atualização, use o comando logo acima.

Confira o cofre e as versões. Consulte as [notas de versão](pdmpublisher-task-release-notes.md). A instalação encerra as tarefas e os clientes locais do PDM, fecha o Explorador de Arquivos e limpa o cache local do PDMPublisher para esse cofre. Os outros computadores não são reiniciados.

![Janela de atualização com o botão para reiniciar o PDM](/images/pdmpublisher/screenshots/task-update-install.png)

Clique em Update and restart PDM e entre no cofre quando solicitado. Se o aviso pedir para fechar o SOLIDWORKS, feche o programa e tente novamente.

## Verificar a atualização

Neste exemplo, a versão passa de 20261154 para 20261155. Aguarde a confirmação de que os arquivos instalados correspondem ao pacote baixado.

![Versão 20261155 verificada com mensagem de conclusão em vermelho](/images/pdmpublisher/screenshots/task-update-complete.png)

A mensagem vermelha “Installation complete. You can close this dialog.” confirma o sucesso. Feche a janela, confira a versão na lista de suplementos do cofre e faça uma publicação de teste.

Se o comando estiver ausente, use o [PDMDeploy](updateaddinswithcdpdm.md) ou [importe o arquivo CEX](installingpdmaddins.md). Se ocorrer uma falha, [abra um chamado](https://support.bluebyte.biz/) com a versão e a mensagem de erro.
