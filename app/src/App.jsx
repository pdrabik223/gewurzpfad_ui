
import { useState } from 'react'

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import { v4 as uuidv4 } from 'uuid';

import './App.css'

function PlayingCard({ width = 300, left = 0 }) {



  return (
    <>
      <div style={{
        width: width, left: left, position: 'absolute',
      }}>
        <div className="card">
        </div>
      </div >
    </>
  )
}

function PlayingReverse() {
  return (
    <>
      <div className="card_reverse"></div>
    </>
  )
}

/**
 * Enum for common colors.
 * @readonly
 * @enum {{name: string, hex: string}}
 */

const Spices = Object.freeze({
  YELLOW: { name: "yellow", hex: "rgb(218, 213, 62)" },
  RED: { name: "red", hex: "rgb(247, 71, 71)" },
  GREEN: { name: "green", hex: "rgb(85, 200, 53)" },
  BROWN: { name: "brown", hex: "rgb(165, 127, 21)" },
  NONE: { name: "none" }
});
class Card {



}

function PlayerHand({ width = 500 }) {


  var no_cards = 20;
  var playing_card_width = 180;

  var space_left = width - (playing_card_width);
  var offset = space_left / (no_cards - 1);

  var list = []

  for (let i = 0; i < no_cards; i++) {

    list.push(
      <PlayingCard
        key={uuidv4()}
        width={playing_card_width}
        left={(i + 1) * offset}>
      </PlayingCard>)

  }

  return (
    <>
      <div className="hand_row">
        {list}
      </div>
    </>
  )
}

function Spice({ type, size }) {
  switch (type) {
    case Spices.YELLOW:
      return <div style={{ height: size, width: size, "backgroundColor": "rgba(250, 244, 55, 1)" }}></div>

    case Spices.RED:
      return <div style={{ height: size, width: size, "backgroundColor": "rgba(255, 64, 64, 1)" }}></div>

    case Spices.GREEN:
      return <div style={{ height: size, width: size, "backgroundColor": "rgba(102, 248, 80, 1)" }}></div>

    case Spices.BROWN:
      return <div style={{ height: size, width: size, "backgroundColor": "rgba(234, 139, 80, 1)" }}></div>
  }
}

function PlayerSpices({ width = 500, spices = [Spices.BROWN, Spices.BROWN, Spices.BROWN, Spices.BROWN, Spices.BROWN, Spices.BROWN, Spices.BROWN, Spices.YELLOW, Spices.RED, Spices.GREEN] }) {

  var list = []
  let spice_size = 60;
  for (var i = 0; i < 3; i++) {
    list.push(
      <Col>
        <Spice
          key={uuidv4()}
          type={spices[i]}
          size={spice_size}></Spice>
      </Col>
    )
  }

  return (
    <>
      <div className="player_spices"></div>

    </>
  )
}


function Table({ height = 500 }) {


  return (
    <>
      <div style={{ height: 400, width: 500, "backgroundColor": "red" }}></div>
    </>
  )
}






function App() {
  // add https://codesandbox.io/p/sandbox/react-grid-layout-ykxts3?file=%2Fsrc%2FApp.tsx%3A132%2C3
  return (
    <>
      <Table></Table>
      <div style={{ height: 200 }}>
        <PlayerHand></PlayerHand>
      </div>
      <PlayerSpices></PlayerSpices>
    </>
  )
}

export default App
