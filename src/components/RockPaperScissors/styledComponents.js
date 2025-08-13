import styled from 'styled-components'

export const AppContainer = styled.div`
  background-color: #223a5f;
  color: #ffffff;
  min-height: 100vh;
  font-family: 'Roboto';
`
export const GameContainer = styled.div`
  margin: auto;
  max-width: 800px;
  padding: 40px;
  height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`
export const Header = styled.div`
  border: 1px solid #ffffff;
  padding: 10px 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`
export const GameName = styled.h1`
  width: 50px;
`
export const GameResult = styled.div`
  background-color: #ffffff;
  color: #223a5f;
  display: block;
  padding: 20px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100px;
  font-family: 'Roboto';
`
export const Button = styled.button`
  background-color: #ffffff;
  border: none;
  color: #223a5f;
  align-self: flex-end;
  cursor: pointer;
  padding: 10px;
  border-radius: 10px;
`
export const Rules = styled.div`
  position: fixed;
  left: 40%;
  top: 10%;
  background-color: #ffffff;
  padding: 10px;
  display: flex;
  flex-direction: column;
`
export const RulesImage = styled.img`
  height: 400px;
`
export const List = styled.ul`
  margin: 40px auto;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  width: 400px;
`
export const GameImage = styled.img`
  height: 150px;
`
export const PlayButton = styled.button`
  background-color: transparent;
  border: none;
  outline: none;
  cursor: pointer;
`
export const PlayAgainButton = styled.button`
  background-color: #ffffff;
  border-radius: 10px;
  padding: 10px;
  border: none;
  outline: none;
  cursor: pointer;
  align-self: center;
`
export const ResultText = styled.p`
  font-size: 20px;
  text-align: center;
`
export const ScoreText = styled.p`
font-family: 'Roboto';
`
