import {Component} from 'react'
import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'
import {
  AppContainer,
  GameContainer,
  Header,
  GameName,
  GameResult,
  Button,
  Rules,
  RulesImage,
  List,
  GameImage,
  PlayButton,
  ResultText,
  PlayAgainButton,
  ScoreText,
} from './styledComponents'

class RockPaperScissors extends Component {
  state = {
    score: 0,
    isPlaying: true,
    selectedItem: {},
    opponentItem: {},
    result: '',
  }

  // Function to decide the result
  getResult = (player, opponent) => {
    if (player.id === opponent.id) {
      return 'IT IS DRAW'
    }
    if (
      (player.id === 'PAPER' && opponent.id === 'ROCK') ||
      (player.id === 'SCISSORS' && opponent.id === 'PAPER') ||
      (player.id === 'ROCK' && opponent.id === 'SCISSORS')
    ) {
      return 'YOU WON'
    }
    return 'YOU LOSE'
  }

  // Function to update score based on result
  updateScore = result => {
    if (result === 'YOU WON') {
      this.setState(prevState => ({score: prevState.score + 1}))
    } else if (result === 'YOU LOSE') {
      this.setState(prevState => ({score: prevState.score - 1}))
    }
    // No change for draw
  }

  // Function to show result screen
  resultMode = () => {
    const {selectedItem, opponentItem, result} = this.state
    return (
      <>
        <List>
          <li>
            <h3>You</h3>
            <GameImage src={selectedItem.imageUrl} alt="your choice" />
          </li>
          <li>
            <h3>Opponent</h3>
            <GameImage src={opponentItem.imageUrl} alt="opponent choice" />
          </li>
        </List>
        <ResultText>{result}</ResultText>
        <PlayAgainButton onClick={this.playAgain}>PLAY AGAIN</PlayAgainButton>
      </>
    )
  }

  // Function to show playing view
  GameMode = () => {
    const {choicesList} = this.props
    return <List>{choicesList.map(item => this.GameModeDisplay(item))}</List>
  }

  GameModeDisplay = item => {
    const {id, imageUrl} = item
    const testIdText = `${id.toLowerCase()}Button`
    const onButtonClicked = () => {
      const {choicesList} = this.props
      const randomSelect =
        choicesList[Math.floor(Math.random() * choicesList.length)]

      const resultText = this.getResult(item, randomSelect)
      this.updateScore(resultText)

      this.setState({
        isPlaying: false,
        selectedItem: item,
        opponentItem: randomSelect,
        result: resultText,
      })
    }

    return (
      <li key={id}>
        <PlayButton data-testid={testIdText} onClick={onButtonClicked}>
          <GameImage src={imageUrl} alt={id} />
        </PlayButton>
      </li>
    )
  }

  playAgain = () => {
    this.setState({isPlaying: true})
  }

  render() {
    const {score, isPlaying} = this.state
    return (
      <AppContainer>
        <GameContainer>
          <Header>
            <GameName>Rock Paper Scissors</GameName>
            <GameResult>
              <p>Score</p>
              <ScoreText>{score}</ScoreText>
            </GameResult>
          </Header>

          {isPlaying ? this.GameMode() : this.resultMode()}

          <Popup
            trigger={<Button type="button">Rules</Button>}
            modal
            role="dialog"
          >
            {close => (
              <Rules>
                <Button onClick={close}>
                  <RiCloseLine />
                </Button>
                <RulesImage
                  src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                  alt="rules"
                />
              </Rules>
            )}
          </Popup>
        </GameContainer>
      </AppContainer>
    )
  }
}

export default RockPaperScissors
