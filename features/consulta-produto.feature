Feature: Consulta de produto e verificação no carrinho

  Scenario Outline: Consultar produto e manter nome e preço até o carrinho
    Given que estou na loja de air fresheners
    When eu escolho a forma "<forma>"
    And eu escolho a fragrância "<fragrancia>"
    Then o nome "<nomeProduto>" e o preço "<precoProduto>" devem aparecer nos detalhes
    When eu vou para o carrinho
    Then o nome "<nomeProduto>" e o preço "<precoProduto>" devem continuar aparecendo no carrinho

    Examples:
      | forma   | fragrancia | nomeProduto                       | precoProduto |
      | Round 2 | Fresh Air  | Round 2, Fresh Air, White String  | $14.85       |
      | Car     | NuCar      | Car, NuCar, White String          | $79.75       |