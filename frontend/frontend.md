# Pets&Co Frontend

## Estrutura

- `html/` contém as páginas do site.
- `css/style.css` reúne os tokens da marca, normalização e regras partilhadas.
- `css/pages/` contém os estilos específicos de cada página.
- `css/pages/customer-forms.css` mantém o mesmo visual nos formulários de denúncia, agendamento e avaliação.
- `js/` contém os scripts do frontend.
- `assets/imgs/` contém imagens e ícones.

As páginas devem carregar primeiro `css/style.css` e depois os estilos específicos em `css/pages/`. As páginas de denúncia, agendamento e avaliação carregam também `customer-forms.css` no fim para partilharem a mesma tipografia e componentes.
