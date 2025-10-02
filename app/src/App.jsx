
import { useState } from 'react'

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Spices, SpiceIcon } from './Spice';
import { v4 as uuidv4 } from 'uuid';
import { Table } from './Table';
import { PlayingCard, PlayingReverse } from './PlayingCard';

import './App.css'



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


function PlayerSpices({ width = 500, spices = [Spices.BROWN, Spices.GREEN, Spices.BROWN, Spices.YELLOW, Spices.RED, Spices.GREEN] }) {

  var row1 = []
  var row2 = []
  var background1 = []

  let spice_size = 30;
  var spice_index = 0;

  for (var i = 0; i < 10; i++) {

    let type = spices.NONE;

    if (spice_index < spices.length - 1) {
      type = spices[spice_index++]
    }

    row1.push(
      <SpiceIcon
        key={uuidv4()}
        type={type}
        spice_size={spice_size}></SpiceIcon>
    )

  }

  for (var i = 0; i < 10; i++) {
    let type = spices.NONE;

    if (spice_index < spices.length - 1) {
      type = spices[spice_index++]
    }

    row2.push(
      <SpiceIcon
        key={uuidv4()}
        type={type}
        spice_size={spice_size}></SpiceIcon>
    )

  }

  return (
    <>

      <div className="player_spices">
        <div className='row'>{row1}</div>
        <div className='row'>{row2}</div>
      </div>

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
