import { Screen } from '../../components/screen/Screen.js';
import { HomeScreenComponentsResponsive } from '../../styles/screens-components-responsive/home-screen/home-screen-components-responsive.js';
import * as HomeComponents from './components/home-screen-components.js';

/**
 * @class HomeScreen
 * @extends Screen
 * @description A tela inicial (menu principal) do jogo.
 * Exibe o título do jogo e os botões de navegação principais:
 * Iniciar, Escolher Categoria e Revisar.
 */
export class HomeScreen extends Screen {
  /**
   * Cria uma instância da tela inicial.
   */
  constructor(category) {
    super();
  }

  /**
   * @private
   * Cria e posiciona todos os componentes visuais da tela inicial,
   * como o título e os botões.
   */
  _createComponents() {
    console.log("Criando HomeScreen");

    this.title = new HomeComponents.Title();
    this.startButton = new HomeComponents.StartButton();
    this.chooseButton = new HomeComponents.ChooseButton();
    this.reviewButton = new HomeComponents.ReviewButton();

    this.addChild(this.title, this.startButton, this.chooseButton, this.reviewButton);
  }

  _setResponsive() {
    console.log("Configurando Responsive Home");

    this.componentsResponsive = HomeScreenComponentsResponsive.getInstance({
      title: this.title,
      startButton: this.startButton,
      chooseButton: this.chooseButton,
      reviewButton: this.reviewButton,
    });
  }
}
